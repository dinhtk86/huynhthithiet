import React, { useState, useEffect } from 'react';
import { Clock, AlertCircle, Bookmark, CheckCircle, ChevronLeft, ChevronRight, Send, AlertTriangle } from 'lucide-react';

export default function QuizEngine({ quizSession, onSubmitQuiz, onCancelQuiz }) {
  const { questions, config, courseTitle } = quizSession;

  const [currentIndex, setCurrentIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState({}); // { [questionId]: selectedOptionIndex }
  const [flaggedQuestions, setFlaggedQuestions] = useState({}); // { [questionId]: boolean }
  const [timeLeft, setTimeLeft] = useState(config.durationMinutes * 60);
  const [isSubmitConfirmOpen, setIsSubmitConfirmOpen] = useState(false);

  // Timer countdown
  useEffect(() => {
    if (config.durationMinutes <= 0) return; // Unlimited time

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          handleAutoSubmit();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [config.durationMinutes]);

  const handleAutoSubmit = () => {
    alert('Đã hết thời gian làm bài! Hệ thống đang tự động nộp bài và chấm điểm.');
    doSubmit();
  };

  const handleSelectOption = (qId, optionIdx) => {
    setUserAnswers((prev) => ({
      ...prev,
      [qId]: optionIdx
    }));
  };

  const toggleFlag = (qId) => {
    setFlaggedQuestions((prev) => ({
      ...prev,
      [qId]: !prev[qId]
    }));
  };

  const doSubmit = () => {
    // Calculate spent time
    const timeSpentSeconds =
      config.durationMinutes > 0 ? config.durationMinutes * 60 - timeLeft : 0;

    onSubmitQuiz({
      sessionConfig: config,
      questions,
      userAnswers,
      timeSpentSeconds,
      submittedAt: new Date().toISOString()
    });
  };

  const formatTime = (seconds) => {
    if (config.durationMinutes <= 0) return 'Tự do';
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const currentQ = questions[currentIndex];
  const answeredCount = Object.keys(userAnswers).length;
  const progressPercent = Math.round((answeredCount / questions.length) * 100);

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      {/* Top Bar: Course Title, Progress, Timer */}
      <div className="glass-purple p-5 rounded-3xl shadow-3d-md border border-purple-200/80 mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-purple-100 text-purple-800 uppercase tracking-wider">
            Đề Luyện Thi
          </span>
          <h2 className="text-xl font-heading font-black text-purple-950 mt-1">
            {courseTitle}
          </h2>
          <div className="text-xs text-slate-500 mt-0.5">
            Phạm vi: {config.chapterId === 'all' ? 'Toàn bộ chương trình môn học' : `Chương ${config.chapterId}`}
          </div>
        </div>

        {/* Timer & Stats */}
        <div className="flex items-center space-x-6">
          {/* Progress */}
          <div className="hidden sm:block text-right">
            <div className="text-xs font-bold text-slate-600">
              Tiến độ: <span className="text-purple-primary font-black">{answeredCount}/{questions.length}</span>
            </div>
            <div className="w-32 h-2.5 bg-purple-100 rounded-full mt-1 overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-purple-primary to-purple-bright rounded-full transition-all duration-300"
                style={{ width: `${progressPercent}%` }}
              ></div>
            </div>
          </div>

          {/* Countdown Clock */}
          <div
            className={`flex items-center space-x-2 px-4 py-2.5 rounded-2xl border font-mono font-bold text-lg shadow-sm ${
              timeLeft < 120 && config.durationMinutes > 0
                ? 'bg-rose-50 border-rose-300 text-rose-600 animate-pulse'
                : 'bg-purple-50 border-purple-200 text-purple-900'
            }`}
          >
            <Clock className="w-5 h-5 text-purple-primary" />
            <span>{formatTime(timeLeft)}</span>
          </div>

          {/* Submit Button */}
          <button
            onClick={() => setIsSubmitConfirmOpen(true)}
            className="px-5 py-2.5 rounded-xl text-sm font-bold bg-purple-primary text-white btn-3d shadow-3d-sm flex items-center space-x-1.5"
          >
            <Send className="w-4 h-4" />
            <span>Nộp bài</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Main Question Arena (Left 3 cols) */}
        <div className="lg:col-span-3 space-y-6">
          <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-3d-md border border-purple-100/90 relative">
            {/* Question Header */}
            <div className="flex items-center justify-between pb-4 border-b border-purple-100">
              <div className="flex items-center space-x-2 flex-wrap gap-y-1">
                <span className="text-sm font-black text-white bg-purple-primary px-3 py-1 rounded-xl">
                  Câu {currentIndex + 1} / {questions.length}
                </span>
                <span className="text-xs font-bold text-purple-800 bg-purple-100 px-2.5 py-1 rounded-lg">
                  {currentQ.level}
                </span>
                <span className="text-xs text-slate-500 font-medium">
                  {currentQ.chapterTitle}
                </span>
              </div>

              {/* Bookmark / Flag */}
              <button
                onClick={() => toggleFlag(currentQ.id)}
                className={`p-2 rounded-xl text-xs font-bold flex items-center space-x-1 transition-all ${
                  flaggedQuestions[currentQ.id]
                    ? 'bg-amber-100 text-amber-800 ring-1 ring-amber-400'
                    : 'text-slate-400 hover:text-amber-600 hover:bg-slate-100'
                }`}
                title="Đánh dấu câu hỏi cần xem lại"
              >
                <Bookmark className={`w-4 h-4 ${flaggedQuestions[currentQ.id] ? 'fill-amber-500 text-amber-500' : ''}`} />
                <span className="hidden sm:inline">
                  {flaggedQuestions[currentQ.id] ? 'Đã đánh dấu' : 'Xem lại sau'}
                </span>
              </button>
            </div>

            {/* Question Content */}
            <div className="py-6">
              <p className="text-lg sm:text-xl font-heading font-bold text-slate-800 leading-relaxed">
                {currentQ.question}
              </p>
            </div>

            {/* 4 Choices */}
            <div className="space-y-3.5">
              {currentQ.options.map((opt, optIdx) => {
                const isSelected = userAnswers[currentQ.id] === optIdx;
                const optLetter = String.fromCharCode(65 + optIdx); // A, B, C, D

                return (
                  <button
                    key={optIdx}
                    type="button"
                    onClick={() => handleSelectOption(currentQ.id, optIdx)}
                    className={`w-full text-left p-4 sm:p-5 rounded-2xl border transition-all flex items-start space-x-3.5 group min-h-[52px] ${
                      isSelected
                        ? 'bg-purple-100/90 border-purple-primary ring-2 ring-purple-300 shadow-3d-sm'
                        : 'border-slate-200 hover:border-purple-300 hover:bg-purple-50/50 bg-white'
                    }`}
                  >
                    <span
                      className={`w-8 h-8 rounded-xl font-heading font-black text-sm flex items-center justify-center flex-shrink-0 transition-all ${
                        isSelected
                          ? 'bg-purple-primary text-white shadow-sm'
                          : 'bg-purple-100 text-purple-800 group-hover:bg-purple-200'
                      }`}
                    >
                      {optLetter}
                    </span>
                    <span className="text-base text-slate-800 leading-relaxed pt-0.5 font-medium">
                      {opt}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Navigation buttons */}
            <div className="flex items-center justify-between pt-8 mt-6 border-t border-purple-100">
              <button
                disabled={currentIndex === 0}
                onClick={() => setCurrentIndex((prev) => Math.max(0, prev - 1))}
                className="px-4 py-2.5 rounded-xl text-sm font-bold border border-purple-200 text-purple-900 hover:bg-purple-50 disabled:opacity-40 disabled:pointer-events-none flex items-center space-x-1"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>Câu trước</span>
              </button>

              <button
                disabled={currentIndex === questions.length - 1}
                onClick={() => setCurrentIndex((prev) => Math.min(questions.length - 1, prev + 1))}
                className="px-5 py-2.5 rounded-xl text-sm font-bold bg-purple-primary text-white btn-3d shadow-3d-sm disabled:opacity-40 disabled:pointer-events-none flex items-center space-x-1"
              >
                <span>Câu tiếp theo</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Matrix Navigator & Summary (Right 1 col) */}
        <div className="lg:col-span-1 space-y-4">
          <div className="bg-white rounded-3xl p-5 shadow-3d-md border border-purple-100 sticky top-28">
            <h4 className="text-sm font-heading font-black text-purple-950 pb-3 border-b border-purple-100 flex items-center justify-between">
              <span>Bảng Câu Hỏi</span>
              <span className="text-xs font-bold text-purple-primary">
                {answeredCount}/{questions.length}
              </span>
            </h4>

            {/* Legends */}
            <div className="flex items-center justify-between text-[11px] py-2.5 text-slate-500 border-b border-purple-50">
              <span className="flex items-center space-x-1">
                <span className="w-3 h-3 rounded-md bg-purple-primary inline-block"></span>
                <span>Đã làm</span>
              </span>
              <span className="flex items-center space-x-1">
                <span className="w-3 h-3 rounded-md bg-amber-400 inline-block"></span>
                <span>Xem lại</span>
              </span>
              <span className="flex items-center space-x-1">
                <span className="w-3 h-3 rounded-md bg-slate-100 border border-slate-300 inline-block"></span>
                <span>Chưa làm</span>
              </span>
            </div>

            {/* Questions Grid */}
            <div className="grid grid-cols-5 gap-2 max-h-[380px] overflow-y-auto py-3 pr-1">
              {questions.map((q, idx) => {
                const isAnswered = userAnswers[q.id] !== undefined;
                const isFlagged = flaggedQuestions[q.id];
                const isCurrent = idx === currentIndex;

                let btnStyle = 'bg-slate-50 text-slate-700 border border-slate-200 hover:bg-purple-50';
                if (isAnswered) {
                  btnStyle = 'bg-purple-primary text-white border-purple-primary font-bold shadow-xs';
                }
                if (isFlagged) {
                  btnStyle = 'bg-amber-400 text-purple-950 font-bold border-amber-500';
                }
                if (isCurrent) {
                  btnStyle += ' ring-2 ring-purple-bright ring-offset-2 scale-105';
                }

                return (
                  <button
                    key={q.id}
                    onClick={() => setCurrentIndex(idx)}
                    className={`h-9 rounded-xl text-xs font-bold transition-all flex items-center justify-center ${btnStyle}`}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </div>

            {/* Finish Button */}
            <div className="pt-3 border-t border-purple-100">
              <button
                onClick={() => setIsSubmitConfirmOpen(true)}
                className="w-full py-3 rounded-xl text-sm font-bold bg-gradient-to-r from-purple-primary to-purple-royal text-white btn-3d shadow-3d-sm"
              >
                Nộp Bài Thi
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Confirmation Modal before Submit */}
      {isSubmitConfirmOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-purple-950/60 backdrop-blur-sm animate-fadeIn">
          <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-md w-full shadow-3d-lg border border-purple-200 text-center">
            <div className="w-14 h-14 rounded-2xl bg-purple-100 text-purple-primary mx-auto flex items-center justify-center mb-4">
              <AlertCircle className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-heading font-black text-purple-950">
              Xác Nhận Nộp Bài?
            </h3>
            <p className="text-sm text-slate-600 mt-2">
              Bạn đã hoàn thành <span className="font-bold text-purple-primary">{answeredCount}</span> trên tổng số{' '}
              <span className="font-bold">{questions.length}</span> câu hỏi.
            </p>

            {answeredCount < questions.length && (
              <div className="mt-3 p-3 bg-amber-50 border border-amber-200 rounded-xl text-xs text-amber-800 text-left flex items-start space-x-2">
                <AlertTriangle className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" />
                <span>
                  Lưu ý: Còn <span className="font-bold">{questions.length - answeredCount} câu</span> chưa được trả lời. Bạn có muốn nộp ngay không?
                </span>
              </div>
            )}

            <div className="mt-6 flex space-x-3">
              <button
                onClick={() => setIsSubmitConfirmOpen(false)}
                className="flex-1 py-2.5 rounded-xl border border-slate-300 font-bold text-slate-700 hover:bg-slate-100 transition-colors"
              >
                Làm tiếp
              </button>
              <button
                onClick={doSubmit}
                className="flex-1 py-2.5 rounded-xl bg-purple-primary text-white font-bold btn-3d shadow-3d-sm transition-all"
              >
                Nộp ngay
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
