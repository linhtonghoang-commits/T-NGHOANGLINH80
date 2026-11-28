import Papa from 'papaparse';
import {
  DILIGENCE_CHECKPOINTS,
  ScoreBreakdown,
  StudentScoreState,
} from '../contexts/ScoreContext';
import { QUIZ_52_QUESTIONS, QUIZ_STAGES } from '../data/quiz52Data';

export interface StoredStudentRecord {
  key: string;
  fullName: string;
  className: string;
  diligencePoints: number;
  diligenceCompletedCount: number;
  triThucDiligencePoints: number;
  readingDiligencePoints: number;
  practiceDiligencePoints: number;
  poemDiligencePoints: number;
  quizCorrectCount: number;
  quizAnsweredCount: number;
  quizPoints: number;
  totalScore: number;
  scale10: string;
  rankLabel: string;
  updatedAt: string;
  source?: 'local' | 'cloud';
}

function formatPoint(n: number): string {
  return Number.isInteger(n) ? String(n) : n.toFixed(1).replace('.', ',');
}

function slugifyFilePart(input: string): string {
  return (
    input
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/đ/g, 'd')
      .replace(/Đ/g, 'D')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '_')
      .replace(/^_+|_+$/g, '') || 'hoc_sinh'
  );
}

function triggerCsvDownload(filename: string, rows: Array<Array<string | number>>) {
  const csvContent = Papa.unparse(rows, {
    quotes: false,
    delimiter: ',',
    newline: '\r\n',
  });
  // UTF-8 BOM ensures Excel opens Vietnamese characters accurately
  const blob = new Blob(['\uFEFF' + csvContent], {
    type: 'text/csv;charset=utf-8;',
  });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.style.display = 'none';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function exportCurrentStudentScoreCsv(
  fullName: string,
  className: string,
  breakdown: ScoreBreakdown,
  state: StudentScoreState
) {
  const nowStr = new Date().toLocaleString('vi-VN');
  const rows: Array<Array<string | number>> = [
    ['PHIẾU ĐIỂM HỌC TẬP - NGỮ VĂN 6 · BÀI 4: QUÊ HƯƠNG YÊU DẤU'],
    ['Họ và tên', fullName, 'Lớp', className],
    ['Thời gian xuất', nowStr],
    [],
    ['TỔNG HỢP KẾT QUẢ', 'Điểm đạt được', 'Thang điểm tối đa', 'Ghi chú'],
    [
      'Điểm Chuyên cần học tập',
      formatPoint(breakdown.diligencePoints),
      50,
      `${breakdown.diligenceCompletedCount}/${breakdown.diligenceTotalCount} mốc lướt xem & nhấp tương tác`,
    ],
    [
      'Điểm Ôn tập tổng hợp (52 câu)',
      formatPoint(breakdown.quizPoints),
      50,
      `Đúng ${breakdown.quizCorrectCount}/${breakdown.quizTotalCount} câu (đã trả lời ${breakdown.quizAnsweredCount})`,
    ],
    [
      'Tổng điểm tích luỹ Bài 4',
      formatPoint(breakdown.totalScore),
      100,
      `Quy đổi thang 10: ${breakdown.scale10} điểm · Xếp loại: ${breakdown.rankLabel}`,
    ],
    [],
    ['CHI TIẾT 4 PHẦN CHUYÊN CẦN', 'Điểm đạt', 'Tối đa', 'Số mốc hoàn thành'],
    [
      'Tri thức & Phòng thí nghiệm Lục bát',
      breakdown.triThucDiligencePoints,
      12,
      `${breakdown.triThucCompleted}/6`,
    ],
    [
      'Văn bản đọc hiểu (3 văn bản)',
      breakdown.readingDiligencePoints,
      16,
      `${breakdown.readingCompleted}/8`,
    ],
    [
      'Thực hành Tiếng Việt',
      breakdown.practiceDiligencePoints,
      12,
      `${breakdown.practiceCompleted}/6`,
    ],
    [
      'Tập làm thơ Lục bát',
      breakdown.poemDiligencePoints,
      10,
      `${breakdown.poemCompleted}/5`,
    ],
    [],
    ['CHI TIẾT 4 CHẶNG ÔN TẬP (52 CÂU)', 'Số câu đúng', 'Số câu đã làm', 'Tổng câu của chặng'],
  ];

  for (const stage of QUIZ_STAGES) {
    const qs = QUIZ_52_QUESTIONS.filter((q) => q.stage === stage.id);
    const answered = qs.filter((q) => state.quizResults[q.id] !== undefined).length;
    const correct = qs.filter((q) => state.quizResults[q.id]?.correct).length;
    rows.push([stage.title, correct, answered, stage.questionCount]);
  }

  rows.push([]);
  rows.push(['DANH SÁCH 25 MỐC CHUYÊN CẦN', 'Mục bài học', 'Trạng thái', 'Điểm']);

  const sectionNames: Record<string, string> = {
    'tri-thuc': 'Tri thức & Lục bát',
    'van-ban': 'Văn bản đọc hiểu',
    'tieng-viet': 'Thực hành Tiếng Việt',
    'tap-lam-tho': 'Tập làm thơ Lục bát',
  };

  for (const cp of DILIGENCE_CHECKPOINTS) {
    const done = !!state.visitedSteps[cp.id];
    rows.push([
      cp.label,
      sectionNames[cp.section] ?? cp.section,
      done ? 'Đã hoàn thành' : 'Chưa thực hiện',
      done ? cp.points : 0,
    ]);
  }

  const filename = `phieu_diem_bai4_${slugifyFilePart(fullName)}_${slugifyFilePart(className)}.csv`;
  triggerCsvDownload(filename, rows);
}

export function exportAllStudentsCsv(
  records: StoredStudentRecord[],
  classFilterLabel?: string
) {
  const sorted = [...records].sort((a, b) => {
    const cls = a.className.localeCompare(b.className, 'vi');
    if (cls !== 0) return cls;
    return a.fullName.localeCompare(b.fullName, 'vi');
  });

  const filterText =
    classFilterLabel && classFilterLabel !== 'ALL' ? `Lớp ${classFilterLabel}` : 'Tất cả các lớp';

  const rows: Array<Array<string | number>> = [
    ['BẢNG TỔNG HỢP ĐIỂM HỌC SINH - NGỮ VĂN 6 · BÀI 4: QUÊ HƯƠNG YÊU DẤU'],
    [
      'Phạm vi xuất',
      filterText,
      'Tổng số học sinh',
      sorted.length,
      'Thời gian xuất',
      new Date().toLocaleString('vi-VN'),
    ],
    [],
    [
      'STT',
      'Họ và tên',
      'Lớp',
      'Chuyên cần (/50)',
      'Tri thức (/12)',
      'Văn bản (/16)',
      'Tiếng Việt (/12)',
      'Tập làm thơ (/10)',
      'Mốc chuyên cần (/25)',
      'Ôn tập đúng (/52)',
      'Đã làm (/52)',
      'Điểm Ôn tập (/50)',
      'Tổng điểm (/100)',
      'Thang điểm 10',
      'Xếp loại',
      'Nguồn dữ liệu',
      'Cập nhật gần nhất',
    ],
  ];

  sorted.forEach((rec, idx) => {
    rows.push([
      idx + 1,
      rec.fullName,
      rec.className,
      formatPoint(rec.diligencePoints),
      rec.triThucDiligencePoints,
      rec.readingDiligencePoints,
      rec.practiceDiligencePoints,
      rec.poemDiligencePoints,
      rec.diligenceCompletedCount,
      rec.quizCorrectCount,
      rec.quizAnsweredCount,
      formatPoint(rec.quizPoints),
      formatPoint(rec.totalScore),
      rec.scale10,
      rec.rankLabel,
      rec.source === 'cloud' ? 'Đồng bộ đám mây' : 'Trên thiết bị',
      rec.updatedAt,
    ]);
  });

  const dateTag = new Date().toISOString().slice(0, 10);
  const classTag =
    classFilterLabel && classFilterLabel !== 'ALL'
      ? `lop_${slugifyFilePart(classFilterLabel)}_`
      : '';
  triggerCsvDownload(`bang_diem_gv_bai4_${classTag}${dateTag}.csv`, rows);
}
