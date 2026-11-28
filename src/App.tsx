import { useEffect, useState } from 'react';
import { Check, Image as ImageIcon, User as UserIcon } from 'lucide-react';
import { LESSON_INTRO } from './data/bai4Data';
import { useAuth } from './contexts/AuthContext';
import { useScore } from './contexts/ScoreContext';
import LucBatLab from './components/LucBatLab';
import ReadingModule from './components/ReadingModule';
import VietnamesePractice from './components/VietnamesePractice';
import PoemWorkshop from './components/PoemWorkshop';
import MasteryQuiz from './components/MasteryQuiz';
import LoginModal from './components/LoginModal';
import StudentLoginScreen from './components/StudentLoginScreen';
import ScoreBoardCard from './components/ScoreBoardCard';
import TeacherExportModal from './components/TeacherExportModal';

type SectionId = 'tri-thuc' | 'van-ban' | 'tieng-viet' | 'tap-lam-tho' | 'on-tap';

const NAV_ITEMS: Array<{ id: SectionId; label: string }> = [
  { id: 'tri-thuc', label: 'Tri thức' },
  { id: 'van-ban', label: 'Văn bản' },
  { id: 'tieng-viet', label: 'Tiếng Việt' },
  { id: 'tap-lam-tho', label: 'Tập làm thơ' },
  { id: 'on-tap', label: 'Ôn tập' },
];

export default function App() {
  const { user, studentSession } = useAuth();
  const { state, breakdown, toggleGoal, markDiligenceStep } = useScore();
  const [activeSection, setActiveSection] = useState<SectionId>('tri-thuc');
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [loginOpen, setLoginOpen] = useState(false);
  const [teacherOpen, setTeacherOpen] = useState(false);

  useEffect(() => {
    if (studentSession && activeSection === 'tri-thuc') {
      markDiligenceStep('tt-visit');
    }
  }, [studentSession, activeSection, markDiligenceStep]);

  // Gate entry on the login screen with Họ và tên + Lớp
  if (!studentSession) {
    return <StudentLoginScreen />;
  }

  const completedGoalsCount = LESSON_INTRO.objectives.filter(
    (o) => state.checkedGoals[o.id]
  ).length;

  const handleNavigate = (id: SectionId) => {
    setActiveSection(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleScoreboardNavigate = (tab: SectionId) => {
    if (tab === 'tri-thuc' && activeSection === 'tri-thuc') {
      const lab = document.getElementById('luc-bat-lab-heading');
      if (lab) {
        lab.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
    }
    handleNavigate(tab);
  };

  const scoreLabel = Number.isInteger(breakdown.totalScore)
    ? `${breakdown.totalScore}/100đ`
    : `${breakdown.totalScore.toFixed(1).replace('.', ',')}/100đ`;

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      {/* Top Bar Contract: strictly 3 zones separated by gap-8 */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-sm border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
          <button
            type="button"
            onClick={() => handleNavigate('tri-thuc')}
            className="text-lg font-semibold font-editorial tracking-tight text-slate-900 whitespace-nowrap shrink-0 text-left"
          >
            Quê hương yêu dấu
          </button>

          <nav
            aria-label="Điều hướng chính"
            className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavigate(item.id)}
                  className={`py-1 transition-colors whitespace-nowrap shrink-0 border-b-2 ${
                    isActive
                      ? 'text-teal-800 border-teal-700'
                      : 'border-transparent hover:text-slate-900 hover:border-slate-300'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Student Account & Live Score Button */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={() => setLoginOpen(true)}
              className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 max-w-[270px] bg-slate-100 text-slate-900 border border-slate-200 hover:bg-slate-200"
            >
              <UserIcon className="w-3.5 h-3.5 text-teal-700 shrink-0" />
              <span className="truncate">
                {studentSession.fullName} · {studentSession.className}
              </span>
              <span className="font-mono tabular-nums font-semibold text-teal-800 shrink-0">
                {scoreLabel}
              </span>
            </button>
          </div>
        </div>

        {/* Mobile Secondary Scrollable Nav */}
        <nav
          aria-label="Điều hướng di động"
          className="flex md:hidden items-center gap-4 px-4 py-2 border-t border-slate-100 overflow-x-auto text-xs font-medium text-slate-600"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavigate(item.id)}
                className={`py-1 whitespace-nowrap shrink-0 border-b-2 ${
                  isActive ? 'text-teal-800 border-teal-700' : 'border-transparent'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>
      </header>

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-8 md:py-12 space-y-12">
        {activeSection === 'tri-thuc' && (
          <>
            {/* Hero Section: 2-column balanced split with items-stretch */}
            <section aria-labelledby="hero-heading" className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
              <div className="lg:col-span-7 flex flex-col justify-between bg-white border border-slate-200 rounded-xl p-6 md:p-8 space-y-6">
                <div className="space-y-4">
                  <p className="text-xs font-medium text-slate-500">
                    {LESSON_INTRO.unitNumber} · {LESSON_INTRO.series}
                  </p>
                  <h1
                    id="hero-heading"
                    className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-slate-900 leading-tight text-balance"
                  >
                    {LESSON_INTRO.title}
                  </h1>

                  <blockquote className="bg-slate-50 border border-slate-200 rounded-lg px-5 py-4 space-y-1">
                    {LESSON_INTRO.epigraph.lines.map((line, i) => (
                      <p key={i} className="font-editorial italic text-base md:text-lg text-slate-800">
                        {line}
                      </p>
                    ))}
                    <footer className="text-xs text-slate-500 pt-1">
                      — {LESSON_INTRO.epigraph.author}
                    </footer>
                  </blockquote>

                  <div className="space-y-2.5 text-sm md:text-base text-slate-600 leading-relaxed">
                    {LESSON_INTRO.introduction.map((para, i) => (
                      <p key={i}>{para}</p>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => handleNavigate('van-ban')}
                    className="px-4 py-2.5 text-xs font-medium text-white bg-teal-700 rounded-lg hover:bg-teal-800 transition-colors whitespace-nowrap shrink-0"
                  >
                    Đọc 3 văn bản bài học
                  </button>
                  <button
                    type="button"
                    onClick={() => handleNavigate('tap-lam-tho')}
                    className="px-4 py-2.5 text-xs font-medium text-slate-800 bg-slate-100 rounded-lg hover:bg-slate-200 transition-colors whitespace-nowrap shrink-0"
                  >
                    Tập làm thơ lục bát
                  </button>
                </div>
              </div>

              <div className="lg:col-span-5 flex flex-col gap-6">
                <div className="flex-1 min-h-[260px] overflow-hidden rounded-xl border border-slate-200 bg-slate-100">
                  {!heroImgFailed ? (
                    <img
                      src="/src/assets/images/hero_vietnam_countryside_1795804983623.jpg"
                      alt="Phong cảnh quê hương Việt Nam với đồng lúa, dòng sông và lũy tre xanh"
                      referrerPolicy="no-referrer"
                      onError={() => setHeroImgFailed(true)}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-slate-100 to-teal-50 text-slate-600">
                      <ImageIcon className="w-8 h-8 mb-2 text-teal-700" />
                      <p className="text-sm font-medium text-slate-800">
                        Minh hoạ Quê hương yêu dấu
                      </p>
                    </div>
                  )}
                </div>

                {/* Yêu cầu cần đạt interactive checklist */}
                <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-3">
                  <div className="flex items-center justify-between">
                    <h2 className="text-sm font-semibold font-sans text-slate-900">
                      Yêu cầu cần đạt
                    </h2>
                    <span className="text-xs font-mono tabular-nums text-teal-700 font-medium">
                      {completedGoalsCount}/{LESSON_INTRO.objectives.length}
                      {user ? ' · Đã đồng bộ' : ''}
                    </span>
                  </div>
                  <ul className="space-y-2">
                    {LESSON_INTRO.objectives.map((obj) => {
                      const done = !!state.checkedGoals[obj.id];
                      return (
                        <li key={obj.id}>
                          <button
                            type="button"
                            onClick={() => toggleGoal(obj.id)}
                            className="w-full text-left flex items-start gap-2.5 text-xs text-slate-700 hover:text-slate-900 transition-colors"
                          >
                            <span
                              className={`mt-0.5 w-4 h-4 rounded border flex items-center justify-center shrink-0 transition-colors ${
                                done
                                  ? 'bg-teal-700 border-teal-700 text-white'
                                  : 'bg-white border-slate-300'
                              }`}
                            >
                              {done && <Check className="w-3 h-3" />}
                            </span>
                            <span className={done ? 'line-through text-slate-400' : 'leading-relaxed'}>
                              {obj.text}
                            </span>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </div>
            </section>

            {/* Full-width 50+50 Student Scoreboard Strip */}
            <ScoreBoardCard
              onNavigateTab={(tab) => handleScoreboardNavigate(tab)}
              onOpenTeacher={() => setTeacherOpen(true)}
            />

            {/* Interactive Lục bát Prosody Sandbox */}
            <LucBatLab />
          </>
        )}

        {activeSection === 'van-ban' && <ReadingModule />}
        {activeSection === 'tieng-viet' && <VietnamesePractice />}
        {activeSection === 'tap-lam-tho' && <PoemWorkshop onOpenLogin={() => setLoginOpen(true)} />}
        {activeSection === 'on-tap' && <MasteryQuiz />}
      </main>

      <footer className="border-t border-slate-200 bg-white mt-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <span>
            Ngữ văn 6 · Tập 1 · Bài 4: Quê hương yêu dấu · {studentSession.fullName} ({studentSession.className}) · {scoreLabel}
          </span>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => handleNavigate('on-tap')}
              className="hover:text-slate-900 transition-colors"
            >
              Ôn tập tổng hợp
            </button>
            <button
              type="button"
              onClick={() => setLoginOpen(true)}
              className="hover:text-slate-900 transition-colors"
            >
              Hồ sơ & Điểm số
            </button>
            <button
              type="button"
              onClick={() => setTeacherOpen(true)}
              className="hover:text-slate-900 transition-colors"
            >
              Giáo viên · Xuất điểm
            </button>
          </div>
        </div>
      </footer>

      <LoginModal
        open={loginOpen}
        onClose={() => setLoginOpen(false)}
        onOpenTeacher={() => {
          setLoginOpen(false);
          setTeacherOpen(true);
        }}
      />
      <TeacherExportModal open={teacherOpen} onClose={() => setTeacherOpen(false)} />
    </div>
  );
}
