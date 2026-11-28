import { useEffect, useState } from 'react';
import { BookOpen, CheckCircle2, ChevronDown, ChevronUp, Feather, HelpCircle, Image as ImageIcon, MessageSquare } from 'lucide-react';
import {
  CA_DAO_POEMS,
  ReadingQuestion,
  VAN_BAN_1_META,
  VAN_BAN_2_DATA,
  VAN_BAN_3_DATA,
} from '../data/bai4Data';
import { useScore } from '../contexts/ScoreContext';
import ScrollCheckpoint from './ScrollCheckpoint';

type TextTab = 'vb1' | 'vb2' | 'vb3';

function ArtworkFrame({
  src,
  alt,
  caption,
}: {
  src: string;
  alt: string;
  caption?: string;
}) {
  const [failed, setFailed] = useState(false);

  return (
    <figure className="space-y-2">
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-slate-100 aspect-[4/3]">
        {!failed ? (
          <img
            src={src}
            alt={alt}
            referrerPolicy="no-referrer"
            onError={() => setFailed(true)}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-slate-100 to-teal-50 text-slate-600">
            <ImageIcon className="w-8 h-8 mb-2 text-teal-700" />
            <p className="text-sm font-medium text-slate-800">{alt}</p>
          </div>
        )}
      </div>
      {caption && (
        <figcaption className="text-xs text-slate-500 italic leading-relaxed">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}

function QuestionAccordion({
  questions,
  answers,
  onAnswerChange,
}: {
  questions: ReadingQuestion[];
  answers: Record<string, string>;
  onAnswerChange: (id: string, val: string) => void;
}) {
  const [revealed, setRevealed] = useState<Record<string, boolean>>({});

  return (
    <div className="space-y-4">
      {questions.map((q) => {
        const isOpen = !!revealed[q.id];
        return (
          <div
            key={q.id}
            className="bg-white border border-slate-200 rounded-xl p-5 space-y-3"
          >
            <p className="text-sm font-medium text-slate-900 leading-relaxed">{q.question}</p>
            <textarea
              rows={2}
              value={answers[q.id] ?? ''}
              onChange={(e) => onAnswerChange(q.id, e.target.value)}
              placeholder="Ghi câu trả lời của em tại đây trước khi xem gợi ý..."
              className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 focus:bg-white focus:border-teal-700 focus:outline-none"
            />
            <div className="flex items-center justify-between gap-4">
              <button
                type="button"
                onClick={() => setRevealed((prev) => ({ ...prev, [q.id]: !prev[q.id] }))}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-teal-700 hover:text-teal-900 transition-colors"
              >
                {isOpen ? (
                  <>
                    <ChevronUp className="w-4 h-4" />
                    Ẩn gợi ý trả lời
                  </>
                ) : (
                  <>
                    <ChevronDown className="w-4 h-4" />
                    Xem gợi ý trả lời chuẩn
                  </>
                )}
              </button>
              {(answers[q.id] ?? '').trim().length > 0 && (
                <span className="inline-flex items-center gap-1 text-xs text-emerald-700 font-medium">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  Đã ghi chú
                </span>
              )}
            </div>
            {isOpen && (
              <div className="bg-teal-50/60 border border-teal-200 rounded-lg p-4 text-sm text-slate-800 whitespace-pre-line leading-relaxed">
                {q.modelAnswer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

function WritingConnectionBox({
  prompt,
  value,
  onChange,
}: {
  prompt: string;
  value: string;
  onChange: (val: string) => void;
}) {
  const sentenceCount = value
    .split(/[.!?…]+/)
    .map((s) => s.trim())
    .filter((s) => s.length > 0).length;

  const inRange = sentenceCount >= 5 && sentenceCount <= 7;

  return (
    <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
        <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
          <Feather className="w-4 h-4 text-teal-700 shrink-0" />
          <span>Viết kết nối với đọc</span>
        </div>
        <span
          className={`text-xs font-mono tabular-nums font-medium ${
            inRange ? 'text-emerald-700' : 'text-slate-600'
          }`}
        >
          Số câu hiện tại: {sentenceCount} / 5–7 câu {inRange ? '· Đạt độ dài gợi ý' : '· Khuyến khích viết 5–7 câu'}
        </span>
      </div>
      <p className="text-sm text-slate-700 leading-relaxed">{prompt}</p>
      <textarea
        rows={4}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Viết đoạn văn 5–7 câu của em tại đây..."
        className="w-full rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-800 placeholder:text-slate-400 focus:bg-white focus:border-teal-700 focus:outline-none leading-relaxed"
      />
    </div>
  );
}

export default function ReadingModule() {
  const { state, breakdown, markDiligenceStep, setReadingAnswer, setWritingParagraph } = useScore();
  const [activeTab, setActiveTab] = useState<TextTab>('vb1');
  const [activeCaDaoIdx, setActiveCaDaoIdx] = useState<number>(0);
  const [selectedFootnote, setSelectedFootnote] = useState<string | null>(null);
  const [activeFolkHintIdx, setActiveFolkHintIdx] = useState<number>(0);
  const [activeBambooSec, setActiveBambooSec] = useState<string>(VAN_BAN_3_DATA.sections[0].id);

  useEffect(() => {
    if (activeTab === 'vb1') markDiligenceStep('vb1-open');
    if (activeTab === 'vb2') markDiligenceStep('vb2-open');
    if (activeTab === 'vb3') markDiligenceStep('vb3-open');
  }, [activeTab, markDiligenceStep]);

  const answers = state.readingAnswers;
  const handleAnswerChange = setReadingAnswer;

  const currentCaDao = CA_DAO_POEMS[activeCaDaoIdx];

  return (
    <section aria-labelledby="reading-module-heading" className="space-y-8">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between border-b border-slate-200 pb-5">
        <div>
          <p className="text-xs font-medium text-teal-700 tracking-wide">
            Đọc văn bản · Trang 90–99 · Điểm chuyên cần Đọc hiểu:{' '}
            <span className="font-mono tabular-nums font-semibold">
              {breakdown.readingDiligencePoints}/16đ ({breakdown.readingCompleted}/8 mốc)
            </span>
          </p>
          <h2 id="reading-module-heading" className="mt-1 text-2xl md:text-3xl font-semibold text-slate-900">
            Văn bản đọc & Đọc hiểu chi tiết
          </h2>
        </div>

        {/* Segmented Text Switcher */}
        <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg self-start">
          <button
            type="button"
            onClick={() => {
              setActiveTab('vb1');
              setSelectedFootnote(null);
            }}
            className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
              activeTab === 'vb1' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            1. Chùm ca dao
          </button>
          <button
            type="button"
            onClick={() => {
              setActiveTab('vb2');
              setSelectedFootnote(null);
            }}
            className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
              activeTab === 'vb2' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            2. Chuyện cổ nước mình
          </button>
          <button
            type="button"
            onClick={() => {
              setActiveTab('vb3');
              setSelectedFootnote(null);
            }}
            className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
              activeTab === 'vb3' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            3. Cây tre Việt Nam
          </button>
        </div>
      </div>

      {/* VĂN BẢN 1 */}
      {activeTab === 'vb1' && (
        <div className="space-y-10">
          {/* Trước khi đọc */}
          <div className="bg-slate-100/70 border border-slate-200 rounded-xl p-5 space-y-2">
            <div className="flex items-center gap-2 text-xs font-semibold text-slate-800">
              <MessageSquare className="w-3.5 h-3.5 text-teal-700" />
              <span>Trước khi đọc</span>
            </div>
            <ul className="space-y-1.5 text-sm text-slate-700">
              {VAN_BAN_1_META.preReading.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          </div>

          {/* Ca dao switcher & content */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6 md:p-8 space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
                <div>
                  <h3 className="text-xl font-semibold text-slate-900 font-editorial">
                    {VAN_BAN_1_META.title}
                  </h3>
                  <p className="text-xs text-slate-500 mt-1">
                    {currentCaDao.number} · {currentCaDao.region} ·{' '}
                    {currentCaDao.isBienThe ? 'Lục bát biến thể' : 'Lục bát chính thể'}
                  </p>
                </div>

                <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
                  {CA_DAO_POEMS.map((p, idx) => (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => {
                        setActiveCaDaoIdx(idx);
                        setSelectedFootnote(null);
                        markDiligenceStep('vb1-explore');
                      }}
                      className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                        activeCaDaoIdx === idx
                          ? 'bg-white text-slate-900 shadow-sm'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      {p.number}
                    </button>
                  ))}
                </div>
              </div>

              <div className="py-4 px-2 space-y-2.5 text-center">
                {currentCaDao.lines.map((line, i) => (
                  <p
                    key={i}
                    className={`text-lg md:text-xl font-editorial text-slate-900 leading-relaxed ${
                      i % 2 === 0 ? 'tracking-normal' : 'tracking-normal'
                    }`}
                  >
                    {line}
                  </p>
                ))}
              </div>

              <p className="text-xs text-slate-500 text-right italic leading-relaxed">
                ({currentCaDao.source})
              </p>

              {/* Interactive Footnotes */}
              <div className="border-t border-slate-100 pt-5 space-y-3">
                <p className="text-xs font-semibold text-slate-700">
                  Chú giải từ ngữ ({currentCaDao.number} — bấm vào thuật ngữ để xem giải thích):
                </p>
                <div className="flex flex-wrap gap-2">
                  {currentCaDao.footnotes.map((fn) => (
                    <button
                      key={fn.id}
                      type="button"
                      onClick={() => {
                        setSelectedFootnote((prev) => (prev === fn.id ? null : fn.id));
                        markDiligenceStep('vb1-explore');
                      }}
                      className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors ${
                        selectedFootnote === fn.id
                          ? 'bg-teal-700 text-white border-teal-700'
                          : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-teal-500'
                      }`}
                    >
                      {fn.term}
                    </button>
                  ))}
                </div>
                {selectedFootnote && (
                  <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 text-sm text-slate-800 leading-relaxed">
                    <span className="font-semibold text-teal-800">
                      {currentCaDao.footnotes.find((f) => f.id === selectedFootnote)?.term}:{' '}
                    </span>
                    {currentCaDao.footnotes.find((f) => f.id === selectedFootnote)?.explanation}
                  </div>
                )}
              </div>
            </div>

            <div className="lg:col-span-5 space-y-6">
              {currentCaDao.imageUrl ? (
                <ArtworkFrame
                  src={currentCaDao.imageUrl}
                  alt={currentCaDao.title}
                  caption={currentCaDao.imageCaption}
                />
              ) : (
                <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-3">
                  <p className="text-xs font-semibold text-teal-700">Không gian địa danh</p>
                  <h4 className="text-lg font-semibold text-slate-900 font-editorial">
                    Xứ Lạng – Núi thành Lạng & Sông Tam Cờ
                  </h4>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    Bài ca dao 2 đưa người đọc lên vùng Đông Bắc Tổ quốc với núi non trập trùng, ba quãng đồng mở rộng và lời mời gọi tự hào “Ai ơi, đứng lại mà trông”.
                  </p>
                </div>
              )}

              <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-2">
                <p className="text-xs font-semibold text-slate-800">Điểm nhấn nghệ thuật</p>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {activeCaDaoIdx === 0 &&
                    'Âm thanh tiếng chuông Trấn Võ, tiếng gà canh năm và nhịp chày Yên Thái hoà quyện trong màn sương sớm bên mặt gương Tây Hồ tĩnh lặng.'}
                  {activeCaDaoIdx === 1 &&
                    'Câu hỏi tu từ “bao xa?” mở ra không gian ước lệ “một trái núi với ba quãng đồng”, kết hợp lời nhắn “Ai ơi” tha thiết, tự hào.'}
                  {activeCaDaoIdx === 2 &&
                    'Thể lục bát biến thể (7–7–6–8) cùng hàng loạt địa danh dọc sông Hương gợi hành trình bồng bềnh của con đò dưới ánh trăng chênh.'}
                </p>
              </div>
            </div>
          </div>

          {/* Sau khi đọc & Viết kết nối */}
          <div className="space-y-6">
            <h3 className="text-xl font-semibold text-slate-900">
              Sau khi đọc · Trả lời câu hỏi (trang 92)
            </h3>
            <QuestionAccordion
              questions={VAN_BAN_1_META.questions}
              answers={answers}
              onAnswerChange={handleAnswerChange}
            />
            <WritingConnectionBox
              prompt={VAN_BAN_1_META.writingPrompt}
              value={state.writingVb1}
              onChange={(val) => setWritingParagraph('vb1', val)}
            />
          </div>

          <ScrollCheckpoint stepId="vb1-readthrough" />
        </div>
      )}

      {/* VĂN BẢN 2 */}
      {activeTab === 'vb2' && (
        <div className="space-y-10">
          <div className="bg-slate-100/70 border border-slate-200 rounded-xl p-5 space-y-2">
            <div className="flex items-center gap-2 text-xs font-semibold text-slate-800">
              <MessageSquare className="w-3.5 h-3.5 text-teal-700" />
              <span>Trước khi đọc</span>
            </div>
            <ul className="space-y-1.5 text-sm text-slate-700">
              {VAN_BAN_2_DATA.preReading.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Poem text */}
            <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6 md:p-8 space-y-6">
              <div className="border-b border-slate-100 pb-4">
                <h3 className="text-2xl font-semibold text-slate-900 font-editorial">
                  {VAN_BAN_2_DATA.title}
                </h3>
                <p className="text-xs text-slate-500 mt-1">
                  {VAN_BAN_2_DATA.author} · Thể thơ lục bát
                </p>
              </div>

              <div className="space-y-1.5">
                {VAN_BAN_2_DATA.lines.map((line, idx) => {
                  const hintIdx = VAN_BAN_2_DATA.folkTaleHints.findIndex(
                    (h) => idx >= h.lineRange[0] && idx <= h.lineRange[1]
                  );
                  const isHighlighted = hintIdx !== -1 && hintIdx === activeFolkHintIdx;
                  return (
                    <p
                      key={idx}
                      onClick={() => {
                        if (hintIdx !== -1) {
                          setActiveFolkHintIdx(hintIdx);
                          markDiligenceStep('vb2-explore');
                        }
                      }}
                      className={`text-base md:text-lg font-editorial leading-relaxed px-3 py-0.5 rounded-md transition-colors ${
                        hintIdx !== -1 ? 'cursor-pointer' : ''
                      } ${
                        isHighlighted
                          ? 'bg-teal-50 text-teal-950 font-medium'
                          : hintIdx !== -1
                            ? 'text-slate-900 hover:bg-slate-50'
                            : 'text-slate-800'
                      } ${idx % 2 === 1 ? 'pb-2' : ''}`}
                    >
                      {line}
                    </p>
                  );
                })}
              </div>

              <p className="text-xs text-slate-500 italic text-right">
                ({VAN_BAN_2_DATA.source})
              </p>
            </div>

            {/* Sidebar: Author, Visualize, Folk Tale Connections & Footnotes */}
            <div className="lg:col-span-5 space-y-6">
              <div className="bg-amber-50/70 border border-amber-200 rounded-xl p-5 space-y-1.5">
                <p className="text-xs font-semibold text-amber-900">Thẻ đọc · Hình dung</p>
                <p className="text-sm text-amber-950 leading-relaxed">
                  {VAN_BAN_2_DATA.visualizeNote}
                </p>
              </div>

              <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
                <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
                  <BookOpen className="w-4 h-4 text-teal-700" />
                  <span>Bóng dáng truyện cổ trong bài thơ</span>
                </div>
                <p className="text-xs text-slate-500">
                  Chọn một truyện cổ bên dưới để làm nổi bật cặp câu thơ tương ứng:
                </p>
                <div className="space-y-2">
                  {VAN_BAN_2_DATA.folkTaleHints.map((hint, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => {
                        setActiveFolkHintIdx(idx);
                        markDiligenceStep('vb2-explore');
                      }}
                      className={`w-full text-left p-3.5 rounded-lg border transition-colors space-y-1 ${
                        activeFolkHintIdx === idx
                          ? 'bg-teal-50 border-teal-300'
                          : 'bg-slate-50 border-slate-200 hover:bg-slate-100'
                      }`}
                    >
                      <p className="text-xs font-semibold text-teal-800">{hint.taleName}</p>
                      <p className="text-xs text-slate-700 leading-relaxed">{hint.meaning}</p>
                    </button>
                  ))}
                </div>
              </div>

              <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-3">
                <p className="text-xs font-semibold text-slate-800">Tác giả & Chú thích</p>
                <p className="text-sm text-slate-700 leading-relaxed">{VAN_BAN_2_DATA.authorBio}</p>
                <div className="border-t border-slate-100 pt-3 space-y-2">
                  {VAN_BAN_2_DATA.footnotes.map((fn) => (
                    <div key={fn.id} className="text-xs text-slate-700 leading-relaxed">
                      <span className="font-semibold text-slate-900">{fn.term}:</span> {fn.explanation}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <h3 className="text-xl font-semibold text-slate-900">
              Sau khi đọc · Trả lời câu hỏi (trang 95)
            </h3>
            <QuestionAccordion
              questions={VAN_BAN_2_DATA.questions}
              answers={answers}
              onAnswerChange={handleAnswerChange}
            />
            <WritingConnectionBox
              prompt={VAN_BAN_2_DATA.writingPrompt}
              value={state.writingVb2}
              onChange={(val) => setWritingParagraph('vb2', val)}
            />
          </div>

          <ScrollCheckpoint stepId="vb2-readthrough" />
        </div>
      )}

      {/* VĂN BẢN 3 */}
      {activeTab === 'vb3' && (
        <div className="space-y-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6 md:p-8 space-y-6">
              <div className="border-b border-slate-100 pb-4">
                <h3 className="text-2xl font-semibold text-slate-900 font-editorial">
                  {VAN_BAN_3_DATA.title}
                </h3>
                <p className="text-xs text-slate-500 mt-1">
                  {VAN_BAN_3_DATA.author} · Văn bản kết nối chủ đề (1955)
                </p>
              </div>

              {/* Section jump pills -> functional tabs */}
              <div className="flex flex-wrap gap-1.5">
                {VAN_BAN_3_DATA.sections.map((sec, idx) => (
                  <button
                    key={sec.id}
                    type="button"
                    onClick={() => setActiveBambooSec(sec.id)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                      activeBambooSec === sec.id
                        ? 'bg-teal-700 text-white'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    Phần {idx + 1}
                  </button>
                ))}
              </div>

              {VAN_BAN_3_DATA.sections
                .filter((s) => s.id === activeBambooSec)
                .map((sec) => (
                  <div key={sec.id} className="space-y-4">
                    <h4 className="text-base font-semibold text-teal-800">{sec.heading}</h4>
                    <div className="space-y-3.5">
                      {sec.paragraphs.map((p, idx) =>
                        p.type === 'verse' ? (
                          <blockquote
                            key={idx}
                            className="bg-slate-50 border border-slate-200 rounded-lg px-5 py-3 text-center font-editorial italic text-slate-800 whitespace-pre-line leading-relaxed"
                          >
                            {p.text}
                          </blockquote>
                        ) : (
                          <p
                            key={idx}
                            className="text-base text-slate-800 whitespace-pre-line leading-relaxed"
                          >
                            {p.text}
                          </p>
                        )
                      )}
                    </div>
                  </div>
                ))}

              <p className="text-xs text-slate-500 italic text-right">
                ({VAN_BAN_3_DATA.source})
              </p>
            </div>

            <div className="lg:col-span-5 space-y-6">
              <ArtworkFrame
                src={VAN_BAN_3_DATA.imageUrl}
                alt={VAN_BAN_3_DATA.title}
                caption={VAN_BAN_3_DATA.imageCaption}
              />

              <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-3">
                <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
                  <HelpCircle className="w-4 h-4 text-teal-700" />
                  <span>Tác giả Thép Mới (1925 – 1991)</span>
                </div>
                <p className="text-sm text-slate-700 leading-relaxed">{VAN_BAN_3_DATA.authorBio}</p>
              </div>

              <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-3">
                <p className="text-xs font-semibold text-slate-800">Chú giải từ ngữ quan trọng</p>
                <div className="space-y-2.5">
                  {VAN_BAN_3_DATA.footnotes.map((fn) => (
                    <div key={fn.id} className="text-xs text-slate-700 leading-relaxed">
                      <span className="font-semibold text-slate-900">{fn.term}:</span> {fn.explanation}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <h3 className="text-xl font-semibold text-slate-900">
              Sau khi đọc · Trả lời câu hỏi (trang 99)
            </h3>
            <QuestionAccordion
              questions={VAN_BAN_3_DATA.questions}
              answers={answers}
              onAnswerChange={handleAnswerChange}
            />
          </div>

          <ScrollCheckpoint stepId="vb3-readthrough" />
        </div>
      )}
    </section>
  );
}
