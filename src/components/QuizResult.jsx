import React, { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import {
  Award,
  CheckCircle2,
  XCircle,
  RotateCcw,
  BookOpen,
  ShieldCheck,
  Sparkles,
  CircleDashed,
  Clock
} from 'lucide-react';
import { gradeExam, formatScoreVi } from '../utils/examGenerator';

export default function QuizResult({ resultData, onRetry, onGoHome }) {
  const {
    sessionConfig,
    courseTitle,
    chapterTitle,
    questions,
    userAnswers,
    timeSpentSeconds,
    autoSubmitted
  } = resultData;

  const [activeFilter, setActiveFilter] = useState('all'); // 'all' | 'correct' | 'wrong' | 'unanswered'

  const mode = sessionConfig?.mode || (questions.length === 20 ? 'chapter' : 'mock');
  const graded = gradeExam(questions, userAnswers, mode);
  const {
    totalQuestions,
    pointsPerQuestion,
    correctCount,
    wrongCount,
    unansweredCount,
    score100,
    scorePercent,
    bloomStats
  } = graded;

  useEffect(() => {
    if (score100 >= 75) {
      confetti({
        particleCount: 70,
        spread: 65,
        origin: { y: 0.6 },
        colors: ['#8B5CF6', '#6633A6', '#C4A7F5', '#FDE047']
      });
    }
  }, [score100]);

  const filteredQuestions = questions.filter((q) => {
    const choice = userAnswers[q.id];
    const isUnanswered = choice === undefined || choice === null;
    const isCorrect = !isUnanswered && choice === q.correctAnswer;
    const isWrong = !isUnanswered && choice !== q.correctAnswer;

    if (activeFilter === 'correct') return isCorrect;
    if (activeFilter === 'wrong') return isWrong;
    if (activeFilter === 'unanswered') return isUnanswered;
    return true;
  });

  const formatSpentTime = (sec) => {
    const safeSec = Math.max(0, Number(sec || 0));
    const m = Math.floor(safeSec / 60);
    const s = safeSec % 60;
    return `${m} phút ${s} giây`;
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 sm:py-10 space-y-8 animate-fadeIn">
      {/* Thông báo tự động nộp khi hết giờ */}
      {autoSubmitted && (
        <div className="p-4 rounded-2xl bg-amber-50 border border-amber-300 text-amber-950 text-sm font-semibold flex items-center space-x-3" role="status">
          <Clock className="w-5 h-5 text-amber-600 shrink-0" />
          <span>Đã hết thời gian làm bài theo đồng hồ máy chủ. Hệ thống đã tự động nộp bài và chấm điểm.</span>
        </div>
      )}

      {/* Khối điểm tổng thang 100 */}
      <div className="bg-gradient-royal rounded-3xl p-6 sm:p-10 text-white shadow-3d-lg relative overflow-hidden">
        <div className="absolute right-0 top-0 w-80 h-80 bg-purple-bright/20 rounded-full blur-3xl pointer-events-none"></div>

        <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
          <div className="md:col-span-2 space-y-3">
            <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-white/15 text-xs font-bold text-purple-100">
              <Sparkles className="w-4 h-4 text-purple-200" />
              <span>
                {mode === 'chapter'
                  ? 'Kết Quả Ôn Tập Theo Chương (5 điểm mỗi câu)'
                  : 'Kết Quả Thi Thử Môn Học (2,5 điểm mỗi câu)'}
              </span>
            </div>

            <h1 className="text-2xl sm:text-4xl font-heading font-black tracking-tight">
              {score100 >= 85
                ? 'Xuất Sắc'
                : score100 >= 70
                ? 'Khá Tốt'
                : score100 >= 50
                ? 'Đạt Yêu Cầu'
                : 'Cần Ôn Tập Thêm'}
            </h1>

            <div className="text-sm text-purple-100 space-y-1">
              <div>
                Môn học: <strong className="text-white">{courseTitle}</strong>
              </div>
              <div>
                Phạm vi:{' '}
                <strong className="text-white">
                  {mode === 'chapter' ? chapterTitle || `Chương ${sessionConfig?.chapterId}` : 'Toàn bộ chương trình môn học'}
                </strong>
              </div>
              <div>
                Thời gian thực hiện: <strong className="text-white">{formatSpentTime(timeSpentSeconds)}</strong> · Đã lưu vào lịch sử cá nhân.
              </div>
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <button
                type="button"
                onClick={onRetry}
                className="px-5 py-3 rounded-xl text-sm font-bold bg-white text-purple-royal hover:bg-purple-50 btn-3d shadow-sm flex items-center space-x-2 min-h-[44px]"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Làm đề mới</span>
              </button>
              <button
                type="button"
                onClick={onGoHome}
                className="px-5 py-3 rounded-xl text-sm font-bold bg-purple-primary/70 hover:bg-purple-primary text-white border border-purple-300/50 transition-colors min-h-[44px]"
              >
                Về trang chủ
              </button>
            </div>
          </div>

          {/* Điểm thang 100 */}
          <div className="flex justify-center md:justify-end">
            <div className="w-44 h-44 rounded-full bg-white/10 backdrop-blur-md border-4 border-purple-pastel/50 flex flex-col items-center justify-center shadow-3d-lg">
              <span className="text-4xl sm:text-5xl font-heading font-black text-white tracking-tight" data-testid="score-100">
                {formatScoreVi(score100)}
              </span>
              <span className="text-xs font-bold uppercase tracking-wider text-purple-200 mt-1">
                Trên thang 100
              </span>
              <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-purple-bright/40 text-purple-100 mt-1">
                {scorePercent}% chính xác
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Thống kê Đúng - Sai - Chưa trả lời - Trọng số */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-2xl shadow-3d-sm border border-emerald-100 flex items-center space-x-3.5">
          <div className="w-12 h-12 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
            <CheckCircle2 className="w-6 h-6" />
          </div>
          <div>
            <div className="text-2xl font-heading font-black text-emerald-700">{correctCount}</div>
            <div className="text-xs font-semibold text-slate-600">Câu đúng</div>
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl shadow-3d-sm border border-rose-100 flex items-center space-x-3.5">
          <div className="w-12 h-12 rounded-xl bg-rose-100 text-rose-700 flex items-center justify-center shrink-0">
            <XCircle className="w-6 h-6" />
          </div>
          <div>
            <div className="text-2xl font-heading font-black text-rose-700">{wrongCount}</div>
            <div className="text-xs font-semibold text-slate-600">Câu sai</div>
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl shadow-3d-sm border border-amber-100 flex items-center space-x-3.5">
          <div className="w-12 h-12 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center shrink-0">
            <CircleDashed className="w-6 h-6" />
          </div>
          <div>
            <div className="text-2xl font-heading font-black text-amber-700">{unansweredCount}</div>
            <div className="text-xs font-semibold text-slate-600">Chưa trả lời</div>
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl shadow-3d-sm border border-purple-100 flex items-center space-x-3.5">
          <div className="w-12 h-12 rounded-xl bg-purple-100 text-purple-primary flex items-center justify-center shrink-0">
            <Award className="w-6 h-6" />
          </div>
          <div>
            <div className="text-2xl font-heading font-black text-purple-950">{formatScoreVi(pointsPerQuestion)}</div>
            <div className="text-xs font-semibold text-slate-600">Điểm mỗi câu</div>
          </div>
        </div>
      </div>

      {/* Phân tích mức độ nhận thức */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-3d-md border border-purple-100">
        <h2 className="text-lg font-heading font-black text-purple-950 mb-4 flex items-center space-x-2">
          <ShieldCheck className="w-5 h-5 text-purple-primary" />
          <span>Kết Quả Theo Mức Độ Nhận Thức</span>
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {Object.entries(bloomStats).map(([lvl, stat]) => {
            const pct = stat.total > 0 ? Math.round((stat.correct / stat.total) * 100) : 0;
            return (
              <div key={lvl} className="p-4 rounded-2xl bg-purple-50/70 border border-purple-100">
                <div className="flex justify-between items-center text-xs font-bold text-slate-800">
                  <span>{lvl}</span>
                  <span className="text-purple-primary">{stat.correct}/{stat.total} câu</span>
                </div>
                <div className="w-full h-2 bg-purple-200 rounded-full mt-2 overflow-hidden">
                  <div
                    className="h-full bg-purple-primary rounded-full transition-all duration-300"
                    style={{ width: `${pct}%` }}
                  ></div>
                </div>
                <div className="text-right text-xs font-semibold text-slate-600 mt-1">
                  Đạt {pct}%
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Chi tiết đáp án và giải thích (chỉ hiển thị sau khi nộp bài) */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2">
          <div>
            <h2 className="text-xl font-heading font-black text-purple-950">
              Đáp Án và Giải Thích Chi Tiết
            </h2>
            <p className="text-sm text-slate-600">
              Đối chiếu lựa chọn của bạn với đáp án chính thức và căn cứ giáo trình
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 p-1.5 bg-white rounded-2xl border border-purple-200 shadow-xs">
            {[
              { id: 'all', label: `Tất cả (${totalQuestions})`, activeClass: 'bg-purple-primary text-white' },
              { id: 'correct', label: `Đúng (${correctCount})`, activeClass: 'bg-emerald-600 text-white' },
              { id: 'wrong', label: `Sai (${wrongCount})`, activeClass: 'bg-rose-600 text-white' },
              { id: 'unanswered', label: `Chưa làm (${unansweredCount})`, activeClass: 'bg-amber-600 text-white' }
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveFilter(tab.id)}
                className={`px-3 py-2 rounded-xl text-xs font-bold transition-colors min-h-[36px] ${
                  activeFilter === tab.id ? tab.activeClass : 'text-slate-700 hover:bg-purple-50'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          {filteredQuestions.map((q) => {
            const userChoice = userAnswers[q.id];
            const isUnanswered = userChoice === undefined || userChoice === null;
            const isCorrect = !isUnanswered && userChoice === q.correctAnswer;
            const originalIndex = questions.findIndex((item) => item.id === q.id);

            return (
              <article
                key={q.id}
                className={`bg-white rounded-3xl p-5 sm:p-6 shadow-3d-sm border-2 ${
                  isCorrect
                    ? 'border-emerald-200'
                    : isUnanswered
                    ? 'border-amber-200'
                    : 'border-rose-200'
                }`}
              >
                <div className="flex items-center justify-between pb-3 border-b border-slate-100 flex-wrap gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={`px-2.5 py-1 rounded-xl text-xs font-black text-white ${
                        isCorrect ? 'bg-emerald-600' : isUnanswered ? 'bg-amber-600' : 'bg-rose-600'
                      }`}
                    >
                      Câu {originalIndex + 1}
                    </span>
                    <span className="text-xs font-bold text-slate-700">{q.chapterTitle}</span>
                    <span className="text-xs px-2 py-0.5 rounded bg-purple-100 text-purple-900 font-semibold">
                      {q.level}
                    </span>
                  </div>

                  <div className="text-xs font-bold">
                    {isCorrect ? (
                      <span className="text-emerald-700 flex items-center space-x-1">
                        <CheckCircle2 className="w-4 h-4" />
                        <span>Đúng (+{formatScoreVi(pointsPerQuestion)} điểm)</span>
                      </span>
                    ) : isUnanswered ? (
                      <span className="text-amber-700 flex items-center space-x-1">
                        <CircleDashed className="w-4 h-4" />
                        <span>Chưa trả lời (0 điểm)</span>
                      </span>
                    ) : (
                      <span className="text-rose-700 flex items-center space-x-1">
                        <XCircle className="w-4 h-4" />
                        <span>Sai (0 điểm)</span>
                      </span>
                    )}
                  </div>
                </div>

                <p className="text-base sm:text-[17px] font-bold text-slate-900 my-4 leading-[1.6]">
                  {q.question}
                </p>

                <div className="space-y-2.5">
                  {q.options.map((opt, oIdx) => {
                    const isRightOption = oIdx === q.correctAnswer;
                    const isUserChoice = oIdx === userChoice;

                    let rowStyle = 'bg-slate-50 border-slate-200 text-slate-800';
                    if (isRightOption) {
                      rowStyle = 'bg-emerald-50 border-emerald-400 text-emerald-950 font-semibold ring-1 ring-emerald-300';
                    } else if (isUserChoice && !isRightOption) {
                      rowStyle = 'bg-rose-50 border-rose-300 text-rose-950';
                    }

                    return (
                      <div
                        key={oIdx}
                        className={`p-3.5 rounded-xl border text-base flex items-start space-x-3 leading-[1.6] ${rowStyle}`}
                      >
                        <span className="font-bold shrink-0">
                          {String.fromCharCode(65 + oIdx)}.
                        </span>
                        <span className="flex-1">{opt}</span>
                        {isRightOption && (
                          <span className="text-xs text-emerald-800 font-bold bg-emerald-100 px-2.5 py-0.5 rounded shrink-0">
                            Đáp án đúng
                          </span>
                        )}
                        {isUserChoice && !isRightOption && (
                          <span className="text-xs text-rose-800 font-bold bg-rose-100 px-2.5 py-0.5 rounded shrink-0">
                            Bạn chọn
                          </span>
                        )}
                      </div>
                    );
                  })}
                </div>

                <div className="mt-4 p-4 rounded-2xl bg-purple-50/80 border border-purple-200 space-y-2">
                  <div className="text-sm font-bold text-purple-950 flex items-center space-x-1.5">
                    <BookOpen className="w-4 h-4 text-purple-primary" />
                    <span>Giải thích học thuật</span>
                  </div>
                  <p className="text-sm text-slate-800 leading-[1.6]">
                    {q.explanation}
                  </p>
                  <div className="text-xs text-purple-800 font-semibold pt-1.5 border-t border-purple-200/70">
                    Nguồn trích dẫn: <span className="italic">{q.citation}</span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </div>
  );
}
