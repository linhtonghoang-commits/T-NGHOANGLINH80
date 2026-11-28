import { useState } from 'react';
import {
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Circle,
  Compass,
  Download,
  Feather,
  FileSpreadsheet,
  Languages,
  PenTool,
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { DILIGENCE_CHECKPOINTS, DiligenceSectionId, useScore } from '../contexts/ScoreContext';
import {
  exportAllStudentsCsv,
  exportCurrentStudentScoreCsv,
} from '../utils/exportScores';

export type TargetTab = 'tri-thuc' | 'van-ban' | 'tieng-viet' | 'tap-lam-tho' | 'on-tap';

interface ScoreBoardCardProps {
  onNavigateTab: (tab: TargetTab) => void;
  onOpenTeacher?: () => void;
}

function formatPoint(n: number): string {
  return Number.isInteger(n) ? String(n) : n.toFixed(1).replace('.', ',');
}

export default function ScoreBoardCard({ onNavigateTab, onOpenTeacher }: ScoreBoardCardProps) {
  const { studentSession } = useAuth();
  const { state, breakdown, studentRecords } = useScore();
  const [showDetails, setShowDetails] = useState(false);

  const diligenceSections: Array<{
    tab: DiligenceSectionId;
    title: string;
    earned: number;
    max: number;
    doneCount: number;
    totalCount: number;
    detail: string;
    icon: typeof BookOpen;
  }> = [
    {
      tab: 'tri-thuc',
      title: 'Tri thức & Lục bát',
      earned: breakdown.triThucDiligencePoints,
      max: 12,
      doneCount: breakdown.triThucCompleted,
      totalCount: 6,
      detail: `${breakdown.triThucCompleted}/6 mốc lướt xem & thực hành`,
      icon: Compass,
    },
    {
      tab: 'van-ban',
      title: 'Văn bản đọc hiểu',
      earned: breakdown.readingDiligencePoints,
      max: 16,
      doneCount: breakdown.readingCompleted,
      totalCount: 8,
      detail: `${breakdown.readingCompleted}/8 mốc đọc 3 văn bản`,
      icon: BookOpen,
    },
    {
      tab: 'tieng-viet',
      title: 'Thực hành Tiếng Việt',
      earned: breakdown.practiceDiligencePoints,
      max: 12,
      doneCount: breakdown.practiceCompleted,
      totalCount: 6,
      detail: `${breakdown.practiceCompleted}/6 mốc luyện tập 2 phần`,
      icon: Languages,
    },
    {
      tab: 'tap-lam-tho',
      title: 'Tập làm thơ Lục bát',
      earned: breakdown.poemDiligencePoints,
      max: 10,
      doneCount: breakdown.poemCompleted,
      totalCount: 5,
      detail: `${breakdown.poemCompleted}/5 mốc gieo vần & sáng tác`,
      icon: Feather,
    },
  ];

  const diligencePct = Math.round((breakdown.diligencePoints / 50) * 100);
  const quizPct = Math.round((breakdown.quizPoints / 50) * 100);

  return (
    <section
      aria-labelledby="scoreboard-heading"
      className="bg-white border border-slate-200 rounded-xl p-6 md:p-8 space-y-6"
    >
      {/* Top Header: Student Name + Total 100 Score + 10-Scale Rank */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between border-b border-slate-100 pb-5">
        <div className="space-y-1">
          <p className="text-xs font-medium text-teal-700">
            Hệ thống tính điểm 50/50 · {studentSession?.fullName} ({studentSession?.className})
          </p>
          <h2 id="scoreboard-heading" className="text-xl md:text-2xl font-semibold text-slate-900">
            Bảng điểm tích luỹ Bài 4
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-6">
          <div className="text-left md:text-right">
            <p className="text-xs text-slate-500">Tổng điểm tích luỹ</p>
            <p className="text-2xl font-semibold font-mono tabular-nums text-slate-900">
              {formatPoint(breakdown.totalScore)}{' '}
              <span className="text-sm font-normal text-slate-500">/ 100 điểm</span>
            </p>
          </div>

          <div className="h-9 w-px bg-slate-200 hidden sm:block" aria-hidden="true" />

          <div className="text-left md:text-right">
            <p className="text-xs text-slate-500">Quy đổi thang 10 · Xếp loại</p>
            <p className="inline-flex items-center gap-1.5 text-base font-semibold font-mono tabular-nums text-teal-800">
              <Award className="w-4 h-4 text-teal-700 shrink-0" />
              <span>{breakdown.scale10} điểm</span>
              <span aria-hidden="true">·</span>
              <span className="font-sans">{breakdown.rankLabel}</span>
            </p>
          </div>
        </div>
      </div>

      {/* Primary 50 + 50 Two-Pillar Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Pillar 1: Diligence (50đ) */}
        <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-5 space-y-3">
          <div className="flex items-start justify-between gap-3">
            <div className="space-y-0.5">
              <p className="text-xs font-semibold text-teal-800">
                1. Điểm Chuyên cần học tập
              </p>
              <p className="text-xs text-slate-600">
                Lướt xem & nhấp tương tác đầy đủ ở 4 phần học (25 mốc × 2đ)
              </p>
            </div>
            <p className="text-lg font-semibold font-mono tabular-nums text-slate-900 shrink-0">
              {formatPoint(breakdown.diligencePoints)}
              <span className="text-xs font-normal text-slate-500">/50đ</span>
            </p>
          </div>

          <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-teal-700 transition-all duration-200"
              style={{ width: `${diligencePct}%` }}
            />
          </div>

          <div className="flex items-center justify-between gap-3 text-xs">
            <span className="font-mono tabular-nums text-slate-700">
              Hoàn thành: {breakdown.diligenceCompletedCount}/{breakdown.diligenceTotalCount} mốc
            </span>
            <button
              type="button"
              onClick={() => setShowDetails((v) => !v)}
              className="inline-flex items-center gap-1 font-medium text-teal-700 hover:text-teal-900 transition-colors"
            >
              {showDetails ? (
                <>
                  Thu gọn danh sách mốc
                  <ChevronUp className="w-3.5 h-3.5" />
                </>
              ) : (
                <>
                  Xem 25 mốc chuyên cần
                  <ChevronDown className="w-3.5 h-3.5" />
                </>
              )}
            </button>
          </div>
        </div>

        {/* Pillar 2: Mastery Quiz (50đ) */}
        <button
          type="button"
          onClick={() => onNavigateTab('on-tap')}
          className="text-left rounded-xl border border-teal-200 bg-teal-50/60 hover:bg-teal-50 hover:border-teal-400 transition-colors p-5 space-y-3 group"
        >
          <div className="flex items-start justify-between gap-3">
            <div className="space-y-0.5">
              <p className="text-xs font-semibold text-teal-900 inline-flex items-center gap-1.5">
                <PenTool className="w-3.5 h-3.5 text-teal-700 shrink-0" />
                2. Điểm Ôn tập tổng hợp (52 câu)
              </p>
              <p className="text-xs text-slate-700">
                Tính điểm chính xác theo thang 50 với 6 dạng câu hỏi
              </p>
            </div>
            <p className="text-lg font-semibold font-mono tabular-nums text-slate-900 shrink-0">
              {formatPoint(breakdown.quizPoints)}
              <span className="text-xs font-normal text-slate-600">/50đ</span>
            </p>
          </div>

          <div className="w-full h-2 bg-teal-100 rounded-full overflow-hidden">
            <div
              className="h-full bg-teal-700 transition-all duration-200"
              style={{ width: `${quizPct}%` }}
            />
          </div>

          <div className="flex items-center justify-between gap-3 text-xs">
            <span className="font-mono tabular-nums text-slate-700">
              Đúng {breakdown.quizCorrectCount}/{breakdown.quizTotalCount} câu (đã làm{' '}
              {breakdown.quizAnsweredCount})
            </span>
            <span className="inline-flex items-center gap-1 font-semibold text-teal-800 group-hover:translate-x-0.5 transition-transform">
              Vào ôn tập
              <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </div>
        </button>
      </div>

      {/* 4-Column Breakdown of the 50-Point Diligence Sections */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
        {diligenceSections.map((sec) => {
          const Icon = sec.icon;
          const pct = Math.round((sec.earned / sec.max) * 100);
          return (
            <button
              key={sec.tab}
              type="button"
              onClick={() => onNavigateTab(sec.tab)}
              className="text-left rounded-xl border border-slate-200 bg-white hover:bg-slate-50 hover:border-teal-400 transition-colors p-4 space-y-2.5 group"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-800 group-hover:text-teal-800">
                  <Icon className="w-3.5 h-3.5 text-teal-700 shrink-0" />
                  {sec.title}
                </span>
                <span className="text-xs font-mono tabular-nums font-semibold text-slate-900">
                  {sec.earned}/{sec.max}đ
                </span>
              </div>

              <div className="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden">
                <div
                  className="h-full bg-teal-700 transition-all duration-200"
                  style={{ width: `${pct}%` }}
                />
              </div>

              <p className="text-xs text-slate-600">{sec.detail}</p>
            </button>
          );
        })}
      </div>

      {/* Optional Expandable 25-Checkpoint Tracker */}
      {showDetails && (
        <div className="border-t border-slate-100 pt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {diligenceSections.map((sec) => {
            const list = DILIGENCE_CHECKPOINTS.filter((c) => c.section === sec.tab);
            return (
              <div key={sec.tab} className="space-y-2">
                <p className="text-xs font-semibold text-slate-900">
                  {sec.title} ({sec.doneCount}/{sec.totalCount})
                </p>
                <ul className="space-y-1.5">
                  {list.map((cp) => {
                    const done = !!state.visitedSteps[cp.id];
                    return (
                      <li
                        key={cp.id}
                        className={`flex items-start gap-2 text-xs leading-snug ${
                          done ? 'text-emerald-800' : 'text-slate-500'
                        }`}
                      >
                        {done ? (
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700 shrink-0 mt-0.5" />
                        ) : (
                          <Circle className="w-3.5 h-3.5 text-slate-300 shrink-0 mt-0.5" />
                        )}
                        <span>
                          {cp.label}{' '}
                          <span className="font-mono tabular-nums opacity-80">
                            ({done ? '+2đ' : '2đ'})
                          </span>
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </div>
            );
          })}
        </div>
      )}

      {/* Download Student Score Data Bar */}
      <div className="border-t border-slate-100 pt-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <p className="text-xs text-slate-500">
          Xuất dữ liệu điểm số định dạng Excel (CSV UTF-8) để nộp bài hoặc lưu hồ sơ học tập.
        </p>

        <div className="flex flex-wrap items-center gap-2.5">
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
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-white bg-teal-700 rounded-lg hover:bg-teal-800 transition-colors whitespace-nowrap shrink-0"
            >
              <Download className="w-3.5 h-3.5" />
              Tải phiếu điểm của em
            </button>
          )}

          {studentRecords.length > 0 && (
            <button
              type="button"
              onClick={() => exportAllStudentsCsv(studentRecords)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-slate-800 bg-slate-100 border border-slate-200 rounded-lg hover:bg-slate-200 transition-colors whitespace-nowrap shrink-0"
            >
              <FileSpreadsheet className="w-3.5 h-3.5 text-teal-700" />
              Tải bảng tổng hợp ({studentRecords.length} HS)
            </button>
          )}

          {onOpenTeacher && (
            <button
              type="button"
              onClick={onOpenTeacher}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-teal-900 bg-teal-50 border border-teal-200 rounded-lg hover:bg-teal-100 transition-colors whitespace-nowrap shrink-0"
            >
              <FileSpreadsheet className="w-3.5 h-3.5 text-teal-700" />
              Giáo viên · Xuất điểm
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
