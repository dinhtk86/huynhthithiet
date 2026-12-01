import React, { useState, useEffect, useCallback } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import LearningHubPage from './pages/LearningHubPage';
import SubjectDetailPage from './pages/SubjectDetailPage';
import AdminPortal from './pages/AdminPortal';
import QuizSetupModal from './components/QuizSetupModal';
import QuizEngine from './components/QuizEngine';
import QuizResult from './components/QuizResult';
import HistoryView from './components/HistoryView';
import { manifest, questionsByCourse } from './data/questions';
import {
  generateChapterReview,
  generateMockExam,
  gradeExam
} from './utils/examGenerator';

const ACTIVE_SESSION_KEY = 'htt_active_quiz_session';
const HISTORY_STORAGE_KEY = 'htt_quiz_history';

export default function App() {
  const [currentView, setCurrentView] = useState('home');
  const [selectedCourse, setSelectedCourse] = useState('tlhdc');

  // Trạng thái hộp thoại chọn hình thức làm bài
  const [isQuizModalOpen, setIsQuizModalOpen] = useState(false);
  const [quizModalDefaults, setQuizModalDefaults] = useState({
    courseId: 'tlhdc',
    mode: 'chapter',
    chapterId: null
  });
  const [isStartingQuiz, setIsStartingQuiz] = useState(false);
  const [quizStartError, setQuizStartError] = useState('');

  // Trạng thái phiên làm bài và kết quả
  const [activeQuizSession, setActiveQuizSession] = useState(null);
  const [lastQuizResult, setLastQuizResult] = useState(null);

  const persistActiveSession = useCallback((sessionObj) => {
    try {
      if (!sessionObj) {
        localStorage.removeItem(ACTIVE_SESSION_KEY);
      } else {
        localStorage.setItem(ACTIVE_SESSION_KEY, JSON.stringify(sessionObj));
      }
    } catch (e) {
      console.error('Không thể lưu phiên làm bài:', e);
    }
  }, []);

  const finalizeAndSubmitQuiz = useCallback(
    async (resultData) => {
      const mode = resultData.sessionConfig?.mode || (resultData.questions.length === 20 ? 'chapter' : 'mock');
      const graded = gradeExam(resultData.questions, resultData.userAnswers, mode);

      let finalTimeSpent = resultData.timeSpentSeconds;
      let finalSubmittedAt = resultData.submittedAt || new Date().toISOString();

      // Chốt bài thi với máy chủ Cloudflare Pages Functions + D1
      try {
        const resp = await fetch('/api/quiz/submit', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            sessionId: resultData.sessionId,
            courseId: resultData.sessionConfig?.courseId,
            chapterId: resultData.sessionConfig?.chapterId,
            mode,
            answers: resultData.userAnswers,
            score100: graded.score100,
            correctCount: graded.correctCount,
            wrongCount: graded.wrongCount,
            unansweredCount: graded.unansweredCount,
            totalQuestions: graded.totalQuestions,
            autoSubmitted: Boolean(resultData.autoSubmitted)
          })
        });
        if (resp.ok) {
          const serverData = await resp.json();
          if (typeof serverData.timeSpentSeconds === 'number' && serverData.timeSpentSeconds > 0) {
            finalTimeSpent = serverData.timeSpentSeconds;
          }
          if (serverData.submittedAt) {
            finalSubmittedAt = serverData.submittedAt;
          }
        }
      } catch {
        // Giữ kết quả chấm cục bộ khi mất mạng tạm thời
      }

      // Lưu lịch sử cá nhân cục bộ (bảo mật riêng tư, không công khai)
      try {
        const existingHistory = JSON.parse(localStorage.getItem(HISTORY_STORAGE_KEY) || '[]');
        const newEntry = {
          id: resultData.sessionId || `SESSION-${Date.now()}`,
          mode,
          courseId: resultData.sessionConfig?.courseId,
          courseTitle: resultData.courseTitle,
          chapterInfo:
            mode === 'mock'
              ? 'Thi thử toàn bộ môn học'
              : resultData.chapterTitle || `Chương ${resultData.sessionConfig?.chapterId}`,
          score100: graded.score100,
          pointsPerQuestion: graded.pointsPerQuestion,
          correctCount: graded.correctCount,
          wrongCount: graded.wrongCount,
          unansweredCount: graded.unansweredCount,
          totalQuestions: graded.totalQuestions,
          timeSpentSeconds: finalTimeSpent,
          autoSubmitted: Boolean(resultData.autoSubmitted),
          submittedAt: finalSubmittedAt
        };
        localStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify([newEntry, ...existingHistory]));
      } catch (e) {
        console.error('Không thể lưu lịch sử làm bài:', e);
      }

      persistActiveSession(null);
      setLastQuizResult({
        ...resultData,
        timeSpentSeconds: finalTimeSpent,
        submittedAt: finalSubmittedAt
      });
      setActiveQuizSession(null);
      setCurrentView('quiz-result');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [persistActiveSession]
  );

  // Khôi phục phiên thi dang dở khi tải lại trang và đối chiếu thời hạn từ máy chủ
  useEffect(() => {
    let isCancelled = false;

    const restoreActiveSession = async () => {
      try {
        const raw = localStorage.getItem(ACTIVE_SESSION_KEY);
        if (!raw) return;
        const saved = JSON.parse(raw);
        if (!saved || !Array.isArray(saved.questions) || saved.questions.length === 0) {
          localStorage.removeItem(ACTIVE_SESSION_KEY);
          return;
        }

        let expiresAt = saved.expiresAt;
        let serverOffsetMs = saved.serverOffsetMs || 0;
        let initialAnswers = saved.initialAnswers || {};
        let isExpired = false;

        if (saved.sessionId) {
          try {
            const resp = await fetch(`/api/quiz/session?id=${encodeURIComponent(saved.sessionId)}`);
            if (resp.ok) {
              const data = await resp.json();
              if (data.success && data.serverManaged) {
                serverOffsetMs = data.serverNow - Date.now();
                if (data.expiresAt) expiresAt = data.expiresAt;
                if (data.answers && Object.keys(data.answers).length > Object.keys(initialAnswers).length) {
                  initialAnswers = { ...data.answers, ...initialAnswers };
                }
                if (data.expired || data.status === 'expired' || data.status === 'submitted' || data.remainingSeconds <= 0) {
                  isExpired = true;
                }
              }
            }
          } catch {
            // Tiếp tục kiểm tra bằng mốc expiresAt đã lưu từ máy chủ
          }
        }

        const remainingSec = Math.max(0, Math.ceil((expiresAt - (Date.now() + serverOffsetMs)) / 1000));
        if (isCancelled) return;

        if (isExpired || remainingSec <= 0) {
          const totalDurationSec = (saved.config?.durationMinutes || 45) * 60;
          await finalizeAndSubmitQuiz({
            sessionId: saved.sessionId,
            sessionConfig: saved.config,
            courseTitle: saved.courseTitle,
            chapterTitle: saved.chapterTitle,
            questions: saved.questions,
            userAnswers: initialAnswers,
            timeSpentSeconds: totalDurationSec,
            autoSubmitted: true,
            submittedAt: new Date().toISOString()
          });
          return;
        }

        const restored = {
          ...saved,
          expiresAt,
          serverOffsetMs,
          initialAnswers
        };
        persistActiveSession(restored);
        setActiveQuizSession(restored);
        setCurrentView('active-quiz');
      } catch {
        localStorage.removeItem(ACTIVE_SESSION_KEY);
      }
    };

    restoreActiveSession();
    return () => {
      isCancelled = true;
    };
  }, [finalizeAndSubmitQuiz, persistActiveSession]);

  const handleOpenQuizModal = useCallback(
    (courseId = 'tlhdc', mode = 'chapter', chapterId = null) => {
      setSelectedCourse(courseId || 'tlhdc');
      setQuizModalDefaults({
        courseId: courseId || 'tlhdc',
        mode: mode || 'chapter',
        chapterId: chapterId ? String(chapterId) : null
      });
      setQuizStartError('');
      setIsQuizModalOpen(true);
    },
    []
  );

  // Khởi tạo phiên làm bài mới (20 câu/45 phút theo chương hoặc 40 câu/60 phút thi thử)
  const handleStartQuiz = async (config) => {
    setQuizStartError('');
    setIsStartingQuiz(true);

    try {
      const courseObj = manifest.courses.find((c) => c.id === config.courseId) || manifest.courses[0];
      const coursePool = questionsByCourse[config.courseId] || [];
      const mode = config.mode === 'mock' ? 'mock' : 'chapter';

      const generated =
        mode === 'chapter'
          ? generateChapterReview(coursePool, config.chapterId)
          : generateMockExam(coursePool, courseObj.chapters);

      if (!generated.ok) {
        setQuizStartError(generated.error);
        setIsStartingQuiz(false);
        return;
      }

      const chapterObj =
        mode === 'chapter'
          ? courseObj.chapters.find((c) => String(c.id) === String(config.chapterId))
          : null;

      const durationMinutes = generated.durationMinutes;
      const durationSeconds = durationMinutes * 60;
      const questionIds = generated.questions.map((q) => q.id);

      let sessionId = `LOCAL-${Date.now()}`;
      let startedAt = Date.now();
      let expiresAt = startedAt + durationSeconds * 1000;
      let serverOffsetMs = 0;

      // Đăng ký phiên thi trên máy chủ Cloudflare Pages Functions + D1
      try {
        const resp = await fetch('/api/quiz/start', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            mode,
            courseId: config.courseId,
            chapterId: mode === 'chapter' ? String(config.chapterId) : 'all',
            questionIds
          })
        });

        const data = await resp.json();
        if (!resp.ok || !data.success) {
          setQuizStartError(data.error || 'Không thể khởi tạo phiên làm bài trên máy chủ.');
          setIsStartingQuiz(false);
          return;
        }

        sessionId = data.sessionId;
        startedAt = data.startedAt;
        expiresAt = data.expiresAt;
        serverOffsetMs = data.serverNow - Date.now();
      } catch {
        // Trường hợp chạy xem trước không có API server cục bộ
      }

      const newSession = {
        sessionId,
        config: {
          mode,
          courseId: config.courseId,
          chapterId: mode === 'chapter' ? String(config.chapterId) : 'all',
          count: generated.questions.length,
          durationMinutes,
          pointsPerQuestion: generated.pointsPerQuestion
        },
        courseTitle: courseObj.name,
        chapterTitle: chapterObj ? chapterObj.name : 'Toàn bộ chương trình môn học',
        questions: generated.questions,
        startedAt,
        expiresAt,
        serverOffsetMs,
        initialAnswers: {}
      };

      persistActiveSession(newSession);
      setActiveQuizSession(newSession);
      setLastQuizResult(null);
      setIsQuizModalOpen(false);
      setCurrentView('active-quiz');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } finally {
      setIsStartingQuiz(false);
    }
  };

  const handleAnswersChange = useCallback(
    (updatedAnswers) => {
      setActiveQuizSession((prev) => {
        if (!prev) return prev;
        const next = { ...prev, initialAnswers: updatedAnswers };
        persistActiveSession(next);
        return next;
      });
    },
    [persistActiveSession]
  );

  const handleSyncServerSession = useCallback(
    ({ serverOffsetMs, expiresAt }) => {
      setActiveQuizSession((prev) => {
        if (!prev) return prev;
        const next = { ...prev, serverOffsetMs, expiresAt };
        persistActiveSession(next);
        return next;
      });
    },
    [persistActiveSession]
  );

  const handleRetrySameQuiz = () => {
    if (lastQuizResult?.sessionConfig) {
      const cfg = lastQuizResult.sessionConfig;
      handleOpenQuizModal(
        cfg.courseId,
        cfg.mode || (lastQuizResult.questions.length === 20 ? 'chapter' : 'mock'),
        cfg.chapterId !== 'all' ? cfg.chapterId : null
      );
    } else {
      handleOpenQuizModal(selectedCourse, 'chapter', null);
    }
  };

  const handleNavigateView = (view, courseId = null) => {
    if (view === 'quiz') {
      if (currentView === 'active-quiz') {
        return;
      }
      handleOpenQuizModal(courseId || selectedCourse, 'chapter', null);
      return;
    }

    if (view === 'mock') {
      if (currentView === 'active-quiz') {
        return;
      }
      handleOpenQuizModal(courseId || selectedCourse, 'mock', null);
      return;
    }

    if (currentView === 'active-quiz') {
      const confirmed = window.confirm(
        'Bạn đang trong thời gian làm bài. Đồng hồ máy chủ vẫn tiếp tục chạy nếu bạn rời đi. Bạn có muốn rời trang làm bài không?'
      );
      if (!confirmed) return;
    }

    if (courseId) {
      setSelectedCourse(courseId);
    }
    setCurrentView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="flex flex-col min-h-screen bg-[#FAF7FD]">
      {/* Thanh điều hướng trên cùng */}
      <Navbar
        currentView={currentView}
        setCurrentView={handleNavigateView}
        selectedCourse={selectedCourse}
        setSelectedCourse={setSelectedCourse}
        hasActiveQuiz={Boolean(activeQuizSession)}
        onResumeQuiz={() => setCurrentView('active-quiz')}
      />

      {/* Nội dung chính */}
      <main className="flex-1">
        {currentView === 'home' && (
          <HomePage
            onOpenQuizModal={handleOpenQuizModal}
            onSelectCourse={(courseId) => {
              setSelectedCourse(courseId);
              setCurrentView('course');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onNavigate={handleNavigateView}
          />
        )}

        {currentView === 'learning' && (
          <LearningHubPage
            onSelectCourse={(courseId) => {
              setSelectedCourse(courseId);
              setCurrentView('course');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onOpenQuizModal={handleOpenQuizModal}
          />
        )}

        {currentView === 'course' && (
          <SubjectDetailPage
            courseId={selectedCourse}
            onBack={() => {
              setCurrentView('learning');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onOpenQuizModal={handleOpenQuizModal}
          />
        )}

        {currentView === 'active-quiz' && activeQuizSession && (
          <QuizEngine
            quizSession={activeQuizSession}
            onAnswersChange={handleAnswersChange}
            onSyncServerSession={handleSyncServerSession}
            onSubmitQuiz={finalizeAndSubmitQuiz}
          />
        )}

        {currentView === 'quiz-result' && lastQuizResult && (
          <QuizResult
            resultData={lastQuizResult}
            onRetry={handleRetrySameQuiz}
            onGoHome={() => setCurrentView('home')}
          />
        )}

        {currentView === 'history' && (
          <HistoryView onGoHome={() => handleOpenQuizModal(selectedCourse, 'chapter', null)} />
        )}

        {currentView === 'admin' && (
          <AdminPortal onGoHome={() => setCurrentView('home')} />
        )}
      </main>

      {/* Hộp thoại cấu hình Ôn tập theo chương (20 câu/45 phút) và Thi thử (40 câu/60 phút) */}
      <QuizSetupModal
        isOpen={isQuizModalOpen}
        onClose={() => {
          setIsQuizModalOpen(false);
          setQuizStartError('');
        }}
        onStartQuiz={handleStartQuiz}
        defaultCourseId={quizModalDefaults.courseId}
        defaultMode={quizModalDefaults.mode}
        defaultChapterId={quizModalDefaults.chapterId}
        isStarting={isStartingQuiz}
        startError={quizStartError}
      />

      {/* Chân trang */}
      <Footer
        setCurrentView={handleNavigateView}
        setSelectedCourse={setSelectedCourse}
      />
    </div>
  );
}
