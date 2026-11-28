import { FormEvent, useEffect, useState } from 'react';
import { Award, Download, FileSpreadsheet, LogIn, LogOut, ShieldCheck, User as UserIcon, X } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useScore } from '../contexts/ScoreContext';
import { exportCurrentStudentScoreCsv } from '../utils/exportScores';

interface LoginModalProps {
  open: boolean;
  onClose: () => void;
  onOpenTeacher?: () => void;
}

export default function LoginModal({ open, onClose, onOpenTeacher }: LoginModalProps) {
  const {
    user,
    studentSession,
    authLoading,
    authError,
    updateStudentInfo,
    signInWithGoogle,
    logout,
    clearAuthError,
  } = useAuth();
  const { state, breakdown } = useScore();

  const [fullName, setFullName] = useState('');
  const [className, setClassName] = useState('');
  const [savedMsg, setSavedMsg] = useState<string | null>(null);

  useEffect(() => {
    if (open) {
      setFullName(studentSession?.fullName ?? user?.displayName ?? '');
      setClassName(studentSession?.className ?? '');
      setSavedMsg(null);
    }
  }, [open, studentSession, user]);

  if (!open) return null;

  const handleUpdateInfo = async (e: FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !className.trim()) return;
    await updateStudentInfo(fullName, className);
    setSavedMsg('Đã cập nhật thông tin học sinh.');
  };

  const handleSignIn = async () => {
    const ok = await signInWithGoogle(fullName, className);
    if (ok) {
      onClose();
    }
  };

  const handleSignOut = async () => {
    await logout();
    onClose();
  };

  const totalDisplay = Number.isInteger(breakdown.totalScore)
    ? String(breakdown.totalScore)
    : breakdown.totalScore.toFixed(1).replace('.', ',');

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-xs p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="login-modal-title"
    >
      <div className="w-full max-w-md bg-white border border-slate-200 rounded-xl shadow-lg p-6 space-y-5">
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-1">
            <p className="text-xs font-medium text-teal-700">Thông tin học sinh</p>
            <h2 id="login-modal-title" className="text-xl font-semibold text-slate-900 font-editorial">
              Hồ sơ & Điểm học tập
            </h2>
          </div>
          <button
            type="button"
            onClick={() => {
              clearAuthError();
              onClose();
            }}
            aria-label="Đóng hộp thoại tài khoản"
            className="p-1.5 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Live Student Score Summary */}
        <div className="rounded-xl bg-teal-50/70 border border-teal-200 p-4 space-y-2">
          <div className="flex items-center justify-between gap-4">
            <div className="space-y-0.5">
              <p className="text-xs font-medium text-teal-800">Điểm tích luỹ Bài 4</p>
              <p className="text-lg font-semibold font-mono tabular-nums text-slate-900">
                {totalDisplay} / 100 điểm
              </p>
            </div>
            <div className="text-right space-y-0.5">
              <p className="text-xs text-slate-600">Quy đổi thang 10</p>
              <p className="inline-flex items-center gap-1 text-sm font-semibold font-mono tabular-nums text-teal-800">
                <Award className="w-4 h-4 shrink-0" />
                {breakdown.scale10} · <span className="font-sans">{breakdown.rankLabel}</span>
              </p>
            </div>
          </div>
          <div className="flex items-center justify-between gap-2 border-t border-teal-200/70 pt-2.5">
            <p className="text-xs text-slate-700 font-mono tabular-nums">
              Chuyên cần: {breakdown.diligencePoints}/50đ · Ôn tập:{' '}
              {Number.isInteger(breakdown.quizPoints)
                ? breakdown.quizPoints
                : breakdown.quizPoints.toFixed(1).replace('.', ',')}
              /50đ
            </p>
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
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-white bg-teal-700 rounded-lg hover:bg-teal-800 transition-colors whitespace-nowrap shrink-0"
              >
                <Download className="w-3.5 h-3.5" />
                Xuất dữ liệu
              </button>
            )}
          </div>
        </div>

        <form onSubmit={handleUpdateInfo} className="space-y-3.5">
          <div className="space-y-1">
            <label htmlFor="modal-fullname" className="block text-xs font-semibold text-slate-800">
              Họ và tên
            </label>
            <input
              id="modal-fullname"
              type="text"
              required
              maxLength={120}
              value={fullName}
              onChange={(e) => {
                setFullName(e.target.value);
                setSavedMsg(null);
              }}
              className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm text-slate-900 focus:bg-white focus:border-teal-700 focus:outline-none"
            />
          </div>

          <div className="space-y-1">
            <label htmlFor="modal-classname" className="block text-xs font-semibold text-slate-800">
              Lớp
            </label>
            <input
              id="modal-classname"
              type="text"
              required
              maxLength={32}
              value={className}
              onChange={(e) => {
                setClassName(e.target.value);
                setSavedMsg(null);
              }}
              className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm text-slate-900 focus:bg-white focus:border-teal-700 focus:outline-none"
            />
          </div>

          {savedMsg && (
            <p className="text-xs font-medium text-emerald-700">{savedMsg}</p>
          )}

          <button
            type="submit"
            className="w-full px-4 py-2 text-xs font-medium text-white bg-teal-700 rounded-lg hover:bg-teal-800 transition-colors"
          >
            Cập nhật Họ và tên / Lớp
          </button>
        </form>

        <div className="border-t border-slate-100 pt-4 space-y-3">
          {user ? (
            <div className="flex items-center gap-3 bg-slate-50 border border-slate-200 rounded-lg p-3">
              {user.photoURL ? (
                <img
                  src={user.photoURL}
                  alt={user.displayName || 'Ảnh đại diện'}
                  referrerPolicy="no-referrer"
                  className="w-9 h-9 rounded-full object-cover border border-slate-200 shrink-0"
                />
              ) : (
                <div className="w-9 h-9 rounded-full bg-teal-50 border border-teal-200 flex items-center justify-center text-teal-700 shrink-0">
                  <UserIcon className="w-4 h-4" />
                </div>
              )}
              <div className="min-w-0 flex-1">
                <p className="text-xs font-semibold text-slate-900 truncate flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-teal-700 shrink-0" />
                  Đã liên kết Google
                </p>
                <p className="text-xs text-slate-500 truncate">{user.email}</p>
              </div>
            </div>
          ) : (
            <div className="space-y-2.5">
              {authError && (
                <div
                  role="alert"
                  className="rounded-lg bg-rose-50 border border-rose-200 px-3.5 py-2.5 text-xs text-rose-900"
                >
                  {authError}
                </div>
              )}
              <button
                type="button"
                disabled={authLoading}
                onClick={handleSignIn}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2 text-xs font-medium text-slate-800 bg-slate-100 border border-slate-200 rounded-lg hover:bg-slate-200 disabled:opacity-60 transition-colors"
              >
                <LogIn className="w-3.5 h-3.5" />
                {authLoading ? 'Đang mở Google...' : 'Liên kết Google để đồng bộ dữ liệu'}
              </button>
            </div>
          )}
        </div>

        <div className="flex items-center justify-between gap-3 pt-2 border-t border-slate-100">
          {onOpenTeacher ? (
            <button
              type="button"
              onClick={onOpenTeacher}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-teal-700 hover:text-teal-900 transition-colors whitespace-nowrap shrink-0"
            >
              <FileSpreadsheet className="w-3.5 h-3.5" />
              Giáo viên · Xuất điểm
            </button>
          ) : (
            <span />
          )}

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-xs font-medium text-slate-700 bg-slate-100 rounded-lg hover:bg-slate-200 transition-colors"
            >
              Đóng
            </button>
            <button
              type="button"
              disabled={authLoading}
              onClick={handleSignOut}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-white bg-slate-900 rounded-lg hover:bg-slate-800 disabled:opacity-50 transition-colors"
            >
              <LogOut className="w-3.5 h-3.5" />
              Đăng xuất
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
