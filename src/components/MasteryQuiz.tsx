import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  Check,
  CheckCircle2,
  Download,
  HelpCircle,
  Link2,
  RotateCcw,
  Trophy,
  XCircle,
} from 'lucide-react';
import FireworksCelebration from './FireworksCelebration';
import {
  DiverseQuizQuestion,
  FillBlankQuestion,
  MatchingQuestion,
  MultiSelectQuestion,
  OrderingQuestion,
  QUIZ_52_QUESTIONS,
  QUIZ_STAGES,
  QuizStageId,
  SingleChoiceQuestion,
  TrueFalseQuestion,
} from '../data/quiz52Data';
import { useAuth } from '../contexts/AuthContext';
import { useScore } from '../contexts/ScoreContext';
import { exportCurrentStudentScoreCsv } from '../utils/exportScores';

const TYPE_LABELS: Record<DiverseQuizQuestion['type'], string> = {
  single: 'Trắc nghiệm 1 đáp án',
  truefalse: 'Đúng / Sai',
  fillblank: 'Điền từ vào chỗ trống',
  matching: 'Nối cặp tương ứng',
  ordering: 'Sắp xếp thứ tự',
  multiselect: 'Chọn nhiều đáp án',
};

// Deterministic shuffle for matching right-side options based on question ID
function getShuffledRightItems(q: MatchingQuestion): string[] {
  const items = q.pairs.map((p) => p.right);
  const rotated = [...items];
  // Rotate by 1 or 2 deterministically so right items never match 1-to-1 by row
  if (rotated.length >= 2) {
    const first = rotated.shift()!;
    rotated.push(first);
  }
  if (rotated.length === 4 && q.id.charCodeAt(q.id.length - 1) % 2 === 0) {
    const tmp = rotated[0];
    rotated[0] = rotated[2];
    rotated[2] = tmp;
  }
  return rotated;
}

function SingleChoiceCard({
  q,
  result,
  onSubmit,
}: {
  q: SingleChoiceQuestion;
  result?: { correct: boolean; payload: unknown };
  onSubmit: (correct: boolean, payload: number) => void;
}) {
  const chosen = typeof result?.payload === 'number' ? result.payload : undefined;
  const isAnswered = chosen !== undefined;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
      {q.options.map((opt, optIdx) => {
        const isThisChosen = chosen === optIdx;
        const isThisCorrect = q.correctIndex === optIdx;

        let style = 'bg-white border-slate-200 text-slate-700 hover:border-slate-400';
        if (isAnswered) {
          if (isThisCorrect) {
            style = 'bg-emerald-50 border-emerald-400 text-emerald-950 font-medium';
          } else if (isThisChosen) {
            style = 'bg-rose-50 border-rose-400 text-rose-950';
          }
        }

        return (
          <button
            key={optIdx}
            type="button"
            onClick={() => onSubmit(optIdx === q.correctIndex, optIdx)}
            className={`text-left px-4 py-3 rounded-lg border text-sm transition-colors flex items-start justify-between gap-2 ${style}`}
          >
            <span>{opt}</span>
            {isAnswered && isThisCorrect && (
              <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
            )}
            {isAnswered && isThisChosen && !isThisCorrect && (
              <XCircle className="w-4 h-4 text-rose-700 shrink-0 mt-0.5" />
            )}
          </button>
        );
      })}
    </div>
  );
}

function TrueFalseCard({
  q,
  result,
  onSubmit,
}: {
  q: TrueFalseQuestion;
  result?: { correct: boolean; payload: unknown };
  onSubmit: (correct: boolean, payload: boolean) => void;
}) {
  const chosen = typeof result?.payload === 'boolean' ? result.payload : undefined;
  const isAnswered = chosen !== undefined;

  return (
    <div className="space-y-4">
      <blockquote className="bg-slate-50 border border-slate-200 rounded-lg px-4 py-3 text-sm text-slate-800 font-medium leading-relaxed">
        “{q.statement}”
      </blockquote>
      <div className="grid grid-cols-2 gap-3 max-w-sm">
        {[
          { label: 'Đúng', val: true },
          { label: 'Sai', val: false },
        ].map((btn) => {
          const isThisChosen = chosen === btn.val;
          const isThisCorrect = q.isTrue === btn.val;

          let style = 'bg-white border-slate-200 text-slate-700 hover:border-slate-400';
          if (isAnswered) {
            if (isThisCorrect) {
              style = 'bg-emerald-50 border-emerald-400 text-emerald-950 font-semibold';
            } else if (isThisChosen) {
              style = 'bg-rose-50 border-rose-400 text-rose-950';
            }
          }

          return (
            <button
              key={btn.label}
              type="button"
              onClick={() => onSubmit(btn.val === q.isTrue, btn.val)}
              className={`px-4 py-2.5 rounded-lg border text-sm transition-colors flex items-center justify-center gap-2 ${style}`}
            >
              <span>{btn.label}</span>
              {isAnswered && isThisCorrect && (
                <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
              )}
              {isAnswered && isThisChosen && !isThisCorrect && (
                <XCircle className="w-4 h-4 text-rose-700 shrink-0" />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function FillBlankCard({
  q,
  result,
  onSubmit,
}: {
  q: FillBlankQuestion;
  result?: { correct: boolean; payload: unknown };
  onSubmit: (correct: boolean, payload: string) => void;
}) {
  const savedText = typeof result?.payload === 'string' ? result.payload : '';
  const [text, setText] = useState(savedText);
  const [showHint, setShowHint] = useState(false);

  const handleCheck = () => {
    const normalized = text.trim().toLowerCase().replace(/\s+/g, ' ');
    if (!normalized) return;
    const isOk = q.acceptedAnswers.some(
      (ans) => ans.trim().toLowerCase() === normalized
    );
    onSubmit(isOk, text.trim());
  };

  return (
    <div className="space-y-3">
      <div className="bg-slate-50 border border-slate-200 rounded-lg px-4 py-3 text-sm md:text-base text-slate-900 flex flex-wrap items-center gap-2 leading-relaxed">
        {q.promptBefore && <span>{q.promptBefore}</span>}
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              e.preventDefault();
              handleCheck();
            }
          }}
          placeholder="Nhập đáp án..."
          aria-label="Điền vào chỗ trống"
          className="w-48 px-3 py-1.5 text-sm font-medium rounded-md border border-slate-300 bg-white text-slate-900 focus:border-teal-700 focus:outline-none"
        />
        {q.promptAfter && <span>{q.promptAfter}</span>}
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={handleCheck}
          disabled={!text.trim()}
          className="px-4 py-2 text-xs font-medium text-white bg-teal-700 rounded-lg hover:bg-teal-800 disabled:opacity-50 transition-colors"
        >
          Kiểm tra đáp án
        </button>

        {q.hint && (
          <button
            type="button"
            onClick={() => setShowHint((v) => !v)}
            className="inline-flex items-center gap-1 text-xs font-medium text-slate-600 hover:text-slate-900 transition-colors"
          >
            <HelpCircle className="w-3.5 h-3.5" />
            {showHint ? 'Ẩn gợi ý' : 'Xem gợi ý'}
          </button>
        )}
      </div>

      {showHint && q.hint && (
        <p className="text-xs text-slate-600 italic">{q.hint}</p>
      )}
    </div>
  );
}

function MatchingCard({
  q,
  result,
  onSubmit,
}: {
  q: MatchingQuestion;
  result?: { correct: boolean; payload: unknown };
  onSubmit: (correct: boolean, payload: Record<number, number>) => void;
}) {
  const rightItems = useMemo(() => getShuffledRightItems(q), [q]);
  const initialMap =
    result?.payload && typeof result.payload === 'object'
      ? (result.payload as Record<number, number>)
      : {};

  const [selectedLeft, setSelectedLeft] = useState<number | null>(null);
  const [pairMap, setPairMap] = useState<Record<number, number>>(initialMap);

  const handleRightClick = (rightIdx: number) => {
    if (selectedLeft === null) return;
    setPairMap((prev) => {
      const next = { ...prev };
      // Remove any existing left pointing to this rightIdx
      for (const [k, v] of Object.entries(next)) {
        if (v === rightIdx) delete next[Number(k)];
      }
      next[selectedLeft] = rightIdx;
      return next;
    });
    setSelectedLeft(null);
  };

  const allPaired = Object.keys(pairMap).length === q.pairs.length;

  const handleCheck = () => {
    if (!allPaired) return;
    const isOk = q.pairs.every((pair, leftIdx) => {
      const chosenRightIdx = pairMap[leftIdx];
      return rightItems[chosenRightIdx] === pair.right;
    });
    onSubmit(isOk, pairMap);
  };

  const getLeftNumberForRight = (rightIdx: number): number | null => {
    const found = Object.entries(pairMap).find(([, r]) => r === rightIdx);
    return found ? Number(found[0]) + 1 : null;
  };

  return (
    <div className="space-y-4">
      <p className="text-xs text-slate-500">
        Cách làm: Bấm chọn 1 mục ở cột trái, sau đó bấm chọn nội dung tương ứng ở cột phải để ghép cặp.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Left Column */}
        <div className="space-y-2">
          {q.pairs.map((p, idx) => {
            const isSelected = selectedLeft === idx;
            const isPaired = pairMap[idx] !== undefined;
            return (
              <button
                key={idx}
                type="button"
                onClick={() => setSelectedLeft(isSelected ? null : idx)}
                className={`w-full text-left px-3.5 py-2.5 rounded-lg border text-xs md:text-sm transition-colors flex items-center justify-between gap-2 ${
                  isSelected
                    ? 'bg-teal-50 border-teal-600 text-teal-950 font-medium'
                    : isPaired
                      ? 'bg-slate-100 border-slate-300 text-slate-900'
                      : 'bg-white border-slate-200 text-slate-800 hover:border-slate-400'
                }`}
              >
                <span>
                  <span className="font-mono font-semibold text-teal-700 mr-2">{idx + 1}.</span>
                  {p.left}
                </span>
                {isPaired && (
                  <Link2 className="w-3.5 h-3.5 text-teal-700 shrink-0" />
                )}
              </button>
            );
          })}
        </div>

        {/* Right Column */}
        <div className="space-y-2">
          {rightItems.map((rText, rIdx) => {
            const pairedNum = getLeftNumberForRight(rIdx);
            return (
              <button
                key={rIdx}
                type="button"
                onClick={() => handleRightClick(rIdx)}
                className={`w-full text-left px-3.5 py-2.5 rounded-lg border text-xs md:text-sm transition-colors flex items-center justify-between gap-2 ${
                  pairedNum !== null
                    ? 'bg-teal-50/70 border-teal-300 text-slate-900 font-medium'
                    : selectedLeft !== null
                      ? 'bg-white border-teal-300 text-slate-800 hover:bg-teal-50/40'
                      : 'bg-white border-slate-200 text-slate-700'
                }`}
              >
                <span>{rText}</span>
                {pairedNum !== null && (
                  <span className="px-2 py-0.5 rounded bg-teal-700 text-white font-mono text-[11px] shrink-0">
                    Cặp {pairedNum}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          disabled={!allPaired}
          onClick={handleCheck}
          className="px-4 py-2 text-xs font-medium text-white bg-teal-700 rounded-lg hover:bg-teal-800 disabled:opacity-50 transition-colors"
        >
          Kiểm tra ghép cặp
        </button>
        {Object.keys(pairMap).length > 0 && (
          <button
            type="button"
            onClick={() => {
              setPairMap({});
              setSelectedLeft(null);
            }}
            className="px-3 py-2 text-xs font-medium text-slate-700 bg-slate-100 rounded-lg hover:bg-slate-200 transition-colors"
          >
            Ghép lại
          </button>
        )}
      </div>
    </div>
  );
}

function OrderingCard({
  q,
  result,
  onSubmit,
}: {
  q: OrderingQuestion;
  result?: { correct: boolean; payload: unknown };
  onSubmit: (correct: boolean, payload: string[]) => void;
}) {
  const initialOrder = Array.isArray(result?.payload)
    ? (result.payload as string[])
    : q.shuffledOrder;
  const [items, setItems] = useState<string[]>(initialOrder);

  const move = (idx: number, dir: -1 | 1) => {
    const target = idx + dir;
    if (target < 0 || target >= items.length) return;
    setItems((prev) => {
      const next = [...prev];
      const tmp = next[idx];
      next[idx] = next[target];
      next[target] = tmp;
      return next;
    });
  };

  const handleCheck = () => {
    const isOk = q.correctOrder.every((line, idx) => items[idx] === line);
    onSubmit(isOk, items);
  };

  return (
    <div className="space-y-4">
      <p className="text-xs text-slate-500">
        Dùng nút Lên / Xuống để sắp xếp các dòng theo đúng trình tự từ trên xuống dưới.
      </p>

      <div className="space-y-2">
        {items.map((text, idx) => (
          <div
            key={text}
            className="flex items-center justify-between gap-3 rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5"
          >
            <div className="flex items-start gap-2.5 text-sm text-slate-900">
              <span className="font-mono text-xs font-semibold text-teal-700 mt-0.5 shrink-0 tabular-nums">
                0{idx + 1}.
              </span>
              <span>{text}</span>
            </div>

            <div className="flex items-center gap-1 shrink-0">
              <button
                type="button"
                disabled={idx === 0}
                onClick={() => move(idx, -1)}
                aria-label="Chuyển lên trên"
                className="p-1.5 rounded border border-slate-200 bg-white text-slate-700 hover:bg-slate-100 disabled:opacity-40 transition-colors"
              >
                <ArrowUp className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                disabled={idx === items.length - 1}
                onClick={() => move(idx, 1)}
                aria-label="Chuyển xuống dưới"
                className="p-1.5 rounded border border-slate-200 bg-white text-slate-700 hover:bg-slate-100 disabled:opacity-40 transition-colors"
              >
                <ArrowDown className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>

      <button
        type="button"
        onClick={handleCheck}
        className="px-4 py-2 text-xs font-medium text-white bg-teal-700 rounded-lg hover:bg-teal-800 transition-colors"
      >
        Kiểm tra thứ tự
      </button>
    </div>
  );
}

function MultiSelectCard({
  q,
  result,
  onSubmit,
}: {
  q: MultiSelectQuestion;
  result?: { correct: boolean; payload: unknown };
  onSubmit: (correct: boolean, payload: number[]) => void;
}) {
  const initialSelected = Array.isArray(result?.payload) ? (result.payload as number[]) : [];
  const [selected, setSelected] = useState<number[]>(initialSelected);

  const toggle = (idx: number) => {
    setSelected((prev) =>
      prev.includes(idx) ? prev.filter((x) => x !== idx) : [...prev, idx]
    );
  };

  const handleCheck = () => {
    if (selected.length === 0) return;
    const sortedChosen = [...selected].sort((a, b) => a - b);
    const sortedCorrect = [...q.correctIndices].sort((a, b) => a - b);
    const isOk =
      sortedChosen.length === sortedCorrect.length &&
      sortedChosen.every((v, i) => v === sortedCorrect[i]);
    onSubmit(isOk, sortedChosen);
  };

  return (
    <div className="space-y-4">
      {q.excerpt && (
        <blockquote className="bg-slate-50 border border-slate-200 rounded-lg px-4 py-3 text-sm font-editorial italic text-slate-800">
          {q.excerpt}
        </blockquote>
      )}

      <div className="space-y-2">
        {q.options.map((opt, idx) => {
          const isChecked = selected.includes(idx);
          const isAnswered = result !== undefined;
          const isInCorrectSet = q.correctIndices.includes(idx);

          let style = isChecked
            ? 'bg-teal-50 border-teal-400 text-slate-900 font-medium'
            : 'bg-white border-slate-200 text-slate-700 hover:border-slate-400';

          if (isAnswered) {
            if (isInCorrectSet) {
              style = 'bg-emerald-50 border-emerald-400 text-emerald-950 font-medium';
            } else if (isChecked && !isInCorrectSet) {
              style = 'bg-rose-50 border-rose-400 text-rose-950';
            }
          }

          return (
            <button
              key={idx}
              type="button"
              onClick={() => toggle(idx)}
              className={`w-full text-left px-4 py-2.5 rounded-lg border text-sm transition-colors flex items-center justify-between gap-3 ${style}`}
            >
              <span className="flex items-center gap-2.5">
                <span
                  className={`w-4 h-4 rounded border flex items-center justify-center shrink-0 ${
                    isChecked
                      ? 'bg-teal-700 border-teal-700 text-white'
                      : 'bg-white border-slate-300'
                  }`}
                >
                  {isChecked && <Check className="w-3 h-3" />}
                </span>
                <span>{opt}</span>
              </span>
              {isAnswered && isInCorrectSet && (
                <span className="text-xs font-semibold text-emerald-700 shrink-0">Đáp án đúng</span>
              )}
            </button>
          );
        })}
      </div>

      <button
        type="button"
        disabled={selected.length === 0}
        onClick={handleCheck}
        className="px-4 py-2 text-xs font-medium text-white bg-teal-700 rounded-lg hover:bg-teal-800 disabled:opacity-50 transition-colors"
      >
        Kiểm tra các lựa chọn
      </button>
    </div>
  );
}

export default function MasteryQuiz() {
  const { studentSession } = useAuth();
  const { state, breakdown, setQuizResult, resetQuizStage, resetAllQuiz } = useScore();
  const [activeStage, setActiveStage] = useState<QuizStageId>('stage-1');
  const [celebrationOpen, setCelebrationOpen] = useState(false);
  const [burstKey, setBurstKey] = useState(0);
  const prevAnsweredRef = useRef(breakdown.quizAnsweredCount);

  useEffect(() => {
    const prev = prevAnsweredRef.current;
    const curr = breakdown.quizAnsweredCount;
    if (prev < breakdown.quizTotalCount && curr === breakdown.quizTotalCount) {
      setCelebrationOpen(true);
      setBurstKey((k) => k + 1);
    }
    if (curr < breakdown.quizTotalCount && celebrationOpen) {
      setCelebrationOpen(false);
    }
    prevAnsweredRef.current = curr;
  }, [breakdown.quizAnsweredCount, breakdown.quizTotalCount, celebrationOpen]);

  const stageQuestions = useMemo(
    () => QUIZ_52_QUESTIONS.filter((q) => q.stage === activeStage),
    [activeStage]
  );

  const stageMeta = QUIZ_STAGES.find((s) => s.id === activeStage) ?? QUIZ_STAGES[0];
  const stageAnswered = stageQuestions.filter((q) => state.quizResults[q.id] !== undefined).length;
  const stageCorrect = stageQuestions.filter((q) => state.quizResults[q.id]?.correct).length;
  const isAllCompleted = breakdown.quizAnsweredCount === breakdown.quizTotalCount;

  const pointsDisplay = Number.isInteger(breakdown.quizPoints)
    ? String(breakdown.quizPoints)
    : breakdown.quizPoints.toFixed(1).replace('.', ',');

  const jumpToQuestion = (id: string) => {
    const el = document.getElementById(`quiz-card-${id}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  return (
    <section aria-labelledby="quiz-heading" className="space-y-8">
      {/* Header & Overall 52-Question Score */}
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between border-b border-slate-200 pb-5">
        <div>
          <p className="text-xs font-medium text-teal-700 tracking-wide">
            Ngân hàng 52 câu hỏi · 6 hình thức tương tác · Thang điểm 50
          </p>
          <h2 id="quiz-heading" className="mt-1 text-2xl md:text-3xl font-semibold text-slate-900">
            Ôn tập tổng hợp Bài 4
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <span className="text-xs font-mono tabular-nums text-slate-800 font-medium">
            Tổng tiến độ: {breakdown.quizAnsweredCount}/{breakdown.quizTotalCount} câu · Đúng{' '}
            {breakdown.quizCorrectCount}/{breakdown.quizTotalCount} ·{' '}
            <span className="text-teal-700 font-semibold">{pointsDisplay}/50đ</span>
          </span>
          <button
            type="button"
            onClick={resetAllQuiz}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 bg-slate-100 rounded-lg hover:bg-slate-200 transition-colors whitespace-nowrap shrink-0"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Làm lại cả 52 câu
          </button>
        </div>
      </div>

      {/* Completion Banner once 52/52 questions are answered */}
      {isAllCompleted && (
        <div className="bg-teal-50/80 border border-teal-200 rounded-xl p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-lg bg-white border border-teal-200 flex items-center justify-center text-teal-700 shrink-0">
              <Trophy className="w-5 h-5" />
            </div>
            <div className="space-y-0.5">
              <p className="text-sm font-semibold text-teal-950">
                Chúc mừng em đã hoàn thành đủ 52/52 câu ôn tập!
              </p>
              <p className="text-xs text-teal-800 font-mono tabular-nums">
                Kết quả: {breakdown.quizCorrectCount}/{breakdown.quizTotalCount} câu đúng ·{' '}
                {pointsDisplay}/50đ phần Ôn tập · Tổng Bài 4: {breakdown.scale10} điểm ({breakdown.rankLabel})
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            {studentSession && (
              <button
                type="button"
                onClick={() =>
                  exportCurrentStudentScoreCsv(
                    studentSession.fullName,
                    studentSession.className,
                    breakdown,
                    state
                  )
                }
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-teal-900 bg-white border border-teal-200 rounded-lg hover:bg-teal-100/60 transition-colors whitespace-nowrap shrink-0"
              >
                <Download className="w-3.5 h-3.5 text-teal-700" />
                Tải phiếu điểm
              </button>
            )}
            <button
              type="button"
              onClick={() => {
                setCelebrationOpen(true);
                setBurstKey((k) => k + 1);
              }}
              className="px-4 py-2 text-xs font-medium text-white bg-teal-700 rounded-lg hover:bg-teal-800 transition-colors whitespace-nowrap shrink-0"
            >
              Bắn pháo hoa chúc mừng
            </button>
          </div>
        </div>
      )}

      {/* 4 Stage Tabs (13 questions each) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {QUIZ_STAGES.map((stage) => {
          const qs = QUIZ_52_QUESTIONS.filter((q) => q.stage === stage.id);
          const done = qs.filter((q) => state.quizResults[q.id] !== undefined).length;
          const ok = qs.filter((q) => state.quizResults[q.id]?.correct).length;
          const isActive = activeStage === stage.id;

          return (
            <button
              key={stage.id}
              type="button"
              onClick={() => setActiveStage(stage.id)}
              className={`text-left rounded-xl border p-4 transition-colors space-y-1.5 ${
                isActive
                  ? 'bg-teal-700 border-teal-700 text-white'
                  : 'bg-white border-slate-200 text-slate-900 hover:border-teal-400'
              }`}
            >
              <p className={`text-xs font-semibold ${isActive ? 'text-teal-100' : 'text-teal-700'}`}>
                {stage.title}
              </p>
              <p className={`text-xs font-mono tabular-nums ${isActive ? 'text-white' : 'text-slate-600'}`}>
                Đã làm: {done}/{stage.questionCount} · Đúng: {ok}/{stage.questionCount}
              </p>
            </button>
          );
        })}
      </div>

      {/* Stage Sub-Header & 13-Question Quick Navigator */}
      <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <h3 className="text-base font-semibold text-slate-900">{stageMeta.title}</h3>
            <p className="text-xs text-slate-600 mt-0.5">{stageMeta.subtitle}</p>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-xs font-mono tabular-nums text-slate-700">
              Chặng này: {stageCorrect}/{stageAnswered} câu đúng
            </span>
            <button
              type="button"
              onClick={() => resetQuizStage(stageQuestions.map((q) => q.id))}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium text-slate-700 bg-slate-100 rounded-lg hover:bg-slate-200 transition-colors whitespace-nowrap shrink-0"
            >
              <RotateCcw className="w-3 h-3" />
              Làm lại chặng
            </button>
          </div>
        </div>

        {/* Numbered 1..13 Navigator */}
        <div className="flex flex-wrap items-center gap-1.5 pt-1">
          {stageQuestions.map((q, idx) => {
            const res = state.quizResults[q.id];
            let cls = 'bg-slate-100 border-slate-200 text-slate-700 hover:border-slate-400';
            if (res) {
              cls = res.correct
                ? 'bg-emerald-50 border-emerald-400 text-emerald-900 font-semibold'
                : 'bg-rose-50 border-rose-400 text-rose-900 font-semibold';
            }
            return (
              <button
                key={q.id}
                type="button"
                onClick={() => jumpToQuestion(q.id)}
                className={`px-2.5 py-1 text-xs font-mono tabular-nums rounded-md border transition-colors ${cls}`}
              >
                {idx + 1}
              </button>
            );
          })}
        </div>
      </div>

      {/* Question Cards for Current Stage */}
      <div className="space-y-6">
        {stageQuestions.map((q, idx) => {
          const result = state.quizResults[q.id];
          const isAnswered = result !== undefined;
          const isCorrect = !!result?.correct;
          const globalNum = QUIZ_52_QUESTIONS.findIndex((item) => item.id === q.id) + 1;

          return (
            <article
              key={q.id}
              id={`quiz-card-${q.id}`}
              className="bg-white border border-slate-200 rounded-xl p-6 space-y-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-xs font-medium text-teal-700">
                  Câu {globalNum}/52 ({idx + 1}/13) · {q.topic} · {TYPE_LABELS[q.type]}
                </p>
                {isAnswered && (
                  <span
                    className={`inline-flex items-center gap-1 text-xs font-semibold ${
                      isCorrect ? 'text-emerald-700' : 'text-rose-700'
                    }`}
                  >
                    {isCorrect ? (
                      <>
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        Chính xác
                      </>
                    ) : (
                      <>
                        <XCircle className="w-3.5 h-3.5" />
                        Chưa đúng
                      </>
                    )}
                  </span>
                )}
              </div>

              <h4 className="text-base font-semibold text-slate-900 leading-relaxed">
                {q.question}
              </h4>

              {q.type === 'single' && (
                <SingleChoiceCard
                  q={q}
                  result={result}
                  onSubmit={(ok, payload) => setQuizResult(q.id, ok, payload)}
                />
              )}
              {q.type === 'truefalse' && (
                <TrueFalseCard
                  q={q}
                  result={result}
                  onSubmit={(ok, payload) => setQuizResult(q.id, ok, payload)}
                />
              )}
              {q.type === 'fillblank' && (
                <FillBlankCard
                  q={q}
                  result={result}
                  onSubmit={(ok, payload) => setQuizResult(q.id, ok, payload)}
                />
              )}
              {q.type === 'matching' && (
                <MatchingCard
                  q={q}
                  result={result}
                  onSubmit={(ok, payload) => setQuizResult(q.id, ok, payload)}
                />
              )}
              {q.type === 'ordering' && (
                <OrderingCard
                  q={q}
                  result={result}
                  onSubmit={(ok, payload) => setQuizResult(q.id, ok, payload)}
                />
              )}
              {q.type === 'multiselect' && (
                <MultiSelectCard
                  q={q}
                  result={result}
                  onSubmit={(ok, payload) => setQuizResult(q.id, ok, payload)}
                />
              )}

              {isAnswered && (
                <div
                  className={`rounded-lg px-4 py-3 text-sm leading-relaxed border ${
                    isCorrect
                      ? 'bg-emerald-50/70 border-emerald-200 text-emerald-950'
                      : 'bg-amber-50/70 border-amber-200 text-amber-950'
                  }`}
                >
                  <span className="font-semibold">
                    {isCorrect ? 'Giải thích: ' : 'Đáp án & Giải thích: '}
                  </span>
                  {q.explanation}
                </div>
              )}
            </article>
          );
        })}
      </div>

      <FireworksCelebration
        open={celebrationOpen}
        burstKey={burstKey}
        onReplayBurst={() => setBurstKey((k) => k + 1)}
        onClose={() => setCelebrationOpen(false)}
        onResetQuiz={() => {
          setCelebrationOpen(false);
          resetAllQuiz();
        }}
      />
    </section>
  );
}
