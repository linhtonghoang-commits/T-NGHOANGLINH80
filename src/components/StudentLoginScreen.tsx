import { FormEvent, useState } from 'react';
import { BookOpen, FileSpreadsheet, Image as ImageIcon, LogIn } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { LESSON_INTRO } from '../data/bai4Data';
import TeacherExportModal from './TeacherExportModal';

export default function StudentLoginScreen() {
  const { loginWithStudentInfo, signInWithGoogle, authLoading, authError, clearAuthError } =
    useAuth();
  const [fullName, setFullName] = useState('');
  const [className, setClassName] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const [imgFailed, setImgFailed] = useState(false);
  const [teacherOpen, setTeacherOpen] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = fullName.trim();
    const trimmedClass = className.trim();

    if (!trimmedName) {
      setFormError('Em vui lòng nhập Họ và tên.');
      return;
    }
    if (!trimmedClass) {
      setFormError('Em vui lòng nhập Lớp.');
      return;
    }

    setFormError(null);
    loginWithStudentInfo(trimmedName, trimmedClass);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4 sm:p-6">
      <div className="w-full max-w-4xl grid grid-cols-1 lg:grid-cols-12 bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm">
        {/* Left Visual & Lesson Context */}
        <div className="lg:col-span-6 relative bg-slate-100 flex flex-col justify-between p-6 md:p-8 min-h-[260px]">
          {!imgFailed ? (
            <img
              src="/src/assets/images/hero_vietnam_countryside_1795804983623.jpg"
              alt="Phong cảnh quê hương Việt Nam"
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className="absolute inset-0 w-full h-full object-cover"
            />
          ) : (
            <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-teal-900 to-slate-900 text-white">
              <ImageIcon className="w-10 h-10 opacity-40" />
            </div>
          )}

          {/* Contrast Scrim */}
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/45 to-slate-950/30" />

          <div className="relative z-10 flex items-center gap-2 text-xs font-medium text-teal-100">
            <BookOpen className="w-4 h-4 shrink-0" />
            <span>Ngữ văn 6 · Tập 1 · Chân trời sáng tạo</span>
          </div>

          <div className="relative z-10 space-y-2 pt-16">
            <p className="text-xs font-medium text-teal-200">{LESSON_INTRO.unitNumber}</p>
            <h1 className="text-2xl sm:text-3xl font-semibold text-white font-editorial leading-tight text-balance">
              {LESSON_INTRO.title}
            </h1>
            <p className="text-xs sm:text-sm text-slate-200 italic leading-relaxed">
              “{LESSON_INTRO.epigraph.lines.join(' / ')}” — {LESSON_INTRO.epigraph.author}
            </p>
          </div>
        </div>

        {/* Right Login Form (Họ và tên + Lớp) */}
        <div className="lg:col-span-6 p-6 md:p-10 flex flex-col justify-center space-y-6">
          <div className="space-y-1.5">
            <p className="text-xs font-medium text-teal-700">Thông tin học sinh</p>
            <h2 className="text-2xl font-semibold text-slate-900 font-editorial">
              Đăng nhập vào bài học
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Nhập họ và tên cùng lớp của em để bắt đầu khám phá bài học và thực hành tương tác.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            <div className="space-y-1.5">
              <label htmlFor="student-fullname" className="block text-xs font-semibold text-slate-800">
                Họ và tên
              </label>
              <input
                id="student-fullname"
                type="text"
                required
                maxLength={120}
                autoFocus
                value={fullName}
                onChange={(e) => {
                  setFullName(e.target.value);
                  if (formError) setFormError(null);
                }}
                placeholder="Ví dụ: Nguyễn Minh Anh"
                className="w-full rounded-lg border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-teal-700 focus:outline-none"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="student-classname" className="block text-xs font-semibold text-slate-800">
                Lớp
              </label>
              <input
                id="student-classname"
                type="text"
                required
                maxLength={32}
                value={className}
                onChange={(e) => {
                  setClassName(e.target.value);
                  if (formError) setFormError(null);
                }}
                placeholder="Ví dụ: 6A1"
                className="w-full rounded-lg border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-teal-700 focus:outline-none"
              />
            </div>

            {(formError || authError) && (
              <div
                role="alert"
                className="rounded-lg bg-rose-50 border border-rose-200 px-3.5 py-2.5 text-xs text-rose-900 leading-relaxed"
              >
                {formError || authError}
              </div>
            )}

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium text-white bg-teal-700 rounded-lg hover:bg-teal-800 transition-colors"
            >
              <LogIn className="w-4 h-4" />
              Bắt đầu học
            </button>
          </form>

          <div className="relative flex items-center py-1">
            <div className="flex-grow border-t border-slate-200" />
            <span className="shrink-0 px-3 text-xs text-slate-400">Hoặc</span>
            <div className="flex-grow border-t border-slate-200" />
          </div>

          <button
            type="button"
            disabled={authLoading}
            onClick={() => {
              clearAuthError();
              void signInWithGoogle(fullName, className);
            }}
            className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-medium text-slate-700 bg-slate-100 border border-slate-200 rounded-lg hover:bg-slate-200 disabled:opacity-60 transition-colors"
          >
            {authLoading ? 'Đang kết nối Google...' : 'Đăng nhập bằng Google để đồng bộ dữ liệu'}
          </button>

          <div className="border-t border-slate-100 pt-3 text-center">
            <button
              type="button"
              onClick={() => setTeacherOpen(true)}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-teal-700 hover:text-teal-900 transition-colors"
            >
              <FileSpreadsheet className="w-3.5 h-3.5" />
              Dành cho Giáo viên · Xuất file điểm học sinh
            </button>
          </div>
        </div>
      </div>

      <TeacherExportModal open={teacherOpen} onClose={() => setTeacherOpen(false)} />
    </div>
  );
}
