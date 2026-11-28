import { createContext, ReactNode, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { doc, getDoc, onSnapshot, serverTimestamp, setDoc, updateDoc } from 'firebase/firestore';
import { VIETNAMESE_PRACTICE_EXERCISES } from '../data/bai4Data';
import { QUIZ_52_QUESTIONS } from '../data/quiz52Data';
import { useAuth } from './AuthContext';
import { db, handleFirestoreError, OperationType } from '../firebase';
import { StoredStudentRecord } from '../utils/exportScores';

export type DiligenceSectionId = 'tri-thuc' | 'van-ban' | 'tieng-viet' | 'tap-lam-tho';

export type DiligenceStepId =
  | 'tt-visit'
  | 'tt-goals'
  | 'tt-scroll-lab'
  | 'tt-sample'
  | 'tt-mode'
  | 'tt-syllable'
  | 'vb1-open'
  | 'vb1-explore'
  | 'vb1-readthrough'
  | 'vb2-open'
  | 'vb2-explore'
  | 'vb2-readthrough'
  | 'vb3-open'
  | 'vb3-readthrough'
  | 'tv1-open'
  | 'tv1-interact'
  | 'tv1-scroll'
  | 'tv2-open'
  | 'tv2-interact'
  | 'tv2-scroll'
  | 'tho-open'
  | 'tho-warmup'
  | 'tho-studio'
  | 'tho-edit'
  | 'tho-action';

export interface DiligenceCheckpoint {
  id: DiligenceStepId;
  section: DiligenceSectionId;
  label: string;
  points: number;
}

export const DILIGENCE_CHECKPOINTS: DiligenceCheckpoint[] = [
  // Tri thức & Phòng thí nghiệm Lục bát (6 × 2đ = 12đ)
  { id: 'tt-visit', section: 'tri-thuc', label: 'Xem phần Giới thiệu & Tri thức Bài 4', points: 2 },
  { id: 'tt-goals', section: 'tri-thuc', label: 'Nhấp đánh dấu mục tiêu Yêu cầu cần đạt', points: 2 },
  { id: 'tt-scroll-lab', section: 'tri-thuc', label: 'Lướt xem Phòng thí nghiệm Luật thơ Lục bát', points: 2 },
  { id: 'tt-sample', section: 'tri-thuc', label: 'Nhấp chọn các bài thơ mẫu khác nhau', points: 2 },
  { id: 'tt-mode', section: 'tri-thuc', label: 'Nhấp chuyển chế độ Gieo vần hoặc Ngắt nhịp', points: 2 },
  { id: 'tt-syllable', section: 'tri-thuc', label: 'Nhấp phân tích tiếng thơ hoặc thẻ Tri thức', points: 2 },

  // Văn bản đọc hiểu (8 × 2đ = 16đ)
  { id: 'vb1-open', section: 'van-ban', label: 'Mở đọc Văn bản 1 – Chùm ca dao', points: 2 },
  { id: 'vb1-explore', section: 'van-ban', label: 'Nhấp chuyển bài ca dao hoặc xem chú giải', points: 2 },
  { id: 'vb1-readthrough', section: 'van-ban', label: 'Lướt xem trọn vẹn Văn bản 1 & Sau khi đọc', points: 2 },
  { id: 'vb2-open', section: 'van-ban', label: 'Mở đọc Văn bản 2 – Chuyện cổ nước mình', points: 2 },
  { id: 'vb2-explore', section: 'van-ban', label: 'Nhấp khám phá Bóng dáng truyện cổ', points: 2 },
  { id: 'vb2-readthrough', section: 'van-ban', label: 'Lướt xem trọn vẹn Văn bản 2 & Sau khi đọc', points: 2 },
  { id: 'vb3-open', section: 'van-ban', label: 'Mở đọc Văn bản 3 – Cây tre Việt Nam', points: 2 },
  { id: 'vb3-readthrough', section: 'van-ban', label: 'Nhấp đọc các phần & lướt đến Sau khi đọc (VB3)', points: 2 },

  // Thực hành Tiếng Việt (6 × 2đ = 12đ)
  { id: 'tv1-open', section: 'tieng-viet', label: 'Mở Phần 1 – Từ đồng âm & Từ đa nghĩa', points: 2 },
  { id: 'tv1-interact', section: 'tieng-viet', label: 'Nhấp tương tác bài tập Phần 1', points: 2 },
  { id: 'tv1-scroll', section: 'tieng-viet', label: 'Lướt xem đầy đủ các bài tập Phần 1', points: 2 },
  { id: 'tv2-open', section: 'tieng-viet', label: 'Mở Phần 2 – Hoán dụ & Thành ngữ', points: 2 },
  { id: 'tv2-interact', section: 'tieng-viet', label: 'Nhấp tương tác bài tập Phần 2', points: 2 },
  { id: 'tv2-scroll', section: 'tieng-viet', label: 'Lướt xem đầy đủ các bài tập Phần 2', points: 2 },

  // Tập làm thơ Lục bát (5 × 2đ = 10đ)
  { id: 'tho-open', section: 'tap-lam-tho', label: 'Mở mục Tập làm thơ Lục bát', points: 2 },
  { id: 'tho-warmup', section: 'tap-lam-tho', label: 'Tương tác bài tập Khởi động gieo vần', points: 2 },
  { id: 'tho-studio', section: 'tap-lam-tho', label: 'Lướt xem Xưởng sáng tác & Kho vần gợi ý', points: 2 },
  { id: 'tho-edit', section: 'tap-lam-tho', label: 'Nhấp chọn đề tài hoặc viết dòng thơ lục bát', points: 2 },
  { id: 'tho-action', section: 'tap-lam-tho', label: 'Thử thêm cặp câu, khôi phục, sao chép hoặc lưu', points: 2 },
];

export interface QuizSubmission {
  correct: boolean;
  payload: unknown;
}

export interface StudentScoreState {
  checkedGoals: Record<string, boolean>;
  visitedSteps: Partial<Record<DiligenceStepId, boolean>>;
  readingAnswers: Record<string, string>;
  writingVb1: string;
  writingVb2: string;
  writingTv1: string;
  writingTv2: string;
  practiceAnswers: Record<string, number>;
  poemWarmupCorrect: number;
  poemValidPairs: number;
  quizResults: Record<string, QuizSubmission>;
}

export interface ScoreBreakdown {
  // Chuyên cần (50đ)
  diligencePoints: number; // 0..50
  diligenceCompletedCount: number; // 0..25
  diligenceTotalCount: number; // 25
  triThucDiligencePoints: number; // 0..12
  triThucCompleted: number; // 0..6
  readingDiligencePoints: number; // 0..16
  readingCompleted: number; // 0..8
  practiceDiligencePoints: number; // 0..12
  practiceCompleted: number; // 0..6
  poemDiligencePoints: number; // 0..10
  poemCompleted: number; // 0..5

  // Tiến độ chi tiết khác
  practiceCorrectCount: number; // 0..15
  practiceTotalItems: number; // 15

  // Ôn tập tổng hợp (50đ)
  quizPoints: number; // 0..50
  quizCorrectCount: number; // 0..52
  quizAnsweredCount: number; // 0..52
  quizTotalCount: number; // 52

  // Tổng hợp (100đ)
  totalScore: number; // 0..100
  scale10: string;
  rankLabel: string;
}

const EMPTY_STATE: StudentScoreState = {
  checkedGoals: {},
  visitedSteps: {},
  readingAnswers: {},
  writingVb1: '',
  writingVb2: '',
  writingTv1: '',
  writingTv2: '',
  practiceAnswers: {},
  poemWarmupCorrect: 0,
  poemValidPairs: 0,
  quizResults: {},
};

function getStorageKey(fullName?: string, className?: string): string {
  if (!fullName || !className) return 'bai4_scores_guest';
  return `bai4_scores_${fullName.trim().toLowerCase()}_${className.trim().toLowerCase()}`;
}

export function getRankLabel(score: number): string {
  if (score >= 90) return 'Xuất sắc';
  if (score >= 80) return 'Giỏi';
  if (score >= 65) return 'Khá';
  if (score >= 50) return 'Đạt';
  return 'Đang rèn luyện';
}

const RECORDS_STORAGE_KEY = 'bai4_student_records';

function loadStoredRecords(): StoredStudentRecord[] {
  try {
    const raw = localStorage.getItem(RECORDS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as StoredStudentRecord[]) : [];
  } catch {
    return [];
  }
}

interface ScoreContextValue {
  state: StudentScoreState;
  breakdown: ScoreBreakdown;
  studentRecords: StoredStudentRecord[];
  markDiligenceStep: (stepId: DiligenceStepId) => void;
  toggleGoal: (id: string) => void;
  setReadingAnswer: (id: string, val: string) => void;
  setWritingParagraph: (key: 'vb1' | 'vb2' | 'tv1' | 'tv2', val: string) => void;
  setPracticeAnswer: (itemId: string, optionIdx: number) => void;
  resetPracticeSection: (itemIds: string[]) => void;
  setPoemMetrics: (warmupCorrect: number, validPairs: number) => void;
  setQuizResult: (qId: string, correct: boolean, payload: unknown) => void;
  resetQuizStage: (qIds: string[]) => void;
  resetAllQuiz: () => void;
  clearLocalStudentRecords: () => void;
}

const ScoreContext = createContext<ScoreContextValue | null>(null);

export function ScoreProvider({ children }: { children: ReactNode }) {
  const { user, studentSession, authReady } = useAuth();
  const storageKey = getStorageKey(studentSession?.fullName, studentSession?.className);

  const [state, setState] = useState<StudentScoreState>(EMPTY_STATE);
  const [studentRecords, setStudentRecords] = useState<StoredStudentRecord[]>(() =>
    loadStoredRecords()
  );
  const [firestoreDocExists, setFirestoreDocExists] = useState(false);

  // Load local score state whenever student identity changes
  useEffect(() => {
    try {
      const raw = localStorage.getItem(storageKey);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<StudentScoreState>;
        setState({
          checkedGoals: parsed.checkedGoals ?? {},
          visitedSteps: parsed.visitedSteps ?? {},
          readingAnswers: parsed.readingAnswers ?? {},
          writingVb1: parsed.writingVb1 ?? '',
          writingVb2: parsed.writingVb2 ?? '',
          writingTv1: parsed.writingTv1 ?? '',
          writingTv2: parsed.writingTv2 ?? '',
          practiceAnswers: parsed.practiceAnswers ?? {},
          poemWarmupCorrect: typeof parsed.poemWarmupCorrect === 'number' ? parsed.poemWarmupCorrect : 0,
          poemValidPairs: typeof parsed.poemValidPairs === 'number' ? parsed.poemValidPairs : 0,
          quizResults: parsed.quizResults ?? {},
        });
      } else {
        setState(EMPTY_STATE);
      }
    } catch {
      setState(EMPTY_STATE);
    }
  }, [storageKey]);

  // Persist locally
  useEffect(() => {
    try {
      localStorage.setItem(storageKey, JSON.stringify(state));
    } catch {
      // ignore storage errors
    }
  }, [storageKey, state]);

  // Listen to Firestore progress doc when Google-authenticated
  useEffect(() => {
    if (!authReady || !user || !user.emailVerified) {
      setFirestoreDocExists(false);
      return;
    }

    const path = `users/${user.uid}/progress/bai4`;
    const ref = doc(db, 'users', user.uid, 'progress', 'bai4');
    const unsubscribe = onSnapshot(
      ref,
      (snap) => {
        if (snap.exists()) {
          setFirestoreDocExists(true);
          const data = snap.data();
          setState((prev) => {
            let nextGoals = prev.checkedGoals;
            let changed = false;

            if (Array.isArray(data.checkedGoals)) {
              const mappedGoals: Record<string, boolean> = { ...prev.checkedGoals };
              for (const g of data.checkedGoals) {
                if (typeof g === 'string' && !mappedGoals[g]) {
                  mappedGoals[g] = true;
                  changed = true;
                }
              }
              nextGoals = mappedGoals;
            }

            let nextSteps = prev.visitedSteps;
            if (Array.isArray(data.visitedSteps)) {
              const mergedSteps: Partial<Record<DiligenceStepId, boolean>> = { ...prev.visitedSteps };
              for (const s of data.visitedSteps) {
                if (typeof s === 'string' && !mergedSteps[s as DiligenceStepId]) {
                  mergedSteps[s as DiligenceStepId] = true;
                  changed = true;
                }
              }
              nextSteps = mergedSteps;
            }

            return changed ? { ...prev, checkedGoals: nextGoals, visitedSteps: nextSteps } : prev;
          });
        } else {
          setFirestoreDocExists(false);
        }
      },
      (error) => {
        handleFirestoreError(error, OperationType.GET, path);
      }
    );

    return () => unsubscribe();
  }, [authReady, user]);

  const breakdown = useMemo<ScoreBreakdown>(() => {
    const sumSection = (sec: DiligenceSectionId) => {
      const list = DILIGENCE_CHECKPOINTS.filter((c) => c.section === sec);
      const done = list.filter((c) => !!state.visitedSteps[c.id]);
      return {
        completed: done.length,
        points: done.reduce((acc, c) => acc + c.points, 0),
      };
    };

    const triThuc = sumSection('tri-thuc');
    const vanBan = sumSection('van-ban');
    const tiengViet = sumSection('tieng-viet');
    const tapLamTho = sumSection('tap-lam-tho');

    const diligenceCompletedCount =
      triThuc.completed + vanBan.completed + tiengViet.completed + tapLamTho.completed;
    const diligencePoints = Math.min(
      50,
      triThuc.points + vanBan.points + tiengViet.points + tapLamTho.points
    );

    const allPracticeItems = VIETNAMESE_PRACTICE_EXERCISES.flatMap((ex) => ex.items);
    const practiceCorrectCount = allPracticeItems.filter(
      (item) => state.practiceAnswers[item.id] === item.correctIndex
    ).length;

    const quizTotalCount = QUIZ_52_QUESTIONS.length; // 52
    const quizAnsweredCount = QUIZ_52_QUESTIONS.filter(
      (q) => state.quizResults[q.id] !== undefined
    ).length;
    const quizCorrectCount = QUIZ_52_QUESTIONS.filter(
      (q) => state.quizResults[q.id]?.correct
    ).length;

    // Ôn tập tổng hợp theo thang điểm 50
    const quizPoints = Math.min(
      50,
      Math.round(((quizCorrectCount / quizTotalCount) * 50) * 10) / 10
    );

    const rawTotal = diligencePoints + quizPoints;
    const totalScore = Math.min(100, Math.round(rawTotal * 10) / 10);
    const scale10 = (totalScore / 10).toFixed(1).replace('.', ',');

    return {
      diligencePoints,
      diligenceCompletedCount,
      diligenceTotalCount: DILIGENCE_CHECKPOINTS.length,
      triThucDiligencePoints: triThuc.points,
      triThucCompleted: triThuc.completed,
      readingDiligencePoints: vanBan.points,
      readingCompleted: vanBan.completed,
      practiceDiligencePoints: tiengViet.points,
      practiceCompleted: tiengViet.completed,
      poemDiligencePoints: tapLamTho.points,
      poemCompleted: tapLamTho.completed,
      practiceCorrectCount,
      practiceTotalItems: allPracticeItems.length,
      quizPoints,
      quizCorrectCount,
      quizAnsweredCount,
      quizTotalCount,
      totalScore,
      scale10,
      rankLabel: getRankLabel(totalScore),
    };
  }, [state]);

  // Keep a device-local student score summary roster for CSV export
  useEffect(() => {
    if (!studentSession) return;
    const recordKey = `${studentSession.fullName.trim().toLowerCase()}__${studentSession.className
      .trim()
      .toLowerCase()}`;
    const nextRecord: StoredStudentRecord = {
      key: recordKey,
      fullName: studentSession.fullName,
      className: studentSession.className,
      diligencePoints: breakdown.diligencePoints,
      diligenceCompletedCount: breakdown.diligenceCompletedCount,
      triThucDiligencePoints: breakdown.triThucDiligencePoints,
      readingDiligencePoints: breakdown.readingDiligencePoints,
      practiceDiligencePoints: breakdown.practiceDiligencePoints,
      poemDiligencePoints: breakdown.poemDiligencePoints,
      quizCorrectCount: breakdown.quizCorrectCount,
      quizAnsweredCount: breakdown.quizAnsweredCount,
      quizPoints: breakdown.quizPoints,
      totalScore: breakdown.totalScore,
      scale10: breakdown.scale10,
      rankLabel: breakdown.rankLabel,
      updatedAt: new Date().toLocaleString('vi-VN'),
    };

    setStudentRecords((prev) => {
      const idx = prev.findIndex((r) => r.key === recordKey);
      const next = [...prev];
      if (idx >= 0) {
        next[idx] = nextRecord;
      } else {
        next.push(nextRecord);
      }
      try {
        localStorage.setItem(RECORDS_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // ignore storage errors
      }
      return next;
    });
  }, [studentSession, breakdown]);

  // Sync summarized score, goals & diligence steps to Firestore when authenticated and verified
  const syncProgressToCloud = useCallback(
    async (nextState: StudentScoreState, nextBreakdown: ScoreBreakdown) => {
      if (!user || !user.emailVerified) return;

      const goalList = Object.entries(nextState.checkedGoals)
        .filter(([, val]) => val)
        .map(([k]) => k.slice(0, 32))
        .slice(0, 10);

      const visitedList = DILIGENCE_CHECKPOINTS
        .filter((cp) => !!nextState.visitedSteps[cp.id])
        .map((cp) => cp.id.slice(0, 32))
        .slice(0, 25);

      const path = `users/${user.uid}/progress/bai4`;
      const ref = doc(db, 'users', user.uid, 'progress', 'bai4');

      const payload = {
        checkedGoals: goalList,
        visitedSteps: visitedList,
        diligencePoints: Math.min(50, Math.max(0, Math.round(nextBreakdown.diligencePoints))),
        quizCorrectCount: Math.min(52, Math.max(0, nextBreakdown.quizCorrectCount)),
        quizAnsweredCount: Math.min(52, Math.max(0, nextBreakdown.quizAnsweredCount)),
        practiceCorrectCount: Math.min(15, Math.max(0, nextBreakdown.practiceCorrectCount)),
        readingPoints: Math.min(25, Math.max(0, Math.round(nextBreakdown.readingDiligencePoints))),
        poemPoints: Math.min(20, Math.max(0, Math.round(nextBreakdown.poemDiligencePoints))),
        totalScore: Math.min(100, Math.max(0, Math.round(nextBreakdown.totalScore))),
      };

      try {
        if (!firestoreDocExists) {
          await setDoc(ref, {
            userId: user.uid,
            ...payload,
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          });
          setFirestoreDocExists(true);
        } else {
          await updateDoc(ref, {
            ...payload,
            updatedAt: serverTimestamp(),
          });
        }
      } catch (err) {
        handleFirestoreError(err, OperationType.WRITE, path);
      }

      // Sync non-PII academic summary to /studentScores/{uid} for teacher export
      if (studentSession?.fullName && studentSession?.className) {
        const scorePath = `studentScores/${user.uid}`;
        const scoreRef = doc(db, 'studentScores', user.uid);
        const scorePayload = {
          fullName: studentSession.fullName.trim().slice(0, 120),
          className: studentSession.className.trim().slice(0, 32),
          diligencePoints: Math.min(50, Math.max(0, Math.round(nextBreakdown.diligencePoints))),
          diligenceCompletedCount: Math.min(
            25,
            Math.max(0, nextBreakdown.diligenceCompletedCount)
          ),
          triThucDiligencePoints: Math.min(
            12,
            Math.max(0, Math.round(nextBreakdown.triThucDiligencePoints))
          ),
          readingDiligencePoints: Math.min(
            16,
            Math.max(0, Math.round(nextBreakdown.readingDiligencePoints))
          ),
          practiceDiligencePoints: Math.min(
            12,
            Math.max(0, Math.round(nextBreakdown.practiceDiligencePoints))
          ),
          poemDiligencePoints: Math.min(
            10,
            Math.max(0, Math.round(nextBreakdown.poemDiligencePoints))
          ),
          quizCorrectCount: Math.min(52, Math.max(0, nextBreakdown.quizCorrectCount)),
          quizAnsweredCount: Math.min(52, Math.max(0, nextBreakdown.quizAnsweredCount)),
          quizPoints: Math.min(50, Math.max(0, nextBreakdown.quizPoints)),
          totalScore: Math.min(100, Math.max(0, nextBreakdown.totalScore)),
          scale10: nextBreakdown.scale10.slice(0, 12),
          rankLabel: nextBreakdown.rankLabel.slice(0, 32),
        };

        try {
          const existingScore = await getDoc(scoreRef);
          if (!existingScore.exists()) {
            await setDoc(scoreRef, {
              userId: user.uid,
              ...scorePayload,
              createdAt: serverTimestamp(),
              updatedAt: serverTimestamp(),
            });
          } else {
            await updateDoc(scoreRef, {
              ...scorePayload,
              updatedAt: serverTimestamp(),
            });
          }
        } catch (err) {
          handleFirestoreError(err, OperationType.WRITE, scorePath);
        }
      }
    },
    [user, firestoreDocExists, studentSession]
  );

  // Sync to cloud whenever breakdown changes while authenticated
  useEffect(() => {
    if (!authReady || !user || !user.emailVerified) return;
    const timer = setTimeout(() => {
      void syncProgressToCloud(state, breakdown);
    }, 600);
    return () => clearTimeout(timer);
  }, [authReady, user, state, breakdown, syncProgressToCloud]);

  const markDiligenceStep = useCallback((stepId: DiligenceStepId) => {
    setState((prev) => {
      if (prev.visitedSteps[stepId]) return prev;
      return {
        ...prev,
        visitedSteps: { ...prev.visitedSteps, [stepId]: true },
      };
    });
  }, []);

  const toggleGoal = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      checkedGoals: { ...prev.checkedGoals, [id]: !prev.checkedGoals[id] },
      visitedSteps: { ...prev.visitedSteps, 'tt-goals': true },
    }));
  }, []);

  const setReadingAnswer = useCallback((id: string, val: string) => {
    setState((prev) => ({
      ...prev,
      readingAnswers: { ...prev.readingAnswers, [id]: val },
    }));
  }, []);

  const setWritingParagraph = useCallback((key: 'vb1' | 'vb2' | 'tv1' | 'tv2', val: string) => {
    const fieldMap: Record<'vb1' | 'vb2' | 'tv1' | 'tv2', keyof StudentScoreState> = {
      vb1: 'writingVb1',
      vb2: 'writingVb2',
      tv1: 'writingTv1',
      tv2: 'writingTv2',
    };
    setState((prev) => ({
      ...prev,
      [fieldMap[key]]: val,
    }));
  }, []);

  const setPracticeAnswer = useCallback((itemId: string, optionIdx: number) => {
    setState((prev) => ({
      ...prev,
      practiceAnswers: { ...prev.practiceAnswers, [itemId]: optionIdx },
    }));
  }, []);

  const resetPracticeSection = useCallback((itemIds: string[]) => {
    setState((prev) => {
      const next = { ...prev.practiceAnswers };
      for (const id of itemIds) delete next[id];
      return { ...prev, practiceAnswers: next };
    });
  }, []);

  const setPoemMetrics = useCallback((warmupCorrect: number, validPairs: number) => {
    setState((prev) => {
      if (prev.poemWarmupCorrect === warmupCorrect && prev.poemValidPairs === validPairs) {
        return prev;
      }
      return {
        ...prev,
        poemWarmupCorrect: Math.max(prev.poemWarmupCorrect, warmupCorrect),
        poemValidPairs: Math.max(prev.poemValidPairs, validPairs),
      };
    });
  }, []);

  const setQuizResult = useCallback((qId: string, correct: boolean, payload: unknown) => {
    setState((prev) => ({
      ...prev,
      quizResults: {
        ...prev.quizResults,
        [qId]: { correct, payload },
      },
    }));
  }, []);

  const resetQuizStage = useCallback((qIds: string[]) => {
    setState((prev) => {
      const next = { ...prev.quizResults };
      for (const id of qIds) delete next[id];
      return { ...prev, quizResults: next };
    });
  }, []);

  const resetAllQuiz = useCallback(() => {
    setState((prev) => ({ ...prev, quizResults: {} }));
  }, []);

  const clearLocalStudentRecords = useCallback(() => {
    setStudentRecords([]);
    try {
      localStorage.removeItem(RECORDS_STORAGE_KEY);
    } catch {
      // ignore storage errors
    }
  }, []);

  return (
    <ScoreContext.Provider
      value={{
        state,
        breakdown,
        studentRecords,
        markDiligenceStep,
        toggleGoal,
        setReadingAnswer,
        setWritingParagraph,
        setPracticeAnswer,
        resetPracticeSection,
        setPoemMetrics,
        setQuizResult,
        resetQuizStage,
        resetAllQuiz,
        clearLocalStudentRecords,
      }}
    >
      {children}
    </ScoreContext.Provider>
  );
}

export function useScore() {
  const ctx = useContext(ScoreContext);
  if (!ctx) {
    throw new Error('useScore must be used inside ScoreProvider');
  }
  return ctx;
}
