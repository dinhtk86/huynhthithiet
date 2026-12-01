import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  Clock,
  AlertCircle,
  Bookmark,
  Send,
  AlertTriangle,
  ListChecks,
  X,
  CheckCircle2,
  Circle
} from 'lucide-react';

export default function QuizEngine({
  quizSession,
  onAnswersChange,
  onSyncServerSession,
  onSubmitQuiz
}) {
  const {
    sessionId,
    questions,
    config,
    courseTitle,
    chapterTitle,
    expiresAt,
    serverOffsetMs = 0,
    initialAnswers = {}
  } = quizSession;

  const [userAnswers, setUserAnswers] = useState(initialAnswers);
  const [flaggedQuestions, setFlaggedQuestions] = useState({});
  const [isSubmitConfirmOpen, setIsSubmitConfirmOpen] = useState(false);
  const [isMobileMapOpen, setIsMobileMapOpen] = useState(false);
  const [serverSyncWarning, setServerSyncWarning] = useState('');

  const hasSubmittedRef = useRef(false);
  const answersRef = useRef(userAnswers);
  const offsetRef = useRef(serverOffsetMs);
  const expiresAtRef = useRef(expiresAt);

  useEffect(() => {
    answersRef.current = userAnswers;
  }, [userAnswers]);

  useEffect(() => {
    offsetRef.current = serverOffsetMs;
  }, [serverOffsetMs]);

  useEffect(() => {
    expiresAtRef.current = expiresAt;
  }, [expiresAt]);

  const computeRemainingSeconds = useCallback(() => {
    const authoritativeNow = Date.now() + offsetRef.current;
    return Math.max(0, Math.ceil((expiresAtRef.current - authoritativeNow) / 1000));
  }, []);

  const [timeLeft, setTimeLeft] = useState(() => computeRemainingSeconds());

  const triggerSubmit = useCallback(
    (autoSubmitted = false) => {
      if (hasSubmittedRef.current) return;
      hasSubmittedRef.current = true;
      setIsSubmitConfirmOpen(false);
      setIsMobileMapOpen(false);

      const totalDurationSec = config.durationMinutes * 60;
      const remaining = computeRemainingSeconds();
      const timeSpentSeconds = Math.min(totalDurationSec, Math.max(0, totalDurationSec - remaining));

      onSubmitQuiz({
        sessionId,
        sessionConfig: config,
        courseTitle,
        chapterTitle,
        questions,
        userAnswers: { ...answersRef.current },
        timeSpentSeconds,
        autoSubmitted,
        submittedAt: new Date().toISOString()
      });
    },
    [sessionId, config, courseTitle, chapterTitle, questions, computeRemainingSeconds, onSubmitQuiz]
  );

  // Đồng bộ đồng hồ thực tế từ máy chủ khi tải lại trang, quay lại tab hoặc định kỳ
  const syncWithServer = useCallback(async () => {
    if (!sessionId || hasSubmittedRef.current) return;
    try {
      const resp = await fetch(`/api/quiz/session?id=${encodeURIComponent(sessionId)}`);
      if (!resp.ok) return;
      const data = await resp.json();
      if (!data.success || !data.serverManaged) return;

      const newOffset = data.serverNow - Date.now();
      offsetRef.current = newOffset;
      if (data.expiresAt) {
        expiresAtRef.current = data.expiresAt;
      }

      if (onSyncServerSession) {
        onSyncServerSession({
          serverOffsetMs: newOffset,
          expiresAt: data.expiresAt || expiresAtRef.current
        });
      }

      const freshRemaining = Math.max(0, Number(data.remainingSeconds ?? computeRemainingSeconds()));
      setTimeLeft(freshRemaining);
      setServerSyncWarning('');

      if (data.expired || data.status === 'expired' || data.status === 'submitted' || freshRemaining <= 0) {
        triggerSubmit(true);
      }
    } catch {
      setServerSyncWarning('Mất kết nối tạm thời, đồng hồ vẫn tiếp tục tính theo mốc hết hạn đã cấp từ máy chủ.');
    }
  }, [sessionId, computeRemainingSeconds, onSyncServerSession, triggerSubmit]);

  // Bộ đếm dựa trên mốc expiresAt của máy chủ (không bị đặt lại khi tải lại trang hay chuyển tab)
  useEffect(() => {
    const tick = () => {
      const rem = computeRemainingSeconds();
      setTimeLeft(rem);
      if (rem <= 0 && !hasSubmittedRef.current) {
        triggerSubmit(true);
      }
    };

    tick();
    const timer = setInterval(tick, 1000);
    return () => clearInterval(timer);
  }, [computeRemainingSeconds, triggerSubmit]);

  // Đồng bộ lại ngay với máy chủ khi mở trang, chuyển tab quay lại hoặc focus cửa sổ
  useEffect(() => {
    syncWithServer();

    const handleVisibility = () => {
      if (document.visibilityState === 'visible') {
        const rem = computeRemainingSeconds();
        setTimeLeft(rem);
        if (rem <= 0) {
          triggerSubmit(true);
        } else {
          syncWithServer();
        }
      }
    };

    const handleFocus = () => {
      syncWithServer();
    };

    document.addEventListener('visibilitychange', handleVisibility);
    window.addEventListener('focus', handleFocus);
    const periodicSync = setInterval(syncWithServer, 30000);

    return () => {
      document.removeEventListener('visibilitychange', handleVisibility);
      window.removeEventListener('focus', handleFocus);
      clearInterval(periodicSync);
    };
  }, [syncWithServer, computeRemainingSeconds, triggerSubmit]);

  // Lưu đáp án ngay vào localStorage và đồng bộ lên máy chủ (debounce)
  const saveTimerRef = useRef(null);
  const handleSelectOption = (qId, optionIdx) => {
    if (hasSubmittedRef.current) return;
    const updated = {
      ...answersRef.current,
      [qId]: optionIdx
    };
    setUserAnswers(updated);
    answersRef.current = updated;

    if (onAnswersChange) {
      onAnswersChange(updated);
    }

    if (sessionId) {
      if (saveTimerRef.current) clearTimeout(saveTimerRef.current);
      saveTimerRef.current = setTimeout(async () => {
        try {
          const resp = await fetch('/api/quiz/session', {
            method: 'PATCH',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ sessionId, answers: updated })
          });
          if (resp.status === 409) {
            const data = await resp.json().catch(() => ({}));
            if (data.expired) {
              triggerSubmit(true);
            }
          }
        } catch {
          // Đã lưu an toàn trên thiết bị, sẽ đồng bộ lại khi có mạng
        }
      }, 450);
    }
  };

  useEffect(() => {
    return () => {
      if (saveTimerRef.current) clearTimeout(saveTimerRef.current);
    };
  }, []);

  const toggleFlag = (qId) => {
    setFlaggedQuestions((prev) => ({
      ...prev,
      [qId]: !prev[qId]
    }));
  };

  const scrollToQuestion = (index) => {
    const el = document.getElementById(`exam-question-${index + 1}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    setIsMobileMapOpen(false);
  };

  const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const answeredCount = Object.keys(userAnswers).length;
  const unansweredCount = questions.length - answeredCount;
  const isChapterMode = config.mode === 'chapter';
  const isTimeLow = timeLeft <= 300;

  return (
    <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-5 sm:py-8">
      {/* Thanh trạng thái cố định khi cuộn */}
      <div className="sticky top-20 z-30 glass-purple rounded-2xl sm:rounded-3xl p-3.5 sm:p-5 shadow-3d-md border border-purple-200 mb-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-purple-primary text-white">
                {isChapterMode ? 'Ôn tập theo chương · 20 câu' : 'Thi thử môn học · 40 câu'}
              </span>
              <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-purple-100 text-purple-900">
                {isChapterMode ? '5 điểm/câu · Thang 100' : '2,5 điểm/câu · Thang 100'}
              </span>
            </div>
            <h1 className="text-lg sm:text-xl font-heading font-black text-purple-950 mt-1.5 truncate">
              {courseTitle}
            </h1>
            <p className="text-xs sm:text-sm text-slate-600 truncate">
              {isChapterMode ? chapterTitle || `Chương ${config.chapterId}` : 'Toàn bộ các chương trong đề cương môn học'}
            </p>
          </div>

          <div className="flex items-center justify-between md:justify-end gap-2.5 sm:gap-4 shrink-0">
            {/* Trạng thái số câu đã chọn */}
            <div className="text-left sm:text-right">
              <div className="text-xs sm:text-sm font-bold text-slate-700">
                Đã chọn:{' '}
                <span className="text-purple-primary font-black">
                  {answeredCount}/{questions.length}
                </span>
              </div>
              <div className="text-xs text-slate-500">Chưa chọn: {unansweredCount}</div>
            </div>

            {/* Đồng hồ đếm ngược máy chủ */}
            <div
              className={`flex items-center space-x-2 px-3.5 py-2.5 rounded-xl border font-mono font-bold text-base sm:text-lg min-h-[44px] ${
                isTimeLow
                  ? 'bg-rose-50 border-rose-300 text-rose-700'
                  : 'bg-purple-50 border-purple-200 text-purple-950'
              }`}
              aria-live="polite"
              aria-label="Thời gian làm bài còn lại"
            >
              <Clock className={`w-5 h-5 ${isTimeLow ? 'text-rose-600' : 'text-purple-primary'}`} />
              <span data-testid="exam-timer">{formatTime(timeLeft)}</span>
            </div>

            {/* Nút xem danh sách câu trên mobile */}
            <button
              type="button"
              onClick={() => setIsMobileMapOpen(true)}
              className="lg:hidden min-w-[44px] min-h-[44px] px-3 rounded-xl bg-purple-100 text-purple-900 font-bold text-xs flex items-center space-x-1 border border-purple-200"
              aria-label="Mở bảng theo dõi câu hỏi"
            >
              <ListChecks className="w-4 h-4" />
              <span className="hidden sm:inline">Bảng câu</span>
            </button>

            {/* Nút Nộp bài */}
            <button
              type="button"
              onClick={() => setIsSubmitConfirmOpen(true)}
              className="px-4 sm:px-5 py-2.5 rounded-xl text-sm font-bold bg-purple-primary text-white btn-3d shadow-3d-sm flex items-center space-x-1.5 min-h-[44px]"
            >
              <Send className="w-4 h-4" />
              <span>Nộp bài</span>
            </button>
          </div>
        </div>

        {serverSyncWarning && (
          <div className="mt-2.5 text-xs text-amber-800 bg-amber-50 border border-amber-200 rounded-xl px-3 py-2">
            {serverSyncWarning}
          </div>
        )}
      </div>

      {/* Bố cục chính: Danh sách toàn bộ 20 hoặc 40 câu trên CÙNG MỘT TRANG + Bảng câu hỏi bên phải */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Cột câu hỏi: 1 cột dọc trên mobile, giữ nguyên cỡ chữ 16-18px */}
        <div className="lg:col-span-9 space-y-5" data-testid="all-questions-list">
          {questions.map((q, idx) => {
            const selectedOption = userAnswers[q.id];
            const isAnswered = selectedOption !== undefined;
            const isFlagged = Boolean(flaggedQuestions[q.id]);

            return (
              <section
                key={q.id}
                id={`exam-question-${idx + 1}`}
                data-testid={`exam-question-card-${idx + 1}`}
                className={`bg-white rounded-3xl p-5 sm:p-7 shadow-3d-sm border-2 transition-colors scroll-mt-44 ${
                  isAnswered ? 'border-purple-200' : 'border-slate-200/80'
                }`}
              >
                {/* Tiêu đề câu hỏi */}
                <div className="flex flex-wrap items-center justify-between gap-2 pb-3.5 border-b border-purple-100">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-sm font-black text-white bg-purple-primary px-3 py-1 rounded-xl">
                      Câu {idx + 1} / {questions.length}
                    </span>
                    <span className="text-xs font-bold text-purple-900 bg-purple-100 px-2.5 py-1 rounded-lg">
                      {q.level}
                    </span>
                    <span className="text-xs font-medium text-slate-600">
                      {q.chapterTitle}
                    </span>
                  </div>

                  <div className="flex items-center space-x-2">
                    {isAnswered ? (
                      <span className="inline-flex items-center space-x-1 text-xs font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded-lg">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>Đã chọn</span>
                      </span>
                    ) : (
                      <span className="inline-flex items-center space-x-1 text-xs font-semibold text-slate-500 bg-slate-100 px-2.5 py-1 rounded-lg">
                        <Circle className="w-3.5 h-3.5" />
                        <span>Chưa chọn</span>
                      </span>
                    )}

                    <button
                      type="button"
                      onClick={() => toggleFlag(q.id)}
                      className={`min-h-[36px] px-2.5 py-1 rounded-lg text-xs font-bold flex items-center space-x-1 transition-colors ${
                        isFlagged
                          ? 'bg-amber-100 text-amber-900 border border-amber-300'
                          : 'text-slate-500 hover:bg-slate-100 border border-transparent'
                      }`}
                      title="Đánh dấu xem lại"
                    >
                      <Bookmark className={`w-3.5 h-3.5 ${isFlagged ? 'fill-amber-500 text-amber-600' : ''}`} />
                      <span className="hidden sm:inline">{isFlagged ? 'Đã đánh dấu' : 'Đánh dấu'}</span>
                    </button>
                  </div>
                </div>

                {/* Nội dung câu hỏi: 16-18px, không thu nhỏ chữ trên mobile */}
                <p className="text-base sm:text-[18px] font-heading font-bold text-slate-900 leading-[1.6] my-4">
                  {q.question}
                </p>

                {/* 4 phương án A, B, C, D - 1 cột dọc rõ ràng */}
                <div className="space-y-3" role="radiogroup" aria-label={`Phương án cho câu ${idx + 1}`}>
                  {q.options.map((opt, optIdx) => {
                    const isSelected = selectedOption === optIdx;
                    const optLetter = String.fromCharCode(65 + optIdx);

                    return (
                      <button
                        key={optIdx}
                        type="button"
                        role="radio"
                        aria-checked={isSelected}
                        onClick={() => handleSelectOption(q.id, optIdx)}
                        className={`w-full text-left p-4 rounded-2xl border-2 transition-all flex items-start space-x-3.5 min-h-[52px] ${
                          isSelected
                            ? 'bg-purple-50 border-purple-primary ring-2 ring-purple-200 shadow-xs'
                            : 'bg-white border-slate-200 hover:border-purple-300 hover:bg-purple-50/40'
                        }`}
                      >
                        <span
                          className={`w-8 h-8 rounded-xl font-heading font-black text-sm flex items-center justify-center shrink-0 mt-0.5 ${
                            isSelected
                              ? 'bg-purple-primary text-white'
                              : 'bg-purple-100 text-purple-900'
                          }`}
                        >
                          {optLetter}
                        </span>
                        <span className="text-base text-slate-900 leading-[1.6] font-medium">
                          {opt}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </section>
            );
          })}

          {/* Nút nộp bài cuối trang */}
          <div className="bg-white rounded-3xl p-6 border border-purple-200 shadow-3d-sm flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="text-sm text-slate-700">
              Bạn đã chọn <strong className="text-purple-primary">{answeredCount}/{questions.length}</strong> câu hỏi.
              {unansweredCount > 0 && (
                <span className="text-amber-700 font-semibold"> Còn {unansweredCount} câu chưa chọn.</span>
              )}
            </div>
            <button
              type="button"
              onClick={() => setIsSubmitConfirmOpen(true)}
              className="w-full sm:w-auto px-8 py-3.5 rounded-2xl text-base font-bold bg-gradient-to-r from-purple-primary to-purple-royal text-white btn-3d shadow-3d-md flex items-center justify-center space-x-2 min-h-[48px]"
            >
              <Send className="w-5 h-5" />
              <span>Nộp Bài và Chấm Điểm</span>
            </button>
          </div>
        </div>

        {/* Cột phải Desktop: Bảng trạng thái câu hỏi cố định */}
        <aside className="hidden lg:block lg:col-span-3">
          <div className="bg-white rounded-3xl p-5 shadow-3d-md border border-purple-100 sticky top-48 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-purple-100">
              <h2 className="text-sm font-heading font-black text-purple-950">
                Bảng Theo Dõi Câu Hỏi
              </h2>
              <span className="text-xs font-bold text-purple-primary">
                {answeredCount}/{questions.length}
              </span>
            </div>

            <div className="flex items-center justify-between text-xs text-slate-600 pb-2 border-b border-purple-50">
              <span className="flex items-center space-x-1">
                <span className="w-3 h-3 rounded bg-purple-primary inline-block"></span>
                <span>Đã chọn</span>
              </span>
              <span className="flex items-center space-x-1">
                <span className="w-3 h-3 rounded bg-amber-400 inline-block"></span>
                <span>Đánh dấu</span>
              </span>
              <span className="flex items-center space-x-1">
                <span className="w-3 h-3 rounded bg-slate-100 border border-slate-300 inline-block"></span>
                <span>Chưa chọn</span>
              </span>
            </div>

            <div className="grid grid-cols-5 gap-2 max-h-[420px] overflow-y-auto pr-1">
              {questions.map((q, idx) => {
                const isAnswered = userAnswers[q.id] !== undefined;
                const isFlagged = flaggedQuestions[q.id];

                let style = 'bg-slate-50 text-slate-700 border border-slate-200 hover:bg-purple-50';
                if (isAnswered) {
                  style = 'bg-purple-primary text-white border-purple-primary font-bold';
                }
                if (isFlagged) {
                  style = 'bg-amber-400 text-purple-950 border-amber-500 font-bold';
                }

                return (
                  <button
                    key={q.id}
                    type="button"
                    onClick={() => scrollToQuestion(idx)}
                    className={`h-10 rounded-xl text-xs font-bold transition-colors flex items-center justify-center ${style}`}
                    aria-label={`Đi tới câu ${idx + 1}`}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => setIsSubmitConfirmOpen(true)}
              className="w-full py-3 rounded-xl text-sm font-bold bg-gradient-to-r from-purple-primary to-purple-royal text-white btn-3d shadow-3d-sm min-h-[44px]"
            >
              Nộp Bài Thi
            </button>
          </div>
        </aside>
      </div>

      {/* Ngăn kéo bảng câu hỏi trên Mobile */}
      {isMobileMapOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex items-end bg-purple-950/50 backdrop-blur-xs">
          <div className="w-full bg-white rounded-t-3xl p-5 max-h-[80vh] overflow-y-auto space-y-4 shadow-2xl">
            <div className="flex items-center justify-between pb-3 border-b border-purple-100">
              <h3 className="text-base font-heading font-black text-purple-950">
                Danh Sách Câu Hỏi ({answeredCount}/{questions.length})
              </h3>
              <button
                type="button"
                onClick={() => setIsMobileMapOpen(false)}
                className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-xl bg-slate-100 text-slate-700"
                aria-label="Đóng danh sách câu hỏi"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-5 sm:grid-cols-8 gap-2">
              {questions.map((q, idx) => {
                const isAnswered = userAnswers[q.id] !== undefined;
                const isFlagged = flaggedQuestions[q.id];
                let style = 'bg-slate-50 text-slate-700 border border-slate-200';
                if (isAnswered) style = 'bg-purple-primary text-white border-purple-primary';
                if (isFlagged) style = 'bg-amber-400 text-purple-950 border-amber-500';

                return (
                  <button
                    key={q.id}
                    type="button"
                    onClick={() => scrollToQuestion(idx)}
                    className={`h-11 rounded-xl text-sm font-bold flex items-center justify-center ${style}`}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Hộp thoại xác nhận nộp bài */}
      {isSubmitConfirmOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-purple-950/60 backdrop-blur-sm animate-fadeIn"
          role="dialog"
          aria-modal="true"
        >
          <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-md w-full shadow-3d-lg border border-purple-200 text-center">
            <div className="w-14 h-14 rounded-2xl bg-purple-100 text-purple-primary mx-auto flex items-center justify-center mb-4">
              <AlertCircle className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-heading font-black text-purple-950">
              Xác Nhận Nộp Bài
            </h3>
            <p className="text-sm text-slate-700 mt-2">
              Bạn đã chọn <strong className="text-purple-primary">{answeredCount}</strong> trên tổng số{' '}
              <strong>{questions.length}</strong> câu hỏi.
            </p>

            {unansweredCount > 0 && (
              <div className="mt-3 p-3.5 bg-amber-50 border border-amber-200 rounded-xl text-xs sm:text-sm text-amber-900 text-left flex items-start space-x-2">
                <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                <span>
                  Còn <strong>{unansweredCount} câu</strong> chưa trả lời. Bạn có muốn nộp bài ngay bây giờ không?
                </span>
              </div>
            )}

            <div className="mt-6 flex space-x-3">
              <button
                type="button"
                onClick={() => setIsSubmitConfirmOpen(false)}
                className="flex-1 py-3 rounded-xl border border-slate-300 font-bold text-slate-700 hover:bg-slate-100 transition-colors min-h-[44px]"
              >
                Tiếp tục làm
              </button>
              <button
                type="button"
                onClick={() => triggerSubmit(false)}
                className="flex-1 py-3 rounded-xl bg-purple-primary text-white font-bold btn-3d shadow-3d-sm transition-all min-h-[44px]"
              >
                Nộp bài ngay
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
