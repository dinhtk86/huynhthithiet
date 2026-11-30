import React, { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import { Award, CheckCircle2, XCircle, RotateCcw, BookOpen, ChevronDown, Filter, Bookmark, ShieldCheck, Sparkles, Layers } from 'lucide-react';

export default function QuizResult({ resultData, onRetry, onGoHome }) {
  const { sessionConfig, questions, userAnswers, timeSpentSeconds, submittedAt } = resultData;

  const [activeFilter, setActiveFilter] = useState('all'); // 'all' | 'wrong' | 'correct'

  // Calculate score
  let correctCount = 0;
  let wrongCount = 0;
  let unattemptedCount = 0;

  // Breakdown by Bloom's cognitive level
  const bloomStats = {
    'Nhận biết': { total: 0, correct: 0 },
    'Thông hiểu': { total: 0, correct: 0 },
    'Vận dụng': { total: 0, correct: 0 },
    'Vận dụng cao': { total: 0, correct: 0 }
  };

  questions.forEach((q) => {
    const userChoice = userAnswers[q.id];
    if (bloomStats[q.level]) {
      bloomStats[q.level].total++;
    }

    if (userChoice === undefined) {
      unattemptedCount++;
    } else if (userChoice === q.correctAnswer) {
      correctCount++;
      if (bloomStats[q.level]) {
        bloomStats[q.level].correct++;
      }
    } else {
      wrongCount++;
    }
  });

  const totalQuestions = questions.length;
  const score10 = Number(((correctCount / totalQuestions) * 10).toFixed(1));
  const scorePercent = Math.round((correctCount / totalQuestions) * 100);

  // Trigger celebratory confetti on high scores
  useEffect(() => {
    if (score10 >= 7.5) {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#8B5CF6', '#6633A6', '#C4A7F5', '#FFD700']
      });
    }
  }, [score10]);

  // Filter questions
  const filteredQuestions = questions.filter((q) => {
    const isCorrect = userAnswers[q.id] === q.correctAnswer;
    if (activeFilter === 'wrong') return !isCorrect;
    if (activeFilter === 'correct') return isCorrect;
    return true;
  });

  const formatSpentTime = (sec) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${m} phút ${s} giây`;
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-10 space-y-8 animate-fadeIn">
      {/* Score Hero Banner */}
      <div className="bg-gradient-royal rounded-3xl p-8 sm:p-10 text-white shadow-3d-lg relative overflow-hidden">
        <div className="absolute right-0 top-0 w-80 h-80 bg-purple-bright/20 rounded-full blur-3xl pointer-events-none"></div>

        <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
          {/* Left: Summary statement */}
          <div className="md:col-span-2 space-y-3">
            <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-white/15 text-xs font-bold text-purple-200">
              <Sparkles className="w-4 h-4 text-purple-300" />
              <span>Kết Quả Khảo Thí Trực Tuyến</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-heading font-black tracking-tight">
              {score10 >= 8.5
                ? 'Xuất Sắc! Nắm Vững Kiến Thức'
                : score10 >= 7.0
                ? 'Khá Tốt! Đạt Chuẩn Đầu Ra'
                : score10 >= 5.0
                ? 'Đạt Yêu Cầu, Cần Củng Cố Thêm'
                : 'Cần Ôn Tập Lại Trọng Tâm!'}
            </h2>
            <p className="text-sm text-purple-200/90 leading-relaxed">
              Thời gian hoàn thành: <span className="font-bold text-white">{formatSpentTime(timeSpentSeconds)}</span>.
              Đã ghi nhận an toàn vào hồ sơ học tập cá nhân của bạn.
            </p>

            <div className="flex flex-wrap gap-3 pt-2">
              <button
                onClick={onRetry}
                className="px-5 py-2.5 rounded-xl text-sm font-bold bg-white text-purple-royal hover:bg-purple-50 btn-3d shadow-sm flex items-center space-x-2"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Luyện lại đề mới</span>
              </button>
              <button
                onClick={onGoHome}
                className="px-5 py-2.5 rounded-xl text-sm font-bold bg-purple-primary/60 hover:bg-purple-primary text-white border border-purple-400/50 transition-colors"
              >
                Về trang chủ
              </button>
            </div>
          </div>

          {/* Right: Circular / Big Score badge */}
          <div className="flex justify-center md:justify-end">
            <div className="w-44 h-44 rounded-full bg-white/10 backdrop-blur-md border-4 border-purple-bright/40 flex flex-col items-center justify-center shadow-3d-lg relative group">
              <span className="text-5xl font-heading font-black text-white tracking-tight drop-shadow">
                {score10}
              </span>
              <span className="text-xs font-bold uppercase tracking-wider text-purple-200 mt-1">
                Thang điểm 10
              </span>
              <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-purple-bright/40 text-purple-100 mt-1">
                {scorePercent}% đúng
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Breakdown Matrix Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-2xl shadow-3d-sm border border-emerald-100 flex items-center space-x-3.5">
          <div className="w-12 h-12 rounded-xl bg-emerald-100 text-emerald-600 flex items-center justify-center flex-shrink-0">
            <CheckCircle2 className="w-6 h-6" />
          </div>
          <div>
            <div className="text-2xl font-heading font-black text-emerald-700">{correctCount}</div>
            <div className="text-xs font-semibold text-slate-500">Số câu đúng</div>
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl shadow-3d-sm border border-rose-100 flex items-center space-x-3.5">
          <div className="w-12 h-12 rounded-xl bg-rose-100 text-rose-600 flex items-center justify-center flex-shrink-0">
            <XCircle className="w-6 h-6" />
          </div>
          <div>
            <div className="text-2xl font-heading font-black text-rose-700">{wrongCount}</div>
            <div className="text-xs font-semibold text-slate-500">Số câu sai</div>
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl shadow-3d-sm border border-slate-100 flex items-center space-x-3.5">
          <div className="w-12 h-12 rounded-xl bg-slate-100 text-slate-600 flex items-center justify-center flex-shrink-0">
            <Award className="w-6 h-6" />
          </div>
          <div>
            <div className="text-2xl font-heading font-black text-slate-800">{totalQuestions}</div>
            <div className="text-xs font-semibold text-slate-500">Tổng số câu</div>
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl shadow-3d-sm border border-purple-100 flex items-center space-x-3.5">
          <div className="w-12 h-12 rounded-xl bg-purple-100 text-purple-primary flex items-center justify-center flex-shrink-0">
            <Layers className="w-6 h-6" />
          </div>
          <div>
            <div className="text-2xl font-heading font-black text-purple-900">{unattemptedCount}</div>
            <div className="text-xs font-semibold text-slate-500">Bỏ qua / Chưa làm</div>
          </div>
        </div>
      </div>

      {/* Bloom's Cognitive Taxonomy Analysis */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-3d-md border border-purple-100">
        <h3 className="text-lg font-heading font-black text-purple-950 mb-4 flex items-center space-x-2">
          <ShieldCheck className="w-5 h-5 text-purple-primary" />
          <span>Phân Tích Năng Lực Nhận Thức (Bloom's Taxonomy)</span>
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {Object.entries(bloomStats).map(([lvl, stat]) => {
            const pct = stat.total > 0 ? Math.round((stat.correct / stat.total) * 100) : 0;
            return (
              <div key={lvl} className="p-4 rounded-2xl bg-purple-50/60 border border-purple-100">
                <div className="flex justify-between items-center text-xs font-bold text-slate-700">
                  <span>{lvl}</span>
                  <span className="text-purple-primary">{stat.correct}/{stat.total} câu</span>
                </div>
                <div className="w-full h-2 bg-purple-200 rounded-full mt-2 overflow-hidden">
                  <div
                    className="h-full bg-purple-primary rounded-full transition-all duration-300"
                    style={{ width: `${pct}%` }}
                  ></div>
                </div>
                <div className="text-right text-[11px] font-semibold text-slate-500 mt-1">
                  Đạt {pct}%
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Question Details & Filters */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2">
          <div>
            <h3 className="text-xl font-heading font-black text-purple-950">
              Chi Tiết Bài Làm & Lời Giải Thích Học Thuật
            </h3>
            <p className="text-xs text-slate-500">
              Kiểm tra cặn kẽ từng câu để hiểu rõ bản chất vấn đề và trích dẫn giáo trình
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex items-center space-x-1.5 p-1 bg-white rounded-2xl border border-purple-200 shadow-sm">
            <button
              onClick={() => setActiveFilter('all')}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                activeFilter === 'all'
                  ? 'bg-purple-primary text-white shadow-xs'
                  : 'text-slate-600 hover:text-purple-primary'
              }`}
            >
              Tất cả ({questions.length})
            </button>
            <button
              onClick={() => setActiveFilter('wrong')}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                activeFilter === 'wrong'
                  ? 'bg-rose-600 text-white shadow-xs'
                  : 'text-slate-600 hover:text-rose-600'
              }`}
            >
              Chỉ câu sai ({wrongCount})
            </button>
            <button
              onClick={() => setActiveFilter('correct')}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                activeFilter === 'correct'
                  ? 'bg-emerald-600 text-white shadow-xs'
                  : 'text-slate-600 hover:text-emerald-600'
              }`}
            >
              Chỉ câu đúng ({correctCount})
            </button>
          </div>
        </div>

        {/* List of Questions with Explanation & Citations */}
        <div className="space-y-4">
          {filteredQuestions.map((q, idx) => {
            const userChoice = userAnswers[q.id];
            const isCorrect = userChoice === q.correctAnswer;
            const originalIndex = questions.findIndex((item) => item.id === q.id);

            return (
              <div
                key={q.id}
                className={`bg-white rounded-3xl p-6 shadow-3d-sm border transition-all ${
                  isCorrect ? 'border-emerald-200' : 'border-rose-200'
                }`}
              >
                {/* Header tag */}
                <div className="flex items-center justify-between pb-3 border-b border-slate-100 flex-wrap gap-2">
                  <div className="flex items-center space-x-2">
                    <span
                      className={`w-7 h-7 rounded-xl text-xs font-black flex items-center justify-center text-white ${
                        isCorrect ? 'bg-emerald-600' : 'bg-rose-600'
                      }`}
                    >
                      {originalIndex + 1}
                    </span>
                    <span className="text-xs font-bold text-slate-700">{q.chapterTitle}</span>
                    <span className="text-xs px-2 py-0.5 rounded bg-purple-100 text-purple-800 font-semibold">
                      {q.level}
                    </span>
                  </div>

                  <div className="text-xs font-bold">
                    {isCorrect ? (
                      <span className="text-emerald-600 flex items-center space-x-1">
                        <CheckCircle2 className="w-4 h-4" />
                        <span>Chính xác (+1)</span>
                      </span>
                    ) : (
                      <span className="text-rose-600 flex items-center space-x-1">
                        <XCircle className="w-4 h-4" />
                        <span>Chưa chính xác (0)</span>
                      </span>
                    )}
                  </div>
                </div>

                {/* Question */}
                <p className="text-base font-bold text-slate-900 my-4 leading-relaxed">
                  {q.question}
                </p>

                {/* 4 Choices */}
                <div className="space-y-2">
                  {q.options.map((opt, oIdx) => {
                    const isRightOption = oIdx === q.correctAnswer;
                    const isUserChoice = oIdx === userChoice;

                    let rowStyle = 'bg-slate-50 border-slate-200 text-slate-700';
                    if (isRightOption) {
                      rowStyle = 'bg-emerald-50 border-emerald-400 text-emerald-900 font-semibold ring-1 ring-emerald-300';
                    } else if (isUserChoice && !isRightOption) {
                      rowStyle = 'bg-rose-50 border-rose-300 text-rose-900 line-through';
                    }

                    return (
                      <div
                        key={oIdx}
                        className={`p-3 rounded-xl border text-sm flex items-start space-x-3 ${rowStyle}`}
                      >
                        <span className="font-bold flex-shrink-0">
                          {String.fromCharCode(65 + oIdx)}.
                        </span>
                        <span className="flex-1 leading-relaxed">{opt}</span>
                        {isRightOption && (
                          <span className="text-xs text-emerald-700 font-bold bg-emerald-100 px-2 py-0.5 rounded">
                            Đáp án đúng
                          </span>
                        )}
                        {isUserChoice && !isRightOption && (
                          <span className="text-xs text-rose-700 font-bold bg-rose-100 px-2 py-0.5 rounded">
                            Bạn chọn
                          </span>
                        )}
                      </div>
                    );
                  })}
                </div>

                {/* Explanation & Academic Citation */}
                <div className="mt-4 p-4 rounded-2xl bg-purple-50/70 border border-purple-200/80 space-y-2">
                  <div className="text-xs font-bold text-purple-900 flex items-center space-x-1.5">
                    <BookOpen className="w-4 h-4 text-purple-primary" />
                    <span>Giải thích chi tiết:</span>
                  </div>
                  <p className="text-xs text-slate-700 leading-relaxed font-medium">
                    {q.explanation}
                  </p>
                  <div className="text-[11px] text-purple-700 font-semibold pt-1 border-t border-purple-200/50">
                    Trích dẫn học thuật: <span className="italic">{q.citation}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
