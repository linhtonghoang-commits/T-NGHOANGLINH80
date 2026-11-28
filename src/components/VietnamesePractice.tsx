import { useEffect, useState } from 'react';
import {
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Copy,
  Feather,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import { VIETNAMESE_PRACTICE_EXERCISES } from '../data/bai4Data';
import { useScore } from '../contexts/ScoreContext';
import ScrollCheckpoint from './ScrollCheckpoint';

const WRITING_PROMPTS = {
  part1: {
    badge: 'Viết ứng dụng cuối Phần 1 · Từ đồng âm & Từ đa nghĩa',
    title: 'Góc viết bài của em',
    prompt:
      'Viết một đoạn văn ngắn (khoảng 3–5 câu) tả cảnh quê hương hoặc kể về một kỉ niệm tuổi thơ của em, trong đó có sử dụng ít nhất 1 cặp từ đồng âm hoặc 1 từ đa nghĩa (như đường, đồng, bóng, trái, nặng, chín, cổ...). Ở cuối đoạn, ghi chú rõ từ em đã vận dụng.',
    placeholder:
      'Ví dụ: Buổi sáng trên cánh đồng quê em thật bình yên... (Hãy viết bài văn của em tại đây và ghi chú từ đồng âm / đa nghĩa em đã dùng)',
    targetRange: '3–5 câu',
    minSentences: 3,
    maxSentences: 5,
    tips: [
      'Gợi ý dùng từ đồng âm: “đồng” (cánh đồng – năm nghìn đồng) hoặc “đường” (đường làng – vị ngọt của đường mía).',
      'Gợi ý dùng từ đa nghĩa: “trái” (trái xoài – trái bóng), “nặng” (túi gạo nặng – nặng tình quê hương).',
      'Kiểm tra lại chính tả, dấu câu và nêu rõ nghĩa của từ được chọn ở dòng cuối.',
    ],
    sample:
      'Sáng sớm, em theo mẹ men theo con đường làng rợp bóng tre xanh ra thăm cánh đồng lúa chín vàng. Khung cảnh quê hương lúc bình minh thật hiền hoà, khiến lòng em thêm nặng tình gắn bó với nơi chôn rau cắt rốn. Khi mặt trời lên cao, hai mẹ con ghé quán nhỏ đầu xóm uống một cốc nước mía ngọt vị đường thanh mát.\n→ Ghi chú: Dùng cặp từ đồng âm "đường" (con đường làng / vị đường thanh mát) và từ đa nghĩa "nặng" (nặng tình gắn bó – nghĩa chuyển).',
  },
  part2: {
    badge: 'Viết ứng dụng cuối Phần 2 · Biện pháp Hoán dụ & Thành ngữ',
    title: 'Góc viết bài của em',
    prompt:
      'Viết một đoạn văn ngắn (khoảng 4–6 câu) nêu cảm nghĩ về vẻ đẹp của làng quê Việt Nam hoặc phẩm chất cao quý của cây tre và con người Việt Nam, trong đó vận dụng ít nhất 1 hình ảnh hoán dụ (như áo chàm, mái nhà tranh, đồng lúa chín, bàn tay...) hoặc 1 thành ngữ đã học (tre già măng mọc, đẽo cày giữa đường...).',
    placeholder:
      'Hãy viết đoạn văn cảm nghĩ của em tại đây, sử dụng ít nhất 1 phép hoán dụ hoặc 1 thành ngữ dân gian...',
    targetRange: '4–6 câu',
    minSentences: 4,
    maxSentences: 6,
    tips: [
      'Gợi ý phép hoán dụ: “mái nhà tranh”, “đồng lúa chín” (chỉ cuộc sống nông thôn thanh bình); “bàn tay” (chỉ người lao động cần cù).',
      'Gợi ý thành ngữ: “tre già măng mọc” (thế hệ trẻ tiếp bước cha ông) hoặc “đẽo cày giữa đường” (cần giữ chính kiến vững vàng).',
      'Thể hiện rõ tình cảm chân thành, tự hào của bản thân với quê hương, đất nước.',
    ],
    sample:
      'Đọc bài “Cây tre Việt Nam”, em càng thêm yêu mến và tự hào về vẻ đẹp bình dị của quê hương mình. Suốt bao đời nay, tre gắn bó với mái nhà tranh, đồng lúa chín và cùng bàn tay cần cù của người nông dân dựng xây cuộc sống ấm no. Khi Tổ quốc lâm nguy, tre lại kề vai sát cánh bên những người anh hùng để giữ gìn từng tấc đất thân yêu. Ngày nay, tiếp nối truyền thống “tre già măng mọc”, chúng em – những mầm non đất Việt – nguyện chăm chỉ học tập để góp phần xây dựng quê hương ngày càng giàu đẹp.\n→ Ghi chú: Vận dụng hoán dụ ("mái nhà tranh", "đồng lúa chín", "bàn tay") và thành ngữ ("tre già măng mọc").',
  },
} as const;

export default function VietnamesePractice() {
  const {
    state,
    breakdown,
    markDiligenceStep,
    setPracticeAnswer,
    resetPracticeSection,
    setWritingParagraph,
  } = useScore();
  const [section, setSection] = useState<'part1' | 'part2'>('part1');
  const [showWritingHelp, setShowWritingHelp] = useState<Record<'part1' | 'part2', boolean>>({
    part1: false,
    part2: false,
  });
  const [copiedWriting, setCopiedWriting] = useState(false);

  useEffect(() => {
    markDiligenceStep(section === 'part1' ? 'tv1-open' : 'tv2-open');
  }, [section, markDiligenceStep]);

  const selectedAnswers = state.practiceAnswers;
  const exercises = VIETNAMESE_PRACTICE_EXERCISES.filter((e) => e.section === section);

  const totalItemsInSection = exercises.reduce((acc, ex) => acc + ex.items.length, 0);
  const correctInSection = exercises.reduce(
    (acc, ex) =>
      acc +
      ex.items.filter((item) => selectedAnswers[item.id] === item.correctIndex).length,
    0
  );

  const handleSelect = (itemId: string, optionIdx: number) => {
    setPracticeAnswer(itemId, optionIdx);
    markDiligenceStep(section === 'part1' ? 'tv1-interact' : 'tv2-interact');
  };

  const handleResetSection = () => {
    const ids = exercises.flatMap((ex) => ex.items.map((item) => item.id));
    resetPracticeSection(ids);
  };

  const writingKey = section === 'part1' ? 'tv1' : 'tv2';
  const writingValue = section === 'part1' ? state.writingTv1 : state.writingTv2;
  const writingMeta = WRITING_PROMPTS[section];

  const sentenceCount = writingValue
    .split(/[.!?…]+/)
    .map((s) => s.trim())
    .filter((s) => s.length > 0).length;
  const wordCount = writingValue.trim()
    ? writingValue.trim().split(/\s+/).length
    : 0;
  const meetsSentenceGoal =
    sentenceCount >= writingMeta.minSentences && sentenceCount <= writingMeta.maxSentences;

  const handleWritingChange = (val: string) => {
    setWritingParagraph(writingKey, val);
    if (val.trim().length > 0) {
      markDiligenceStep(section === 'part1' ? 'tv1-interact' : 'tv2-interact');
    }
  };

  const handleCopyWriting = async () => {
    if (!writingValue.trim()) return;
    try {
      await navigator.clipboard.writeText(writingValue);
      setCopiedWriting(true);
      setTimeout(() => setCopiedWriting(false), 2000);
    } catch {
      // ignore clipboard errors
    }
  };

  return (
    <section aria-labelledby="practice-heading" className="space-y-8">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between border-b border-slate-200 pb-5">
        <div>
          <p className="text-xs font-medium text-teal-700 tracking-wide">
            Thực hành Tiếng Việt · Trang 92–93 & 99–100 · Điểm chuyên cần:{' '}
            <span className="font-mono tabular-nums font-semibold">
              {breakdown.practiceDiligencePoints}/12đ ({breakdown.practiceCompleted}/6 mốc)
            </span>
          </p>
          <h2 id="practice-heading" className="mt-1 text-2xl md:text-3xl font-semibold text-slate-900">
            Từ đồng âm, Từ đa nghĩa & Biện pháp Hoán dụ
          </h2>
        </div>

        <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg self-start">
          <button
            type="button"
            onClick={() => setSection('part1')}
            className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
              section === 'part1' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Phần 1 · Đồng âm & Đa nghĩa
          </button>
          <button
            type="button"
            onClick={() => setSection('part2')}
            className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
              section === 'part2' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Phần 2 · Hoán dụ & Thành ngữ
          </button>
        </div>
      </div>

      {/* Knowledge Quick Cards */}
      {section === 'part1' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-2.5">
            <h3 className="text-base font-semibold text-slate-900">Nhận biết từ đồng âm</h3>
            <p className="text-sm text-slate-700 leading-relaxed">
              Ví dụ: <span className="italic font-medium">“Một nghề cho chín còn hơn chín nghề.”</span>
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              Từ <span className="font-semibold text-slate-900">chín</span> thứ nhất chỉ tính chất (thành thạo, vững vàng), còn <span className="font-semibold text-slate-900">chín</span> thứ hai chỉ số lượng — nghĩa không có mối liên hệ nào với nhau.
            </p>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-2.5">
            <h3 className="text-base font-semibold text-slate-900">Nhận biết từ đa nghĩa</h3>
            <p className="text-sm text-slate-700 leading-relaxed">
              Ví dụ: <span className="italic font-medium">(1) Tôi ăn cơm.</span> vs{' '}
              <span className="italic font-medium">(2) Xe này ăn xăng nhiều.</span>
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              <span className="font-semibold text-slate-900">Ăn</span> (1) là tự cho thức nuôi sống vào cơ thể; <span className="font-semibold text-slate-900">ăn</span> (2) là tiếp nhận cái cần thiết để hoạt động — các nghĩa có mối liên quan với nhau.
            </p>
          </div>
        </div>
      ) : (
        <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-3">
          <h3 className="text-base font-semibold text-slate-900">Nhận biết Hoán dụ (trang 99–100)</h3>
          <p className="text-sm text-slate-700 leading-relaxed">
            Ví dụ: <span className="italic font-medium">“Áo chàm đưa buổi phân li / Cầm tay nhau biết nói gì hôm nay.”</span> (Tố Hữu, <span className="italic">Việt Bắc</span>).
          </p>
          <p className="text-sm text-slate-600 leading-relaxed">
            Ở đây <span className="font-semibold text-slate-900">áo chàm</span> được dùng với nghĩa hoán dụ, chỉ đồng bào Việt Bắc với trang phục đặc trưng. Ngoài quan hệ trang phục – người mang, quan hệ tương cận còn có: toàn thể – bộ phận, vật chứa – vật được chứa, sự vật – chất liệu,...
          </p>
        </div>
      )}

      {/* Progress & Reset Bar */}
      <div className="flex items-center justify-between bg-slate-100 border border-slate-200 rounded-lg px-4 py-3">
        <span className="text-xs font-medium text-slate-700 font-mono tabular-nums">
          Luyện tập phần này: {correctInSection}/{totalItemsInSection} câu đúng
        </span>
        <button
          type="button"
          onClick={handleResetSection}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-700 hover:text-slate-900 transition-colors"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Làm lại phần này
        </button>
      </div>

      {/* Interactive Exercises */}
      <div className="space-y-6">
        {exercises.map((ex) => (
          <article
            key={ex.id}
            className="bg-white border border-slate-200 rounded-xl p-6 space-y-5"
          >
            <div className="space-y-1">
              <p className="text-xs font-medium text-teal-700">{ex.number}</p>
              <h3 className="text-lg font-semibold text-slate-900">{ex.title}</h3>
              <p className="text-sm text-slate-600 leading-relaxed">{ex.prompt}</p>
            </div>

            <div className="space-y-5">
              {ex.items.map((item) => {
                const chosen = selectedAnswers[item.id];
                const isAnswered = chosen !== undefined;
                const isCorrect = chosen === item.correctIndex;

                return (
                  <div
                    key={item.id}
                    className="border-t border-slate-100 pt-4 space-y-3"
                  >
                    <div className="space-y-1">
                      <span className="text-xs font-semibold text-slate-800">{item.label}</span>
                      <p className="text-sm text-slate-800 bg-slate-50 border border-slate-200 rounded-lg px-4 py-2.5 whitespace-pre-line font-medium">
                        {item.context}
                      </p>
                    </div>

                    <div className="space-y-2">
                      {item.options.map((opt, optIdx) => {
                        const isThisChosen = chosen === optIdx;
                        const isThisCorrect = item.correctIndex === optIdx;

                        let btnClass =
                          'bg-white border-slate-200 text-slate-700 hover:border-slate-400';
                        if (isAnswered) {
                          if (isThisCorrect) {
                            btnClass = 'bg-emerald-50 border-emerald-400 text-emerald-950 font-medium';
                          } else if (isThisChosen) {
                            btnClass = 'bg-rose-50 border-rose-400 text-rose-950';
                          }
                        }

                        return (
                          <button
                            key={optIdx}
                            type="button"
                            onClick={() => handleSelect(item.id, optIdx)}
                            className={`w-full text-left px-4 py-3 rounded-lg border text-sm transition-colors flex items-start justify-between gap-3 ${btnClass}`}
                          >
                            <span>{opt}</span>
                            {isAnswered && isThisCorrect && (
                              <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 shrink-0 mt-0.5">
                                <CheckCircle2 className="w-4 h-4" />
                                Chính xác
                              </span>
                            )}
                            {isAnswered && isThisChosen && !isThisCorrect && (
                              <span className="inline-flex items-center gap-1 text-xs font-semibold text-rose-700 shrink-0 mt-0.5">
                                <XCircle className="w-4 h-4" />
                                Chưa đúng
                              </span>
                            )}
                          </button>
                        );
                      })}
                    </div>

                    {isAnswered && (
                      <div
                        className={`rounded-lg px-4 py-3 text-sm leading-relaxed border ${
                          isCorrect
                            ? 'bg-emerald-50/70 border-emerald-200 text-emerald-950'
                            : 'bg-amber-50/70 border-amber-200 text-amber-950'
                        }`}
                      >
                        <span className="font-semibold">Giải thích: </span>
                        {item.explanation}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </article>
        ))}
      </div>

      {/* Dedicated Writing Area at the End of Each Vietnamese Part */}
      <article className="bg-white border border-slate-200 rounded-xl p-6 md:p-7 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <div className="space-y-1">
            <p className="text-xs font-medium text-teal-700">{writingMeta.badge}</p>
            <h3 className="flex items-center gap-2 text-lg font-semibold text-slate-900">
              <Feather className="w-4 h-4 text-teal-700 shrink-0" />
              <span>{writingMeta.title}</span>
            </h3>
          </div>

          <div className="flex flex-wrap items-center gap-3 text-xs font-mono tabular-nums">
            <span className="text-slate-600">{wordCount} từ</span>
            <span
              className={`font-medium ${
                meetsSentenceGoal ? 'text-emerald-700' : 'text-slate-600'
              }`}
            >
              {sentenceCount} câu (gợi ý {writingMeta.targetRange})
            </span>
          </div>
        </div>

        <p className="text-sm text-slate-700 leading-relaxed">{writingMeta.prompt}</p>

        <textarea
          rows={5}
          value={writingValue}
          onChange={(e) => handleWritingChange(e.target.value)}
          placeholder={writingMeta.placeholder}
          className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-teal-700 focus:outline-none leading-relaxed"
        />

        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <button
            type="button"
            onClick={() =>
              setShowWritingHelp((prev) => ({ ...prev, [section]: !prev[section] }))
            }
            className="inline-flex items-center gap-1.5 text-xs font-medium text-teal-700 hover:text-teal-900 transition-colors"
          >
            {showWritingHelp[section] ? (
              <>
                <ChevronUp className="w-4 h-4" />
                Ẩn gợi ý viết bài
              </>
            ) : (
              <>
                <ChevronDown className="w-4 h-4" />
                Xem gợi ý & bài tham khảo
              </>
            )}
          </button>

          <div className="flex flex-wrap items-center gap-2">
            {writingValue.trim().length > 0 && (
              <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-700 mr-1">
                <CheckCircle2 className="w-3.5 h-3.5" />
                Đã tự động lưu
              </span>
            )}
            <button
              type="button"
              disabled={!writingValue.trim()}
              onClick={() => void handleCopyWriting()}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 bg-slate-100 rounded-lg hover:bg-slate-200 disabled:opacity-50 transition-colors whitespace-nowrap shrink-0"
            >
              {copiedWriting ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-700" />
                  Đã sao chép
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  Sao chép bài viết
                </>
              )}
            </button>
            <button
              type="button"
              disabled={!writingValue.trim()}
              onClick={() => setWritingParagraph(writingKey, '')}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-600 bg-white border border-slate-200 rounded-lg hover:bg-slate-100 disabled:opacity-50 transition-colors whitespace-nowrap shrink-0"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Xoá viết lại
            </button>
          </div>
        </div>

        {showWritingHelp[section] && (
          <div className="bg-teal-50/60 border border-teal-200 rounded-xl p-4 space-y-3 text-xs text-slate-800 leading-relaxed">
            <div className="space-y-1">
              <p className="font-semibold text-teal-900">Gợi ý triển khai:</p>
              <ul className="list-disc pl-4 space-y-1">
                {writingMeta.tips.map((tip, i) => (
                  <li key={i}>{tip}</li>
                ))}
              </ul>
            </div>
            <div className="border-t border-teal-200/70 pt-2.5 space-y-1">
              <p className="font-semibold text-teal-900">Đoạn văn tham khảo:</p>
              <p className="whitespace-pre-line text-slate-700">{writingMeta.sample}</p>
            </div>
          </div>
        )}
      </article>

      <ScrollCheckpoint
        key={section}
        stepId={section === 'part1' ? 'tv1-scroll' : 'tv2-scroll'}
      />
    </section>
  );
}
