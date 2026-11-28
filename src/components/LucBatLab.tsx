import { useMemo, useState } from 'react';
import { BookOpen, Info } from 'lucide-react';
import { CA_DAO_POEMS, TRI_THUC_NGU_VAN, VAN_BAN_2_DATA } from '../data/bai4Data';
import { analyzeLine, AnalyzedSyllable, doRhymesMatch } from '../utils/vietnameseProsody';
import { useScore } from '../contexts/ScoreContext';
import ScrollCheckpoint from './ScrollCheckpoint';

type SampleKey = 'ca-dao-1' | 'ca-dao-2' | 'ca-dao-3' | 'chuyen-co';
type OverlayMode = 'tone' | 'rhyme' | 'rhythm';

interface SampleMeta {
  key: SampleKey;
  label: string;
  subtitle: string;
  isBienThe: boolean;
  lines: string[];
  rhythmBreaks: number[][];
  note: string;
}

const SAMPLES: SampleMeta[] = [
  {
    key: 'ca-dao-1',
    label: 'Ca dao 1 (Thăng Long)',
    subtitle: 'Lục bát chính thể · 6–8–6–8',
    isBienThe: false,
    lines: CA_DAO_POEMS[0].lines,
    rhythmBreaks: CA_DAO_POEMS[0].rhythmBreaks,
    note: 'Mẫu mực về luật bằng trắc: tiếng 4 thanh trắc (trúc, Võ, toả, Thái), tiếng 6 và 8 thanh bằng, cặp tiếng 6–8 dòng tám đối bậc huyền–ngang (gà – Xương, gương – Hồ).',
  },
  {
    key: 'ca-dao-2',
    label: 'Ca dao 2 (Xứ Lạng)',
    subtitle: 'Lục bát chính thể · 6–8–6–8',
    isBienThe: false,
    lines: CA_DAO_POEMS[1].lines,
    rhythmBreaks: CA_DAO_POEMS[1].rhythmBreaks,
    note: 'Gieo vần chân – vần lưng liền mạch: xa (6) – ba (6), đồng (8) – trông (6) – sông (6). Dòng 2 "ba – đồng" (ngang – huyền) chuẩn đối bậc thanh bằng.',
  },
  {
    key: 'ca-dao-3',
    label: 'Ca dao 3 (Sông Hương)',
    subtitle: 'Lục bát biến thể · 7–7–6–8',
    isBienThe: true,
    lines: CA_DAO_POEMS[2].lines,
    rhythmBreaks: CA_DAO_POEMS[2].rhythmBreaks,
    note: 'Biến thể ở hai dòng đầu (7 tiếng, nhịp lẻ 3/4) mô phỏng nhịp chèo đò trôi qua các địa danh Huế (Đông Ba – Đập Đá – Vĩ Dạ – ngã ba Sình), rồi trở về cặp lục bát 6–8 ở hai câu cuối.',
  },
  {
    key: 'chuyen-co',
    label: 'Chuyện cổ nước mình',
    subtitle: 'Trích 4 dòng mở đầu · Lâm Thị Mỹ Dạ',
    isBienThe: false,
    lines: VAN_BAN_2_DATA.lines.slice(0, 4),
    rhythmBreaks: [
      [2, 4],
      [4],
      [2, 4],
      [4],
    ],
    note: 'Thơ lục bát hiện đại giữ nhịp 2/2/2 và 4/4 uyển chuyển, giọng thủ thỉ tâm tình (tôi – vời, xa – ta).',
  },
];

export default function LucBatLab() {
  const { breakdown, markDiligenceStep } = useScore();
  const [selectedSample, setSelectedSample] = useState<SampleKey>('ca-dao-1');
  const [overlay, setOverlay] = useState<OverlayMode>('tone');
  const [selectedToken, setSelectedToken] = useState<{
    lineIdx: number;
    wordIdx: number;
    syllable: AnalyzedSyllable;
  } | null>(null);
  const [activeConceptId, setActiveConceptId] = useState<string>(TRI_THUC_NGU_VAN[0].id);

  const sample = useMemo(
    () => SAMPLES.find((s) => s.key === selectedSample) ?? SAMPLES[0],
    [selectedSample]
  );

  const analyzedLines = useMemo(
    () => sample.lines.map((line) => analyzeLine(line)),
    [sample]
  );

  // Identify rhyme chains in current sample for highlighting
  const rhymeLinks = useMemo(() => {
    const links: Array<{ lineA: number; wordA: number; lineB: number; wordB: number; group: number }> = [];
    let groupCounter = 0;
    for (let i = 0; i < analyzedLines.length - 1; i++) {
      const curr = analyzedLines[i];
      const next = analyzedLines[i + 1];
      if (curr.length >= 6 && next.length >= 6) {
        // For standard 6-8, last word of line i rhymes with 6th word (index 5) of line i+1
        const anchorA = curr.length - 1;
        const anchorB = next.length >= 6 ? 5 : next.length - 1;
        if (doRhymesMatch(curr[anchorA].clean, next[anchorB].clean).match) {
          // Check if anchorA already belongs to a group
          const existing = links.find((l) => l.lineB === i && l.wordB === anchorA);
          const group = existing ? existing.group : groupCounter++;
          links.push({ lineA: i, wordA: anchorA, lineB: i + 1, wordB: anchorB, group });
        }
      }
    }
    return links;
  }, [analyzedLines]);

  const getRhymeGroup = (lineIdx: number, wordIdx: number): number | null => {
    const found = rhymeLinks.find(
      (l) => (l.lineA === lineIdx && l.wordA === wordIdx) || (l.lineB === lineIdx && l.wordB === wordIdx)
    );
    return found ? found.group : null;
  };

  const activeConcept =
    TRI_THUC_NGU_VAN.find((c) => c.id === activeConceptId) ?? TRI_THUC_NGU_VAN[0];

  return (
    <section aria-labelledby="luc-bat-lab-heading" className="space-y-8">
      <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between border-b border-slate-200 pb-5">
        <div>
          <p className="text-xs font-medium text-teal-700 tracking-wide">
            Tri thức Ngữ văn · Trang 89 · Chuyên cần phần Tri thức:{' '}
            <span className="font-mono tabular-nums font-semibold">
              {breakdown.triThucDiligencePoints}/12đ ({breakdown.triThucCompleted}/6 mốc)
            </span>
          </p>
          <h2 id="luc-bat-lab-heading" className="mt-1 text-2xl md:text-3xl font-semibold text-slate-900 text-balance">
            Phòng thí nghiệm Luật thơ Lục bát
          </h2>
        </div>
        <p className="text-sm text-slate-600 max-w-md">
          Chọn bài thơ mẫu và chuyển đổi chế độ quan sát để khám phá thanh điệu Bằng/Trắc, cách gieo vần và ngắt nhịp.
        </p>
      </div>

      {/* Two-Zone Educational Sandbox: Left Stage (65%) + Right Concept Deck (35%) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Interactive Stage */}
        <div className="lg:col-span-8 bg-white border border-slate-200 rounded-xl p-6 md:p-8 space-y-6">
          {/* Sample Selector & Mode Controls */}
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between border-b border-slate-100 pb-5">
            <div className="flex flex-wrap items-center gap-1.5" role="tablist" aria-label="Chọn bài thơ mẫu">
              {SAMPLES.map((s) => (
                <button
                  key={s.key}
                  type="button"
                  role="tab"
                  aria-selected={selectedSample === s.key}
                  onClick={() => {
                    setSelectedSample(s.key);
                    setSelectedToken(null);
                    markDiligenceStep('tt-sample');
                  }}
                  className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                    selectedSample === s.key
                      ? 'bg-teal-700 text-white'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  {s.label}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg self-start">
              <button
                type="button"
                onClick={() => {
                  setOverlay('tone');
                  markDiligenceStep('tt-mode');
                }}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  overlay === 'tone'
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Thanh Bằng / Trắc
              </button>
              <button
                type="button"
                onClick={() => {
                  setOverlay('rhyme');
                  markDiligenceStep('tt-mode');
                }}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  overlay === 'rhyme'
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Gieo vần
              </button>
              <button
                type="button"
                onClick={() => {
                  setOverlay('rhythm');
                  markDiligenceStep('tt-mode');
                }}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  overlay === 'rhythm'
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Ngắt nhịp
              </button>
            </div>
          </div>

          {/* Poem Header Info (Clean unboxed metadata) */}
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
            <span>{sample.subtitle}</span>
            <span>{sample.isBienThe ? 'Thể biến đổi linh hoạt' : 'Tuân thủ luật 6–8 chuẩn'}</span>
          </div>

          {/* Interactive Syllable Matrix */}
          <div className="space-y-4 py-2">
            {analyzedLines.map((syllables, lineIdx) => {
              const breaks = sample.rhythmBreaks[lineIdx] ?? [];
              const lineCount = syllables.length;
              return (
                <div
                  key={lineIdx}
                  className="flex flex-col sm:flex-row sm:items-center gap-3 pb-3 border-b border-slate-100 last:border-b-0"
                >
                  <div className="w-24 shrink-0 flex items-center gap-2 text-xs font-mono tabular-nums text-slate-500">
                    <span>Dòng {lineIdx + 1}</span>
                    <span aria-hidden="true">·</span>
                    <span>{lineCount} tiếng</span>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    {syllables.map((syl, wordIdx) => {
                      const pos = wordIdx + 1;
                      const isKeyPos = pos === 2 || pos === 4 || pos === 6 || pos === 8;
                      const rhymeGroup = getRhymeGroup(lineIdx, wordIdx);
                      const isSelected =
                        selectedToken?.lineIdx === lineIdx && selectedToken?.wordIdx === wordIdx;

                      let tokenStyle = 'bg-slate-50 border-slate-200 text-slate-800';
                      let badgeText: string | null = null;

                      if (overlay === 'tone') {
                        if (syl.bangTrac === 'B') {
                          tokenStyle = isKeyPos
                            ? 'bg-sky-50 border-sky-300 text-sky-950'
                            : 'bg-sky-50/50 border-slate-200 text-slate-800';
                          badgeText = `B · ${syl.tone === 'huyen' ? 'huyền' : 'ngang'}`;
                        } else {
                          tokenStyle = isKeyPos
                            ? 'bg-amber-50 border-amber-300 text-amber-950'
                            : 'bg-amber-50/40 border-slate-200 text-slate-800';
                          badgeText = 'T';
                        }
                      } else if (overlay === 'rhyme') {
                        if (rhymeGroup !== null) {
                          tokenStyle =
                            rhymeGroup % 2 === 0
                              ? 'bg-emerald-50 border-emerald-400 text-emerald-950'
                              : 'bg-indigo-50 border-indigo-400 text-indigo-950';
                          badgeText = `Vần -${syl.rime}`;
                        } else {
                          badgeText = `-${syl.rime}`;
                        }
                      } else {
                        badgeText = `${pos}`;
                        if (isKeyPos) {
                          tokenStyle = 'bg-slate-100 border-slate-300 text-slate-900';
                        }
                      }

                      const showBreakAfter = overlay === 'rhythm' && breaks.includes(pos);

                      return (
                        <div key={wordIdx} className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => {
                              setSelectedToken({ lineIdx, wordIdx, syllable: syl });
                              markDiligenceStep('tt-syllable');
                            }}
                            className={`group flex flex-col items-center px-2.5 py-1.5 rounded-lg border text-left transition-all ${tokenStyle} ${
                              isSelected ? 'ring-2 ring-teal-700 ring-offset-1' : 'hover:border-slate-400'
                            }`}
                          >
                            <span className="text-base font-medium leading-snug">{syl.raw}</span>
                            <span className="text-[11px] font-mono tabular-nums opacity-80 whitespace-nowrap">
                              {badgeText}
                            </span>
                          </button>
                          {showBreakAfter && (
                            <span
                              className="text-lg font-mono font-semibold text-teal-700 px-0.5 select-none"
                              aria-label="ngắt nhịp"
                            >
                              /
                            </span>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Legend & Selected Syllable Inspector */}
          <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            {overlay === 'tone' && (
              <div className="flex flex-wrap items-center gap-4 text-xs text-slate-700">
                <span className="inline-flex items-center gap-1.5">
                  <span className="px-1.5 py-0.5 rounded bg-sky-100 text-sky-900 font-mono font-semibold">B</span>
                  Thanh Bằng (ngang, huyền)
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="px-1.5 py-0.5 rounded bg-amber-100 text-amber-900 font-mono font-semibold">T</span>
                  Thanh Trắc (sắc, hỏi, ngã, nặng)
                </span>
              </div>
            )}
            {overlay === 'rhyme' && (
              <div className="flex flex-wrap items-center gap-4 text-xs text-slate-700">
                <span className="inline-flex items-center gap-1.5">
                  <span className="px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-900 font-mono font-semibold">Vần 1</span>
                  Vần liên kết cặp 1
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="px-1.5 py-0.5 rounded bg-indigo-100 text-indigo-900 font-mono font-semibold">Vần 2</span>
                  Vần liên kết cặp 2
                </span>
              </div>
            )}
            {overlay === 'rhythm' && (
              <div className="text-xs text-slate-700">
                Dấu <span className="font-mono font-semibold text-teal-700">/</span> đánh dấu chỗ ngắt nhịp phổ biến khi ngâm đọc.
              </div>
            )}

            {selectedToken ? (
              <div className="text-xs text-slate-800 font-medium">
                Đang chọn: <span className="font-semibold text-teal-800">“{selectedToken.syllable.clean}”</span> (tiếng{' '}
                {selectedToken.wordIdx + 1}, dòng {selectedToken.lineIdx + 1}) · {selectedToken.syllable.toneLabel} (
                {selectedToken.syllable.bangTrac === 'B' ? 'Bằng' : 'Trắc'}) · Vần -{selectedToken.syllable.rime}
              </div>
            ) : (
              <div className="text-xs text-slate-500">
                Bấm vào một tiếng bất kì để phân tích thanh điệu và phần vần.
              </div>
            )}
          </div>

          <p className="text-sm text-slate-600 leading-relaxed">{sample.note}</p>
        </div>

        {/* Right Concept Deck (35%) */}
        <aside className="lg:col-span-4 bg-white border border-slate-200 rounded-xl p-6 space-y-5">
          <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
            <BookOpen className="w-4 h-4 text-teal-700 shrink-0" />
            <span>Hệ thống Tri thức Ngữ văn</span>
          </div>

          <div className="grid grid-cols-2 gap-1.5 p-1 bg-slate-100 rounded-lg">
            {TRI_THUC_NGU_VAN.map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => {
                  setActiveConceptId(c.id);
                  markDiligenceStep('tt-syllable');
                }}
                className={`px-2.5 py-2 text-xs font-medium rounded-md transition-colors truncate ${
                  activeConceptId === c.id
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {c.title}
              </button>
            ))}
          </div>

          <div className="space-y-3 pt-1">
            <h3 className="text-base font-semibold text-slate-900">{activeConcept.title}</h3>
            <ul className="space-y-3 text-sm text-slate-700 leading-relaxed">
              {activeConcept.points.map((pt, idx) => (
                <li key={idx} className="flex gap-2.5">
                  <span className="font-mono text-xs font-semibold text-teal-700 mt-1 shrink-0 tabular-nums">
                    0{idx + 1}.
                  </span>
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="border-t border-slate-100 pt-4 text-xs text-slate-600 space-y-2">
            <div className="flex items-center gap-1.5 font-semibold text-slate-800">
              <Info className="w-3.5 h-3.5 text-teal-700 shrink-0" />
              <span>Quy tắc vàng dòng 8 tiếng</span>
            </div>
            <p className="leading-relaxed">
              Tiếng thứ 6 và thứ 8 đều là thanh Bằng, nhưng phải luân phiên bậc: nếu tiếng 6 mang{' '}
              <span className="font-semibold text-slate-900">thanh huyền</span> thì tiếng 8 mang{' '}
              <span className="font-semibold text-slate-900">thanh ngang</span> (và ngược lại).
            </p>
          </div>
        </aside>
      </div>

      <ScrollCheckpoint stepId="tt-scroll-lab" />
    </section>
  );
}
