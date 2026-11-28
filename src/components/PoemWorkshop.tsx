import { useEffect, useMemo, useState } from 'react';
import { CheckCircle2, Copy, Plus, RotateCcw, Save, Trash2, AlertCircle, LogIn } from 'lucide-react';
import {
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  query,
  serverTimestamp,
  setDoc,
  where,
} from 'firebase/firestore';
import { analyzeLucBatPoem } from '../utils/vietnameseProsody';
import { useAuth } from '../contexts/AuthContext';
import { useScore } from '../contexts/ScoreContext';
import { db, handleFirestoreError, OperationType } from '../firebase';
import ScrollCheckpoint from './ScrollCheckpoint';

const TOPICS = [
  'Quê hương',
  'Thiên nhiên',
  'Gia đình',
  'Mái trường',
  'Bạn bè',
];

const RHYME_BANK: Array<{ label: string; words: string[] }> = [
  { label: 'Vần -a (thanh bằng)', words: ['nhà', 'ta', 'xa', 'hoa', 'ca', 'qua', 'la đà', 'mặn mà'] },
  { label: 'Vần -ê (thanh bằng)', words: ['quê', 'về', 'bờ đê', 'say mê', 'làng quê'] },
  { label: 'Vần -ương (thanh bằng)', words: ['thương', 'hương', 'trường', 'đường', 'sương', 'vấn vương'] },
  { label: 'Vần -anh (thanh bằng)', words: ['xanh', 'cành', 'tranh', 'lành', 'long lanh', 'bên anh'] },
  { label: 'Vần -ời (thanh bằng)', words: ['trời', 'đời', 'lời', 'người', 'chơi vơi', 'gọi mời'] },
];

const DEFAULT_LINES = [
  'Quê em có lũy tre xanh',
  'Dòng sông uốn khúc quanh quanh xóm làng',
];

interface SavedPoem {
  id: string;
  topic: string;
  title: string;
  lines: string[];
  updatedMillis: number;
}

export default function PoemWorkshop({ onOpenLogin }: { onOpenLogin?: () => void }) {
  const { user, authReady } = useAuth();
  const { breakdown, markDiligenceStep, setPoemMetrics } = useScore();

  useEffect(() => {
    markDiligenceStep('tho-open');
  }, [markDiligenceStep]);

  // Part 1: Warm-up rhyme exercise (Trần Đăng Khoa, p. 100)
  const [blank1, setBlank1] = useState('');
  const [blank2, setBlank2] = useState('');
  const [blank3, setBlank3] = useState('');
  const [checkedWarmup, setCheckedWarmup] = useState(false);

  // Part 2: Lục bát composition studio
  const [topic, setTopic] = useState('Quê hương');
  const [title, setTitle] = useState('Chiều quê');
  const [lines, setLines] = useState<string[]>(DEFAULT_LINES);
  const [copied, setCopied] = useState(false);

  // Saved poems in Firestore
  const [savedPoems, setSavedPoems] = useState<SavedPoem[]>([]);
  const [savingPoem, setSavingPoem] = useState(false);
  const [saveNotice, setSaveNotice] = useState<string | null>(null);

  useEffect(() => {
    if (!authReady || !user || !user.emailVerified) {
      setSavedPoems([]);
      return;
    }

    const path = `users/${user.uid}/poems`;
    const q = query(
      collection(db, 'users', user.uid, 'poems'),
      where('userId', '==', user.uid)
    );

    const unsubscribe = onSnapshot(
      q,
      (snap) => {
        const list: SavedPoem[] = snap.docs.map((d) => {
          const data = d.data();
          const updatedAt = data.updatedAt as { toMillis?: () => number } | undefined;
          return {
            id: d.id,
            topic: typeof data.topic === 'string' ? data.topic : 'Quê hương',
            title: typeof data.title === 'string' ? data.title : 'Không đề',
            lines: Array.isArray(data.lines) ? data.lines.filter((x): x is string => typeof x === 'string') : [],
            updatedMillis: updatedAt?.toMillis ? updatedAt.toMillis() : 0,
          };
        });
        list.sort((a, b) => b.updatedMillis - a.updatedMillis);
        setSavedPoems(list);
      },
      (error) => {
        handleFirestoreError(error, OperationType.LIST, path);
      }
    );

    return () => unsubscribe();
  }, [authReady, user]);

  const analysis = useMemo(() => analyzeLucBatPoem(lines), [lines]);
  const totalPassedLines = analysis.filter((l) => l.issues.length === 0).length;

  const isBlank1Ok = blank1.trim().toLowerCase() === 'gần';
  const isBlank2Ok = ['đa', 'hoa', 'na', 'tra'].includes(blank2.trim().toLowerCase());
  const isBlank3Ok = ['là', 'tà'].includes(blank3.trim().toLowerCase());

  useEffect(() => {
    const warmupScore = checkedWarmup
      ? (isBlank1Ok ? 1 : 0) + (isBlank2Ok ? 1 : 0) + (isBlank3Ok ? 1 : 0)
      : 0;
    const validPairs = Math.floor(totalPassedLines / 2);
    setPoemMetrics(warmupScore, validPairs);
  }, [checkedWarmup, isBlank1Ok, isBlank2Ok, isBlank3Ok, totalPassedLines, setPoemMetrics]);

  const handleAddPair = () => {
    markDiligenceStep('tho-action');
    if (lines.length >= 24) return;
    setLines((prev) => [...prev, '', '']);
  };

  const handleRemoveLastPair = () => {
    markDiligenceStep('tho-action');
    if (lines.length <= 2) return;
    setLines((prev) => prev.slice(0, prev.length - 2));
  };

  const handleUpdateLine = (idx: number, value: string) => {
    markDiligenceStep('tho-edit');
    setLines((prev) => prev.map((l, i) => (i === idx ? value : l)));
  };

  const handleCopyPoem = async () => {
    markDiligenceStep('tho-action');
    const formatted = `${title ? title.toUpperCase() + '\n\n' : ''}${lines.join('\n')}`;
    try {
      await navigator.clipboard.writeText(formatted);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // fallback ignore
    }
  };

  const handleSaveToAccount = async () => {
    markDiligenceStep('tho-action');
    if (!user || !user.emailVerified) {
      onOpenLogin?.();
      return;
    }

    const sanitizedLines = lines
      .map((l) => l.trim().slice(0, 200))
      .slice(0, 24);
    if (sanitizedLines.length < 2 || !sanitizedLines[0]) {
      setSaveNotice('Vui lòng nhập ít nhất 1 cặp lục bát trước khi lưu.');
      return;
    }

    setSavingPoem(true);
    setSaveNotice(null);
    const poemId = `poem_${Date.now()}`;
    const path = `users/${user.uid}/poems/${poemId}`;
    try {
      await setDoc(doc(db, 'users', user.uid, 'poems', poemId), {
        userId: user.uid,
        topic: (topic || 'Quê hương').slice(0, 64),
        title: (title.trim() || 'Bài thơ lục bát').slice(0, 120),
        lines: sanitizedLines,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      setSaveNotice('Đã lưu bài thơ vào tài khoản của em.');
    } catch (err) {
      handleFirestoreError(err, OperationType.CREATE, path);
    } finally {
      setSavingPoem(false);
    }
  };

  const handleDeleteSavedPoem = async (poemId: string) => {
    if (!user) return;
    const path = `users/${user.uid}/poems/${poemId}`;
    try {
      await deleteDoc(doc(db, 'users', user.uid, 'poems', poemId));
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, path);
    }
  };

  return (
    <section aria-labelledby="poem-workshop-heading" className="space-y-10">
      <div className="border-b border-slate-200 pb-5">
        <p className="text-xs font-medium text-teal-700 tracking-wide">
          Viết · Trang 100 · Điểm chuyên cần Tập làm thơ:{' '}
          <span className="font-mono tabular-nums font-semibold">
            {breakdown.poemDiligencePoints}/10đ ({breakdown.poemCompleted}/5 mốc)
          </span>
        </p>
        <h2 id="poem-workshop-heading" className="mt-1 text-2xl md:text-3xl font-semibold text-slate-900">
          Tập làm một bài thơ lục bát
        </h2>
      </div>

      {/* Part 1: Khởi động viết (Tập gieo vần theo Trần Đăng Khoa) */}
      <div className="bg-white border border-slate-200 rounded-xl p-6 md:p-8 space-y-5">
        <div className="space-y-1">
          <p className="text-xs font-semibold text-teal-700">1. Khởi động viết · Tập gieo vần</p>
          <p className="text-sm text-slate-600">
            Chọn những tiếng thích hợp để điền vào chỗ trống trong đoạn thơ dưới đây (Theo Trần Đăng Khoa):
          </p>
        </div>

        <div className="bg-slate-50 border border-slate-200 rounded-xl p-6 space-y-3 font-editorial text-lg text-slate-900">
          <p>Tiếng chim vách núi nhỏ dần</p>
          <p className="flex flex-wrap items-center gap-2">
            <span>Rì rầm tiếng suối khi</span>
            <input
              type="text"
              value={blank1}
              onChange={(e) => {
                setBlank1(e.target.value);
                setCheckedWarmup(false);
                markDiligenceStep('tho-warmup');
              }}
              placeholder="..."
              aria-label="Chỗ trống thứ nhất"
              className="w-24 px-2.5 py-1 text-center font-sans text-base rounded-md border border-slate-300 bg-white focus:border-teal-700 focus:outline-none"
            />
            <span>khi xa</span>
          </p>
          <p className="flex flex-wrap items-center gap-2">
            <span>Ngoài thềm rơi chiếc lá</span>
            <input
              type="text"
              value={blank2}
              onChange={(e) => {
                setBlank2(e.target.value);
                setCheckedWarmup(false);
                markDiligenceStep('tho-warmup');
              }}
              placeholder="..."
              aria-label="Chỗ trống thứ hai"
              className="w-24 px-2.5 py-1 text-center font-sans text-base rounded-md border border-slate-300 bg-white focus:border-teal-700 focus:outline-none"
            />
          </p>
          <p className="flex flex-wrap items-center gap-2">
            <span>Tiếng rơi rất mỏng như</span>
            <input
              type="text"
              value={blank3}
              onChange={(e) => {
                setBlank3(e.target.value);
                setCheckedWarmup(false);
                markDiligenceStep('tho-warmup');
              }}
              placeholder="..."
              aria-label="Chỗ trống thứ ba"
              className="w-24 px-2.5 py-1 text-center font-sans text-base rounded-md border border-slate-300 bg-white focus:border-teal-700 focus:outline-none"
            />
            <span>rơi nghiêng.</span>
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => {
              setCheckedWarmup(true);
              markDiligenceStep('tho-warmup');
            }}
            className="px-4 py-2 text-xs font-medium text-white bg-teal-700 rounded-lg hover:bg-teal-800 transition-colors whitespace-nowrap shrink-0"
          >
            Kiểm tra gieo vần
          </button>
          <button
            type="button"
            onClick={() => {
              setBlank1('gần');
              setBlank2('đa');
              setBlank3('là');
              setCheckedWarmup(true);
              markDiligenceStep('tho-warmup');
            }}
            className="px-4 py-2 text-xs font-medium text-slate-700 bg-slate-100 rounded-lg hover:bg-slate-200 transition-colors whitespace-nowrap shrink-0"
          >
            Điền gợi ý nguyên tác
          </button>
        </div>

        {checkedWarmup && (
          <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 text-sm text-slate-800 space-y-1.5">
            <p className="font-semibold">Kết quả kiểm tra:</p>
            <ul className="space-y-1 text-xs md:text-sm">
              <li className={isBlank1Ok ? 'text-emerald-800' : 'text-amber-800'}>
                • Chỗ trống 1: {isBlank1Ok ? 'Chính xác ("gần" vần với "dần" và mang thanh huyền đối với "xa" thanh ngang).' : 'Gợi ý: "gần" (vần -ân với "dần", thanh huyền, đối nghĩa với "xa").'}
              </li>
              <li className={isBlank2Ok ? 'text-emerald-800' : 'text-amber-800'}>
                • Chỗ trống 2: {isBlank2Ok ? 'Hợp luật vần -a và thanh bằng (nguyên tác Trần Đăng Khoa dùng "đa").' : 'Gợi ý: "đa" (hoặc tiếng thanh bằng vần -a hợp cảnh rơi chiếc lá).'}
              </li>
              <li className={isBlank3Ok ? 'text-emerald-800' : 'text-amber-800'}>
                • Chỗ trống 3: {isBlank3Ok ? 'Chính xác ("là" vần với "đa", thanh huyền đối với "nghiêng" thanh ngang).' : 'Gợi ý: "là" (vần -a với "đa", thanh huyền để đối với "nghiêng" thanh ngang ở cuối câu).'}
              </li>
            </ul>
          </div>
        )}
      </div>

      {/* Part 2: Real-time Lục Bát Composition Studio */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-8 bg-white border border-slate-200 rounded-xl p-6 md:p-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-slate-100 pb-4">
            <div>
              <p className="text-xs font-semibold text-teal-700">2. Thực hành viết · Xưởng sáng tác</p>
              <h3 className="text-lg font-semibold text-slate-900 mt-0.5">
                Trình kiểm tra luật Lục bát tự động
              </h3>
            </div>
            <span className="text-xs font-mono tabular-nums text-slate-600">
              Đạt chuẩn: {totalPassedLines}/{lines.length} dòng
            </span>
          </div>

          {/* Topic & Title */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-slate-700">Đề tài bài thơ</label>
              <div className="flex flex-wrap gap-1.5">
                {TOPICS.map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => {
                      setTopic(t);
                      markDiligenceStep('tho-edit');
                    }}
                    className={`px-2.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                      topic === t
                        ? 'bg-teal-700 text-white'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="poem-title-input" className="text-xs font-medium text-slate-700">
                Nhan đề bài thơ
              </label>
              <input
                id="poem-title-input"
                type="text"
                maxLength={120}
                value={title}
                onChange={(e) => {
                  setTitle(e.target.value);
                  markDiligenceStep('tho-edit');
                }}
                placeholder="Ví dụ: Bến sông quê, Bóng tre làng..."
                className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm text-slate-900 focus:bg-white focus:border-teal-700 focus:outline-none"
              />
            </div>
          </div>

          {/* Line Editors with Real-Time Prosody Diagnostics */}
          <div className="space-y-4">
            {lines.map((line, idx) => {
              const res = analysis[idx];
              const isSix = res.expectedCount === 6;
              const isOk = res.issues.length === 0 && res.syllables.length > 0;

              return (
                <div
                  key={idx}
                  className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 space-y-3"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2 text-xs font-mono tabular-nums">
                      <span className="font-semibold text-slate-900">
                        Dòng {idx + 1} ({isSix ? '6 tiếng · Lục' : '8 tiếng · Bát'})
                      </span>
                      <span aria-hidden="true">·</span>
                      <span
                        className={
                          res.countOk ? 'text-emerald-700 font-semibold' : 'text-amber-700 font-semibold'
                        }
                      >
                        {res.syllables.length}/{res.expectedCount} tiếng
                      </span>
                    </div>

                    {isOk ? (
                      <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-700">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        Đúng luật
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-xs font-medium text-amber-700">
                        <AlertCircle className="w-3.5 h-3.5" />
                        Cần chỉnh sửa
                      </span>
                    )}
                  </div>

                  <input
                    type="text"
                    maxLength={200}
                    value={line}
                    onChange={(e) => handleUpdateLine(idx, e.target.value)}
                    placeholder={
                      isSix
                        ? 'Nhập dòng 6 tiếng (tiếng 4 Trắc, tiếng 6 Bằng)...'
                        : 'Nhập dòng 8 tiếng (tiếng 6 hiệp vần dòng trên, đối huyền–ngang với tiếng 8)...'
                    }
                    className="w-full rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-base font-editorial text-slate-900 focus:border-teal-700 focus:outline-none"
                  />

                  {res.syllables.length > 0 && (
                    <div className="flex flex-wrap gap-1.5">
                      {res.syllables.map((s, wIdx) => {
                        const pos = wIdx + 1;
                        const isB = s.bangTrac === 'B';
                        return (
                          <span
                            key={wIdx}
                            className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-xs border ${
                              isB
                                ? 'bg-sky-50 border-sky-200 text-sky-900'
                                : 'bg-amber-50 border-amber-200 text-amber-900'
                            }`}
                          >
                            <span className="font-medium">{s.clean}</span>
                            <span className="font-mono text-[10px] opacity-80">
                              {pos}:{s.bangTrac}
                            </span>
                          </span>
                        );
                      })}
                    </div>
                  )}

                  {res.issues.length > 0 && (
                    <ul className="space-y-1 text-xs text-amber-800">
                      {res.issues.map((iss, i) => (
                        <li key={i}>• {iss}</li>
                      ))}
                    </ul>
                  )}
                </div>
              );
            })}
          </div>

          {/* Actions */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleAddPair}
                disabled={lines.length >= 24}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-white bg-teal-700 rounded-lg hover:bg-teal-800 disabled:opacity-50 transition-colors whitespace-nowrap shrink-0"
              >
                <Plus className="w-3.5 h-3.5" />
                Thêm 1 cặp lục bát
              </button>
              {lines.length > 2 && (
                <button
                  type="button"
                  onClick={handleRemoveLastPair}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-slate-700 bg-slate-100 rounded-lg hover:bg-slate-200 transition-colors whitespace-nowrap shrink-0"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  Bớt cặp cuối
                </button>
              )}
              <button
                type="button"
                onClick={() => {
                  setLines(DEFAULT_LINES);
                  markDiligenceStep('tho-action');
                }}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-slate-700 bg-slate-100 rounded-lg hover:bg-slate-200 transition-colors whitespace-nowrap shrink-0"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Khôi phục mẫu
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => void handleSaveToAccount()}
                disabled={savingPoem}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-white bg-slate-900 rounded-lg hover:bg-slate-800 disabled:opacity-60 transition-colors whitespace-nowrap shrink-0"
              >
                {user ? <Save className="w-3.5 h-3.5" /> : <LogIn className="w-3.5 h-3.5" />}
                {savingPoem ? 'Đang lưu...' : user ? 'Lưu vào tài khoản' : 'Đăng nhập để lưu'}
              </button>

              <button
                type="button"
                onClick={handleCopyPoem}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-slate-900 border border-slate-300 bg-white rounded-lg hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0"
              >
                <Copy className="w-3.5 h-3.5" />
                {copied ? 'Đã sao chép bài thơ' : 'Sao chép bài thơ'}
              </button>
            </div>
          </div>

          {saveNotice && (
            <p className="text-xs font-medium text-teal-800 bg-teal-50 border border-teal-200 rounded-lg px-3.5 py-2.5">
              {saveNotice}
            </p>
          )}
        </div>

        {/* Right Sidebar: Saved Poems + Rhyme Helper */}
        <aside className="lg:col-span-4 space-y-6">
          <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
            <h4 className="text-base font-semibold text-slate-900">Kho thơ đã lưu của em</h4>
            {!user ? (
              <div className="space-y-3 text-xs text-slate-600 leading-relaxed">
                <p>Đăng nhập để lưu các bài thơ lục bát em sáng tác và xem lại bất cứ lúc nào.</p>
                <button
                  type="button"
                  onClick={() => onOpenLogin?.()}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-white bg-teal-700 rounded-lg hover:bg-teal-800 transition-colors"
                >
                  <LogIn className="w-3.5 h-3.5" />
                  Đăng nhập bằng Google
                </button>
              </div>
            ) : savedPoems.length === 0 ? (
              <p className="text-xs text-slate-500 leading-relaxed">
                Chưa có bài thơ nào được lưu. Hãy hoàn thiện bài thơ và bấm “Lưu vào tài khoản”.
              </p>
            ) : (
              <ul className="space-y-3">
                {savedPoems.map((p) => (
                  <li
                    key={p.id}
                    className="rounded-lg border border-slate-200 bg-slate-50 p-3 space-y-2"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          setTitle(p.title);
                          setTopic(p.topic);
                          setLines(p.lines);
                        }}
                        className="text-left group"
                      >
                        <p className="text-sm font-semibold text-slate-900 group-hover:text-teal-700">
                          {p.title}
                        </p>
                        <p className="text-xs text-slate-500">
                          {p.topic} · {p.lines.length} dòng
                        </p>
                      </button>
                      <button
                        type="button"
                        onClick={() => void handleDeleteSavedPoem(p.id)}
                        aria-label={`Xoá bài thơ ${p.title}`}
                        className="p-1 text-slate-400 hover:text-rose-700 transition-colors"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-5">
            <div className="space-y-1">
              <h4 className="text-base font-semibold text-slate-900">Kho vần bằng gợi ý</h4>
              <p className="text-xs text-slate-600">
                Dùng cho tiếng thứ 6 và thứ 8 (chú ý xen kẽ thanh ngang và thanh huyền trong dòng 8).
              </p>
            </div>

            <div className="space-y-4">
              {RHYME_BANK.map((group) => (
                <div key={group.label} className="space-y-1.5">
                  <p className="text-xs font-semibold text-teal-800">{group.label}</p>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    {group.words.join(' · ')}
                  </p>
                </div>
              ))}
            </div>

            <div className="border-t border-slate-100 pt-4 space-y-2 text-xs text-slate-600 leading-relaxed">
              <p className="font-semibold text-slate-800">Mẹo viết hay (trang 100):</p>
              <p>• Hình dung hình ảnh nổi bật về {topic.toLowerCase()} (dòng sông, cánh đồng, mái trường, nụ cười của mẹ...).</p>
              <p>• Chọn các từ ngữ giàu sức gợi hình, gợi cảm, có thể dùng so sánh, nhân hoá hoặc hoán dụ.</p>
              <p>• Đặt nhan đề phù hợp sau khi hoàn thành các cặp lục bát.</p>
            </div>
          </div>
        </aside>
      </div>

      <ScrollCheckpoint stepId="tho-studio" />
    </section>
  );
}
