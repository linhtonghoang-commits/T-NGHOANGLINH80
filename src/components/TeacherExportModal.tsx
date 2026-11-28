import { useEffect, useMemo, useState } from 'react';
import {
  Cloud,
  FileSpreadsheet,
  LogIn,
  Search,
  Trash2,
  Users,
  X,
} from 'lucide-react';
import { collection, onSnapshot } from 'firebase/firestore';
import { useAuth } from '../contexts/AuthContext';
import { useScore } from '../contexts/ScoreContext';
import { db, handleFirestoreError, OperationType } from '../firebase';
import { exportAllStudentsCsv, StoredStudentRecord } from '../utils/exportScores';

const TEACHER_EMAIL = 'linh.tonghoang@gmail.com';

interface TeacherExportModalProps {
  open: boolean;
  onClose: () => void;
}

type SortMode = 'name' | 'score-desc' | 'score-asc';

function formatPoint(n: number): string {
  return Number.isInteger(n) ? String(n) : n.toFixed(1).replace('.', ',');
}

export default function TeacherExportModal({ open, onClose }: TeacherExportModalProps) {
  const { user, authReady, authLoading, authError, signInTeacherWithGoogle } = useAuth();
  const { studentRecords, clearLocalStudentRecords } = useScore();

  const [cloudRecords, setCloudRecords] = useState<StoredStudentRecord[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedClass, setSelectedClass] = useState<string>('ALL');
  const [sortMode, setSortMode] = useState<SortMode>('name');
  const [confirmClear, setConfirmClear] = useState(false);

  const isTeacherCloud =
    !!user && user.emailVerified && user.email?.toLowerCase() === TEACHER_EMAIL;

  // Listen to /studentScores collection when authenticated as verified teacher
  useEffect(() => {
    if (!open || !authReady || !isTeacherCloud) {
      if (!isTeacherCloud) setCloudRecords([]);
      return;
    }

    const path = 'studentScores';
    const colRef = collection(db, 'studentScores');
    const unsubscribe = onSnapshot(
      colRef,
      (snap) => {
        const list: StoredStudentRecord[] = snap.docs.map((d) => {
          const data = d.data();
          const updatedAtTs = data.updatedAt as { toDate?: () => Date } | undefined;
          const updatedStr = updatedAtTs?.toDate
            ? updatedAtTs.toDate().toLocaleString('vi-VN')
            : new Date().toLocaleString('vi-VN');

          const fullName =
            typeof data.fullName === 'string' ? data.fullName : 'Học sinh';
          const className =
            typeof data.className === 'string' ? data.className : 'Lớp 6';

          return {
            key: `cloud_${d.id}`,
            fullName,
            className,
            diligencePoints:
              typeof data.diligencePoints === 'number' ? data.diligencePoints : 0,
            diligenceCompletedCount:
              typeof data.diligenceCompletedCount === 'number'
                ? data.diligenceCompletedCount
                : 0,
            triThucDiligencePoints:
              typeof data.triThucDiligencePoints === 'number'
                ? data.triThucDiligencePoints
                : 0,
            readingDiligencePoints:
              typeof data.readingDiligencePoints === 'number'
                ? data.readingDiligencePoints
                : 0,
            practiceDiligencePoints:
              typeof data.practiceDiligencePoints === 'number'
                ? data.practiceDiligencePoints
                : 0,
            poemDiligencePoints:
              typeof data.poemDiligencePoints === 'number'
                ? data.poemDiligencePoints
                : 0,
            quizCorrectCount:
              typeof data.quizCorrectCount === 'number' ? data.quizCorrectCount : 0,
            quizAnsweredCount:
              typeof data.quizAnsweredCount === 'number' ? data.quizAnsweredCount : 0,
            quizPoints: typeof data.quizPoints === 'number' ? data.quizPoints : 0,
            totalScore: typeof data.totalScore === 'number' ? data.totalScore : 0,
            scale10: typeof data.scale10 === 'string' ? data.scale10 : '0,0',
            rankLabel:
              typeof data.rankLabel === 'string' ? data.rankLabel : 'Đang rèn luyện',
            updatedAt: updatedStr,
            source: 'cloud',
          };
        });
        setCloudRecords(list);
      },
      (error) => {
        handleFirestoreError(error, OperationType.LIST, path);
      }
    );

    return () => unsubscribe();
  }, [open, authReady, isTeacherCloud]);

  // Merge cloud & device-local records (deduplicate by fullName + className, preferring higher/cloud record)
  const mergedRecords = useMemo(() => {
    const map = new Map<string, StoredStudentRecord>();

    for (const r of studentRecords) {
      const normKey = `${r.fullName.trim().toLowerCase()}__${r.className.trim().toLowerCase()}`;
      map.set(normKey, { ...r, source: 'local' });
    }

    for (const cr of cloudRecords) {
      const normKey = `${cr.fullName.trim().toLowerCase()}__${cr.className.trim().toLowerCase()}`;
      const existing = map.get(normKey);
      if (!existing || cr.totalScore >= existing.totalScore) {
        map.set(normKey, { ...cr, source: 'cloud' });
      }
    }

    return Array.from(map.values());
  }, [studentRecords, cloudRecords]);

  const classOptions = useMemo(() => {
    const set = new Set<string>();
    for (const r of mergedRecords) {
      if (r.className.trim()) set.add(r.className.trim());
    }
    return Array.from(set).sort((a, b) => a.localeCompare(b, 'vi'));
  }, [mergedRecords]);

  const filteredRecords = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = mergedRecords.filter((r) => {
      if (selectedClass !== 'ALL' && r.className.trim() !== selectedClass) {
        return false;
      }
      if (q) {
        return (
          r.fullName.toLowerCase().includes(q) ||
          r.className.toLowerCase().includes(q)
        );
      }
      return true;
    });

    list.sort((a, b) => {
      if (sortMode === 'score-desc') return b.totalScore - a.totalScore;
      if (sortMode === 'score-asc') return a.totalScore - b.totalScore;
      const clsCmp = a.className.localeCompare(b.className, 'vi');
      if (clsCmp !== 0) return clsCmp;
      return a.fullName.localeCompare(b.fullName, 'vi');
    });

    return list;
  }, [mergedRecords, selectedClass, searchQuery, sortMode]);

  if (!open) return null;

  const avgTotal =
    filteredRecords.length > 0
      ? Math.round(
          (filteredRecords.reduce((acc, r) => acc + r.totalScore, 0) /
            filteredRecords.length) *
            10
        ) / 10
      : 0;
  const avgScale10 = (avgTotal / 10).toFixed(1).replace('.', ',');
  const passCount = filteredRecords.filter((r) => r.totalScore >= 50).length;
  const highCount = filteredRecords.filter((r) => r.totalScore >= 80).length;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/55 backdrop-blur-xs p-3 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="teacher-export-title"
    >
      <div className="w-full max-w-5xl max-h-[90vh] flex flex-col bg-white border border-slate-200 rounded-2xl shadow-xl overflow-hidden">
        {/* Header */}
        <div className="flex items-start justify-between gap-4 px-6 py-5 border-b border-slate-200 bg-white">
          <div className="space-y-1">
            <p className="text-xs font-medium text-teal-700">
              Khu vực Giáo viên · Quản lý & Tổng hợp kết quả Bài 4
            </p>
            <h2
              id="teacher-export-title"
              className="text-xl md:text-2xl font-semibold text-slate-900 font-editorial"
            >
              Xuất file điểm của học sinh
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng cửa sổ giáo viên"
            className="p-1.5 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* Cloud Sync Banner for Teacher */}
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div className="flex items-start gap-3">
              <Cloud className="w-5 h-5 text-teal-700 shrink-0 mt-0.5" />
              <div className="space-y-0.5 text-xs">
                {isTeacherCloud ? (
                  <>
                    <p className="font-semibold text-slate-900">
                      Đã kết nối dữ liệu đám mây Giáo viên ({user?.email})
                    </p>
                    <p className="text-slate-600">
                      Đang tổng hợp điểm đồng bộ từ các thiết bị ({cloudRecords.length} hồ sơ đám mây) kết hợp dữ liệu trên máy ({studentRecords.length} hồ sơ).
                    </p>
                  </>
                ) : (
                  <>
                    <p className="font-semibold text-slate-900">
                      Dữ liệu trên thiết bị này ({studentRecords.length} học sinh)
                    </p>
                    <p className="text-slate-600">
                      {user && user.email?.toLowerCase() !== TEACHER_EMAIL
                        ? `Đang đăng nhập bằng ${user.email}. Hãy đăng nhập bằng đúng tài khoản Giáo viên (${TEACHER_EMAIL}) để đồng bộ thêm bảng điểm học sinh từ các thiết bị khác.`
                        : `Đăng nhập tài khoản Google Giáo viên (${TEACHER_EMAIL}) để đồng bộ thêm bảng điểm học sinh từ các thiết bị khác.`}
                    </p>
                    {authError && (
                      <p className="text-rose-700 font-medium pt-1">{authError}</p>
                    )}
                  </>
                )}
              </div>
            </div>

            {!isTeacherCloud && (
              <button
                type="button"
                disabled={authLoading}
                onClick={() => void signInTeacherWithGoogle()}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-white bg-slate-900 rounded-lg hover:bg-slate-800 disabled:opacity-60 transition-colors whitespace-nowrap shrink-0 self-start sm:self-auto"
              >
                <LogIn className="w-3.5 h-3.5" />
                {authLoading ? 'Đang mở Google...' : 'Đăng nhập Giáo viên'}
              </button>
            )}
          </div>

          {/* KPI Summary Row */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            <div className="rounded-xl border border-slate-200 bg-white p-4 space-y-1">
              <p className="text-xs text-slate-500">Số học sinh</p>
              <p className="text-xl font-semibold font-mono tabular-nums text-slate-900">
                {filteredRecords.length}
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-4 space-y-1">
              <p className="text-xs text-slate-500">Điểm trung bình</p>
              <p className="text-xl font-semibold font-mono tabular-nums text-teal-800">
                {formatPoint(avgTotal)}/100{' '}
                <span className="text-xs font-normal text-slate-500">({avgScale10})</span>
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-4 space-y-1">
              <p className="text-xs text-slate-500">Đạt trở lên (≥ 50đ)</p>
              <p className="text-xl font-semibold font-mono tabular-nums text-slate-900">
                {passCount}/{filteredRecords.length}
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-4 space-y-1">
              <p className="text-xs text-slate-500">Giỏi / Xuất sắc (≥ 80đ)</p>
              <p className="text-xl font-semibold font-mono tabular-nums text-emerald-700">
                {highCount}
              </p>
            </div>
          </div>

          {/* Search, Class Filter, Sort Bar */}
          <div className="flex flex-col md:flex-row md:items-center gap-3">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Tìm theo họ tên hoặc lớp..."
                className="w-full rounded-lg border border-slate-200 bg-slate-50 pl-9 pr-3.5 py-2 text-sm text-slate-900 focus:bg-white focus:border-teal-700 focus:outline-none"
              />
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <select
                aria-label="Lọc theo lớp"
                value={selectedClass}
                onChange={(e) => setSelectedClass(e.target.value)}
                className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-800 focus:border-teal-700 focus:outline-none"
              >
                <option value="ALL">Tất cả các lớp ({mergedRecords.length})</option>
                {classOptions.map((cls) => (
                  <option key={cls} value={cls}>
                    Lớp {cls}
                  </option>
                ))}
              </select>

              <select
                aria-label="Sắp xếp danh sách"
                value={sortMode}
                onChange={(e) => setSortMode(e.target.value as SortMode)}
                className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-800 focus:border-teal-700 focus:outline-none"
              >
                <option value="name">Sắp xếp: Lớp & Tên (A–Z)</option>
                <option value="score-desc">Điểm: Cao đến thấp</option>
                <option value="score-asc">Điểm: Thấp đến cao</option>
              </select>
            </div>
          </div>

          {/* Student Score Table */}
          {filteredRecords.length === 0 ? (
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-8 text-center space-y-2">
              <Users className="w-8 h-8 text-slate-400 mx-auto" />
              <p className="text-sm font-medium text-slate-800">
                Chưa có dữ liệu điểm học sinh nào khớp bộ lọc
              </p>
              <p className="text-xs text-slate-500">
                Khi học sinh đăng nhập Họ và tên + Lớp và bắt đầu học, kết quả sẽ tự động cập nhật tại đây.
              </p>
            </div>
          ) : (
            <div className="border border-slate-200 rounded-xl overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200 text-slate-600 font-semibold">
                    <th className="py-3 px-3.5 whitespace-nowrap">STT</th>
                    <th className="py-3 px-3.5 whitespace-nowrap">Họ và tên</th>
                    <th className="py-3 px-3.5 whitespace-nowrap">Lớp</th>
                    <th className="py-3 px-3.5 whitespace-nowrap text-right">Chuyên cần (/50)</th>
                    <th className="py-3 px-3.5 whitespace-nowrap text-right">Ôn tập (52 câu)</th>
                    <th className="py-3 px-3.5 whitespace-nowrap text-right">Tổng (/100)</th>
                    <th className="py-3 px-3.5 whitespace-nowrap text-right">Thang 10</th>
                    <th className="py-3 px-3.5 whitespace-nowrap">Xếp loại</th>
                    <th className="py-3 px-3.5 whitespace-nowrap">Nguồn</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredRecords.map((rec, idx) => (
                    <tr key={rec.key} className="hover:bg-slate-50/70">
                      <td className="py-3 px-3.5 font-mono tabular-nums text-slate-500">
                        {idx + 1}
                      </td>
                      <td className="py-3 px-3.5 font-medium text-slate-900">
                        {rec.fullName}
                      </td>
                      <td className="py-3 px-3.5 text-slate-700 whitespace-nowrap">
                        {rec.className}
                      </td>
                      <td className="py-3 px-3.5 font-mono tabular-nums text-right text-slate-800 whitespace-nowrap">
                        {formatPoint(rec.diligencePoints)}đ{' '}
                        <span className="text-slate-400">({rec.diligenceCompletedCount}/25)</span>
                      </td>
                      <td className="py-3 px-3.5 font-mono tabular-nums text-right text-slate-800 whitespace-nowrap">
                        {formatPoint(rec.quizPoints)}đ{' '}
                        <span className="text-slate-400">({rec.quizCorrectCount}/52)</span>
                      </td>
                      <td className="py-3 px-3.5 font-mono tabular-nums text-right font-semibold text-teal-800 whitespace-nowrap">
                        {formatPoint(rec.totalScore)}
                      </td>
                      <td className="py-3 px-3.5 font-mono tabular-nums text-right font-semibold text-slate-900 whitespace-nowrap">
                        {rec.scale10}
                      </td>
                      <td className="py-3 px-3.5 text-slate-700 whitespace-nowrap">
                        {rec.rankLabel}
                      </td>
                      <td className="py-3 px-3.5 text-slate-500 whitespace-nowrap">
                        {rec.source === 'cloud' ? 'Đám mây' : 'Trên máy'}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Footer Action Bar */}
        <div className="px-6 py-4 border-t border-slate-200 bg-slate-50 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div className="flex items-center gap-2">
            {studentRecords.length > 0 && !confirmClear && (
              <button
                type="button"
                onClick={() => setConfirmClear(true)}
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-rose-700 hover:bg-rose-50 rounded-lg transition-colors whitespace-nowrap shrink-0"
              >
                <Trash2 className="w-3.5 h-3.5" />
                Xoá dữ liệu tạm trên máy
              </button>
            )}
            {confirmClear && (
              <div className="flex items-center gap-2">
                <span className="text-xs text-rose-800 font-medium">
                  Xoá danh sách trên máy?
                </span>
                <button
                  type="button"
                  onClick={() => {
                    clearLocalStudentRecords();
                    setConfirmClear(false);
                  }}
                  className="px-2.5 py-1 text-xs font-medium text-white bg-rose-700 rounded hover:bg-rose-800"
                >
                  Xác nhận
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmClear(false)}
                  className="px-2.5 py-1 text-xs font-medium text-slate-700 bg-slate-200 rounded hover:bg-slate-300"
                >
                  Huỷ
                </button>
              </div>
            )}
          </div>

          <div className="flex flex-wrap items-center justify-end gap-2.5">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-200 rounded-lg hover:bg-slate-100 transition-colors whitespace-nowrap shrink-0"
            >
              Đóng
            </button>
            <button
              type="button"
              disabled={filteredRecords.length === 0}
              onClick={() => exportAllStudentsCsv(filteredRecords, selectedClass)}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-white bg-teal-700 rounded-lg hover:bg-teal-800 disabled:opacity-50 transition-colors whitespace-nowrap shrink-0"
            >
              <FileSpreadsheet className="w-3.5 h-3.5" />
              Xuất file điểm CSV ({filteredRecords.length} HS)
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
