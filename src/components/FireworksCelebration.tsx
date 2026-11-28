import { useEffect, useRef } from 'react';
import { Award, Download, RotateCcw, Sparkles, Trophy, X } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useScore } from '../contexts/ScoreContext';
import { exportCurrentStudentScoreCsv } from '../utils/exportScores';

interface FireworksCelebrationProps {
  open: boolean;
  burstKey: number;
  onReplayBurst: () => void;
  onClose: () => void;
  onResetQuiz: () => void;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  alpha: number;
  decay: number;
  color: string;
  size: number;
}

const BURST_COLORS = [
  '#0f766e', // teal
  '#14b8a6', // bright teal
  '#f59e0b', // amber
  '#eab308', // gold
  '#10b981', // emerald
  '#0ea5e9', // sky
  '#f43f5e', // coral rose
];

function getMotivationalNote(correct: number, total: number): { headline: string; body: string } {
  const ratio = correct / total;
  if (ratio >= 0.9) {
    return {
      headline: 'Xuất sắc vượt bậc!',
      body: 'Em đã chinh phục trọn vẹn 52 câu hỏi ôn tập với độ chính xác ấn tượng. Tình yêu quê hương và kiến thức Ngữ văn 6 của em thật vững vàng!',
    };
  }
  if (ratio >= 0.75) {
    return {
      headline: 'Chúc mừng em đã hoàn thành xuất sắc!',
      body: 'Em đã bền bỉ vượt qua cả 4 chặng với 52 câu hỏi đa dạng. Hãy xem lại một vài câu còn nhầm để đạt điểm tuyệt đối nhé!',
    };
  }
  if (ratio >= 0.5) {
    return {
      headline: 'Hoan hô tinh thần kiên trì của em!',
      body: 'Em đã hoàn thành đủ 52/52 câu ôn tập Bài 4. Em có thể đọc lại phần giải thích ở từng câu để củng cố thêm kiến thức.',
    };
  }
  return {
    headline: 'Tuyệt vời vì em đã về đích 52/52 câu!',
    body: 'Hoàn thành trọn vẹn bộ đề là một nỗ lực đáng khen. Em hãy xem phần giải thích hoặc làm lại từng chặng để nâng cao điểm số nhé!',
  };
}

function formatPoint(n: number): string {
  return Number.isInteger(n) ? String(n) : n.toFixed(1).replace('.', ',');
}

export default function FireworksCelebration({
  open,
  burstKey,
  onReplayBurst,
  onClose,
  onResetQuiz,
}: FireworksCelebrationProps) {
  const { studentSession } = useAuth();
  const { state, breakdown } = useScore();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (!open) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    const particles: Particle[] = [];

    const spawnBurst = (cx: number, cy: number, count: number) => {
      const baseColor = BURST_COLORS[Math.floor(Math.random() * BURST_COLORS.length)];
      const secondaryColor = BURST_COLORS[Math.floor(Math.random() * BURST_COLORS.length)];
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.25;
        const speed = 1.8 + Math.random() * 5.2;
        particles.push({
          x: cx,
          y: cy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 1.0,
          alpha: 1,
          decay: 0.011 + Math.random() * 0.01,
          color: i % 2 === 0 ? baseColor : secondaryColor,
          size: 2 + Math.random() * 2.5,
        });
      }
    };

    const w = () => window.innerWidth;
    const h = () => window.innerHeight;

    // Schedule 7 celebratory firework bursts over ~2.8 seconds
    const timers: number[] = [];
    const burstPlan = [
      { delay: 40, xRatio: 0.22, yRatio: 0.28, count: 44 },
      { delay: 240, xRatio: 0.78, yRatio: 0.25, count: 46 },
      { delay: 520, xRatio: 0.5, yRatio: 0.18, count: 52 },
      { delay: 900, xRatio: 0.18, yRatio: 0.48, count: 38 },
      { delay: 1220, xRatio: 0.82, yRatio: 0.45, count: 38 },
      { delay: 1650, xRatio: 0.36, yRatio: 0.22, count: 42 },
      { delay: 2050, xRatio: 0.65, yRatio: 0.22, count: 42 },
    ];

    for (const b of burstPlan) {
      timers.push(
        window.setTimeout(() => {
          spawnBurst(w() * b.xRatio, h() * b.yRatio, b.count);
        }, b.delay)
      );
    }

    let rafId = 0;
    const startTime = performance.now();

    const tick = (now: number) => {
      ctx.clearRect(0, 0, w(), h());

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.vx *= 0.985;
        p.vy = p.vy * 0.985 + 0.065; // gravity
        p.x += p.vx;
        p.y += p.vy;
        p.alpha -= p.decay;

        if (p.alpha <= 0.02) {
          particles.splice(i, 1);
          continue;
        }

        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      if (particles.length > 0 || now - startTime < 2600) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        ctx.clearRect(0, 0, w(), h());
      }
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      for (const t of timers) window.clearTimeout(t);
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      ctx.clearRect(0, 0, w(), h());
    };
  }, [open, burstKey]);

  if (!open) return null;

  const note = getMotivationalNote(breakdown.quizCorrectCount, breakdown.quizTotalCount);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/55 backdrop-blur-xs p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="celebration-title"
    >
      {/* Fireworks Overlay Canvas */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-10"
      />

      {/* Congratulatory Card */}
      <div className="relative z-20 w-full max-w-lg bg-white border border-slate-200 rounded-2xl shadow-xl p-6 md:p-8 space-y-6">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-teal-50 border border-teal-200 flex items-center justify-center text-teal-700 shrink-0">
              <Trophy className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs font-medium text-teal-700">
                Hoàn thành 52/52 câu ôn tập · {studentSession?.fullName} ({studentSession?.className})
              </p>
              <h2
                id="celebration-title"
                className="text-xl md:text-2xl font-semibold text-slate-900 font-editorial text-balance"
              >
                {note.headline}
              </h2>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng thông báo chúc mừng"
            className="p-1.5 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <p className="text-sm text-slate-600 leading-relaxed">{note.body}</p>

        {/* Score Summary Grid */}
        <div className="grid grid-cols-3 gap-3 bg-slate-50 border border-slate-200 rounded-xl p-4">
          <div className="space-y-0.5">
            <p className="text-xs text-slate-500">Số câu đúng</p>
            <p className="text-lg font-semibold font-mono tabular-nums text-slate-900">
              {breakdown.quizCorrectCount}/{breakdown.quizTotalCount}
            </p>
          </div>
          <div className="space-y-0.5 border-l border-slate-200 pl-3">
            <p className="text-xs text-slate-500">Điểm Ôn tập</p>
            <p className="text-lg font-semibold font-mono tabular-nums text-teal-800">
              {formatPoint(breakdown.quizPoints)}/50đ
            </p>
          </div>
          <div className="space-y-0.5 border-l border-slate-200 pl-3">
            <p className="text-xs text-slate-500">Tổng điểm Bài 4</p>
            <p className="text-lg font-semibold font-mono tabular-nums text-slate-900">
              {formatPoint(breakdown.totalScore)}/100đ
            </p>
          </div>
        </div>

        <div className="flex items-center justify-between gap-3 rounded-xl bg-teal-50/70 border border-teal-200 px-4 py-3 text-xs text-teal-900">
          <span className="inline-flex items-center gap-1.5 font-medium">
            <Award className="w-4 h-4 text-teal-700 shrink-0" />
            Quy đổi thang 10: <span className="font-mono tabular-nums font-semibold">{breakdown.scale10} điểm</span>
          </span>
          <span className="font-semibold">Xếp loại: {breakdown.rankLabel}</span>
        </div>

        <div className="flex flex-wrap items-center justify-end gap-2 pt-1">
          <button
            type="button"
            onClick={onResetQuiz}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-700 bg-slate-100 rounded-lg hover:bg-slate-200 transition-colors whitespace-nowrap shrink-0"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Làm lại
          </button>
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
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-800 bg-slate-100 border border-slate-200 rounded-lg hover:bg-slate-200 transition-colors whitespace-nowrap shrink-0"
            >
              <Download className="w-3.5 h-3.5 text-teal-700" />
              Tải phiếu điểm
            </button>
          )}
          <button
            type="button"
            onClick={onReplayBurst}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-teal-800 bg-teal-50 border border-teal-200 rounded-lg hover:bg-teal-100 transition-colors whitespace-nowrap shrink-0"
          >
            <Sparkles className="w-3.5 h-3.5" />
            Bắn pháo hoa lại
          </button>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-xs font-medium text-white bg-teal-700 rounded-lg hover:bg-teal-800 transition-colors whitespace-nowrap shrink-0"
          >
            Xem lại đáp án
          </button>
        </div>
      </div>
    </div>
  );
}
