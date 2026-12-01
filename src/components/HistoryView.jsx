import React, { useState, useEffect } from 'react';
import { History, Award, Trash2, ArrowRight, ShieldCheck, Sparkles, BookOpen } from 'lucide-react';
import { formatScoreVi } from '../utils/examGenerator';

function normalizeScore100(item) {
  if (typeof item.score100 === 'number') return item.score100;
  // Quy đổi các bản ghi cũ thang 10 sang thang 100 để thống nhất hiển thị
  if (typeof item.score === 'number') {
    return item.score <= 10 ? Number((item.score * 10).toFixed(1)) : item.score;
  }
  return 0;
}

export default function HistoryView({ onGoHome }) {
  const [historyList, setHistoryList] = useState([]);

  useEffect(() => {
    try {
      const stored = localStorage.getItem('htt_quiz_history');
      if (stored) {
        setHistoryList(JSON.parse(stored));
      }
    } catch (e) {
      console.error('Không thể đọc lịch sử làm bài:', e);
    }
  }, []);

  const handleClearHistory = () => {
    if (window.confirm('Bạn có chắc chắn muốn xóa toàn bộ lịch sử làm bài cá nhân trên thiết bị này?')) {
      localStorage.removeItem('htt_quiz_history');
      setHistoryList([]);
    }
  };

  const totalTests = historyList.length;
  const scores100 = historyList.map(normalizeScore100);
  const avgScore =
    totalTests > 0
      ? formatScoreVi(scores100.reduce((acc, s) => acc + s, 0) / totalTests)
      : '0';
  const highestScore =
    totalTests > 0 ? formatScoreVi(Math.max(...scores100)) : '0';

  return (
    <div className="max-w-5xl mx-auto px-4 py-10 space-y-8 animate-fadeIn">
      {/* Banner tiêu đề */}
      <div className="bg-gradient-royal rounded-3xl p-7 sm:p-10 text-white shadow-3d-lg relative overflow-hidden">
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-white/15 text-xs font-bold text-purple-100">
              <ShieldCheck className="w-4 h-4 text-emerald-300" />
              <span>Hồ Sơ Cá Nhân Riêng Tư</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-heading font-black tracking-tight">
              Lịch Sử Ôn Tập và Thi Thử
            </h1>
            <p className="text-sm text-purple-100/90 max-w-xl leading-relaxed">
              Dữ liệu làm bài chỉ lưu trên thiết bị của bạn. Hệ thống không hiển thị danh sách sinh viên, bảng xếp hạng hoặc điểm của người khác.
            </p>
          </div>

          {totalTests > 0 && (
            <button
              type="button"
              onClick={handleClearHistory}
              className="self-start md:self-auto px-4 py-2.5 rounded-xl text-xs font-bold bg-white/10 hover:bg-rose-600 text-rose-100 hover:text-white border border-white/20 transition-colors flex items-center space-x-1.5 min-h-[44px]"
            >
              <Trash2 className="w-4 h-4" />
              <span>Xóa lịch sử</span>
            </button>
          )}
        </div>
      </div>

      {/* Thẻ thống kê tổng quan */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        <div className="bg-white p-6 rounded-2xl shadow-3d-sm border border-purple-100 flex items-center space-x-4">
          <div className="w-12 h-12 rounded-xl bg-purple-100 text-purple-primary flex items-center justify-center shrink-0">
            <BookOpen className="w-6 h-6" />
          </div>
          <div>
            <div className="text-3xl font-heading font-black text-purple-950">{totalTests}</div>
            <div className="text-xs font-semibold text-slate-600">Lượt làm bài</div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-3d-sm border border-purple-100 flex items-center space-x-4">
          <div className="w-12 h-12 rounded-xl bg-purple-100 text-purple-primary flex items-center justify-center shrink-0">
            <Award className="w-6 h-6" />
          </div>
          <div>
            <div className="text-3xl font-heading font-black text-purple-950">{avgScore}</div>
            <div className="text-xs font-semibold text-slate-600">Điểm trung bình (Thang 100)</div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-3d-sm border border-purple-100 flex items-center space-x-4">
          <div className="w-12 h-12 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
            <Sparkles className="w-6 h-6" />
          </div>
          <div>
            <div className="text-3xl font-heading font-black text-emerald-700">{highestScore}</div>
            <div className="text-xs font-semibold text-slate-600">Điểm cao nhất (Thang 100)</div>
          </div>
        </div>
      </div>

      {/* Danh sách chi tiết */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-3d-md border border-purple-100 space-y-4">
        <h2 className="text-lg font-heading font-black text-purple-950 pb-3 border-b border-purple-100 flex items-center justify-between">
          <span>Chi Tiết Các Lần Làm Bài</span>
          <span className="text-xs font-medium text-slate-500">Mới nhất lên đầu</span>
        </h2>

        {historyList.length === 0 ? (
          <div className="py-14 text-center space-y-3">
            <div className="w-16 h-16 rounded-2xl bg-purple-50 text-purple-primary mx-auto flex items-center justify-center">
              <History className="w-8 h-8" />
            </div>
            <h3 className="text-base font-bold text-slate-800">Chưa có lịch sử làm bài</h3>
            <p className="text-sm text-slate-600 max-w-sm mx-auto">
              Chọn một môn học để ôn tập theo chương (20 câu) hoặc thi thử (40 câu) và theo dõi tiến bộ của bạn.
            </p>
            <button
              type="button"
              onClick={onGoHome}
              className="mt-3 px-6 py-3 rounded-xl text-sm font-bold bg-purple-primary text-white btn-3d shadow-sm inline-flex items-center space-x-2 min-h-[44px]"
            >
              <span>Bắt đầu làm bài</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        ) : (
          <div className="divide-y divide-purple-50">
            {historyList.map((item, idx) => {
              const dateStr = item.submittedAt
                ? new Date(item.submittedAt).toLocaleString('vi-VN')
                : 'Vừa xong';
              const s100 = normalizeScore100(item);
              const modeLabel =
                item.mode === 'mock' || item.totalQuestions === 40
                  ? 'Thi thử môn học'
                  : 'Ôn tập theo chương';

              return (
                <div
                  key={item.id || idx}
                  className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-purple-50/50 p-3 rounded-2xl transition-colors"
                >
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-base font-bold text-purple-950">
                        {item.courseTitle || 'Đề trắc nghiệm'}
                      </span>
                      <span className="text-xs px-2.5 py-0.5 rounded-full bg-purple-100 text-purple-900 font-bold">
                        {modeLabel} · {item.totalQuestions} câu
                      </span>
                    </div>
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-600">
                      <span>Phạm vi: {item.chapterInfo || 'Tổng hợp môn học'}</span>
                      <span>·</span>
                      <span>{dateStr}</span>
                      {item.autoSubmitted && (
                        <span className="text-amber-700 font-semibold">(Tự nộp khi hết giờ)</span>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center space-x-4">
                    <div className="text-left sm:text-right">
                      <div className="text-2xl font-heading font-black text-purple-primary">
                        {formatScoreVi(s100)} <span className="text-xs text-slate-500 font-normal">/ 100</span>
                      </div>
                      <div className="text-xs font-semibold text-slate-700">
                        <span className="text-emerald-700">Đúng {item.correctCount}</span>
                        {typeof item.wrongCount === 'number' && (
                          <> · <span className="text-rose-700">Sai {item.wrongCount}</span></>
                        )}
                        {typeof item.unansweredCount === 'number' && (
                          <> · <span className="text-amber-700">Chưa làm {item.unansweredCount}</span></>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
