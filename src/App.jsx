import React, { useState } from 'react';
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
import { manifest, questionsByCourse, allQuestions } from './data/questions';

export default function App() {
  const [currentView, setCurrentView] = useState('home');
  const [selectedCourse, setSelectedCourse] = useState('tlhdc');

  // Quiz state
  const [isQuizModalOpen, setIsQuizModalOpen] = useState(false);
  const [activeQuizSession, setActiveQuizSession] = useState(null);
  const [lastQuizResult, setLastQuizResult] = useState(null);

  // Open modal with pre-selected course
  const handleOpenQuizModal = (courseId = 'tlhdc') => {
    setSelectedCourse(courseId);
    setIsQuizModalOpen(true);
  };

  // Start quiz session with user configuration
  const handleStartQuiz = (config) => {
    const courseObj = manifest.courses.find((c) => c.id === config.courseId) || manifest.courses[0];
    let pool = questionsByCourse[config.courseId] || allQuestions;

    // Filter by chapter
    if (config.chapterId !== 'all') {
      pool = pool.filter((q) => String(q.chapterId) === String(config.chapterId));
    }

    // Filter by level
    if (config.level !== 'all') {
      const levelFiltered = pool.filter((q) => q.level === config.level);
      if (levelFiltered.length > 0) {
        pool = levelFiltered;
      }
    }

    // Shuffle pool
    const shuffled = [...pool].sort(() => Math.random() - 0.5);
    const selectedQuestions = shuffled.slice(0, Math.min(config.count, shuffled.length));

    setActiveQuizSession({
      config,
      courseTitle: courseObj.name,
      questions: selectedQuestions
    });
    setLastQuizResult(null);
    setCurrentView('active-quiz');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Submit quiz & save to personal history
  const handleSubmitQuiz = (resultData) => {
    const totalQ = resultData.questions.length;
    let correct = 0;
    resultData.questions.forEach((q) => {
      if (resultData.userAnswers[q.id] === q.correctAnswer) {
        correct++;
      }
    });
    const scoreVal = Number(((correct / totalQ) * 10).toFixed(1));

    // Save to localStorage history
    try {
      const existingHistory = JSON.parse(localStorage.getItem('htt_quiz_history') || '[]');
      const newEntry = {
        id: `SESSION-${Date.now()}`,
        courseId: activeQuizSession?.config?.courseId,
        courseTitle: activeQuizSession?.courseTitle,
        chapterInfo:
          activeQuizSession?.config?.chapterId === 'all'
            ? 'Tổng hợp môn học'
            : `Chương ${activeQuizSession?.config?.chapterId}`,
        score: scoreVal,
        correctCount: correct,
        totalQuestions: totalQ,
        timeSpentSeconds: resultData.timeSpentSeconds,
        submittedAt: resultData.submittedAt
      };
      localStorage.setItem('htt_quiz_history', JSON.stringify([newEntry, ...existingHistory]));
    } catch (e) {
      console.error('Failed to save history entry:', e);
    }

    setLastQuizResult(resultData);
    setActiveQuizSession(null);
    setCurrentView('quiz-result');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleRetrySameQuiz = () => {
    if (lastQuizResult) {
      handleStartQuiz(lastQuizResult.sessionConfig);
    } else {
      handleOpenQuizModal(selectedCourse);
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-[#FAF7FD]">
      {/* Universal Top Navigation */}
      <Navbar
        currentView={currentView}
        setCurrentView={(view) => {
          // If navigating away from an ongoing quiz, prompt or reset
          if (currentView === 'active-quiz') {
            if (!window.confirm('Bạn đang có bài làm dở dang. Rời khỏi trang này sẽ hủy bài làm hiện tại?')) {
              return;
            }
            setActiveQuizSession(null);
          }
          setCurrentView(view);
        }}
        selectedCourse={selectedCourse}
        setSelectedCourse={setSelectedCourse}
      />

      {/* Main Content Area */}
      <main className="flex-1">
        {currentView === 'home' && (
          <HomePage
            onOpenQuizModal={handleOpenQuizModal}
            onSelectCourse={(courseId) => {
              setSelectedCourse(courseId);
              setCurrentView('course');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onNavigate={(view) => {
              setCurrentView(view);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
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

        {currentView === 'quiz' && (
          <div className="py-12 text-center">
            {/* Quick launcher */}
            {handleOpenQuizModal(selectedCourse)}
          </div>
        )}

        {currentView === 'active-quiz' && activeQuizSession && (
          <QuizEngine
            quizSession={activeQuizSession}
            onSubmitQuiz={handleSubmitQuiz}
            onCancelQuiz={() => {
              if (window.confirm('Bạn có chắc chắn muốn hủy bài thi này không?')) {
                setActiveQuizSession(null);
                setCurrentView('home');
              }
            }}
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
          <HistoryView
            onStartQuizWithConfig={handleStartQuiz}
            onGoHome={() => setCurrentView('home')}
          />
        )}

        {currentView === 'admin' && (
          <AdminPortal onGoHome={() => setCurrentView('home')} />
        )}
      </main>

      {/* Global Quiz Setup Modal */}
      <QuizSetupModal
        isOpen={isQuizModalOpen}
        onClose={() => {
          setIsQuizModalOpen(false);
          if (currentView === 'quiz') {
            setCurrentView('home');
          }
        }}
        onStartQuiz={handleStartQuiz}
        defaultCourseId={selectedCourse}
      />

      {/* Universal Footer */}
      <Footer
        setCurrentView={(view) => {
          if (currentView === 'active-quiz') {
            if (!window.confirm('Bạn đang có bài làm dở dang. Rời khỏi trang này sẽ hủy bài làm hiện tại?')) {
              return;
            }
            setActiveQuizSession(null);
          }
          setCurrentView(view);
        }}
        setSelectedCourse={setSelectedCourse}
      />
    </div>
  );
}
