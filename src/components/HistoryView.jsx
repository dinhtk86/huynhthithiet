import React, { useState, useEffect } from 'react';
import { History, Award, CheckCircle2, Clock, Trash2, ArrowRight, ShieldCheck, Sparkles, BookOpen } from 'lucide-react';

export default function HistoryView({ onStartQuizWithConfig, onGoHome }) {
  const [historyList, setHistoryList] = useState([]);

  useEffect(() => {
    try {
      const stored = localStorage.getItem('htt_quiz_history');
      if (stored) {
        setHistoryList(JSON.parse(stored));
      }
    } catch (e) {
      console.error('Failed to load history:', e);
    }
  }, []);

  const handleClearHistory = () => {
    if (window.confirm('Bạn có chắc chắn muốn xóa toàn bộ lịch sử ôn tập cá nhân trên thiết bị này?')) {
      localStorage.removeItem('htt_quiz_history');
      setHistoryList([]);
    }
  };

  // Metrics
  const totalTests = historyList.length;
  const avgScore =
    totalTests > 0
      ? (
          historyList.reduce((acc, curr) => acc + (curr.score || 0), 0) / totalTests
        ).toFixed(1)
      : '0.0';
  const highestScore =
    totalTests > 0
      ? Math.max(...historyList.map((h) => h.score || 0)).toFixed(1)
      : '0.0';

  return (
    <div className="max-w-5xl mx-auto px-4 py-10 space-y-8 animate-fadeIn">
      {/* Header Banner */}
      <div className="bg-gradient-royal rounded-3xl p-8 sm:p-10 text-white shadow-3d-lg relative overflow-hidden">
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-white/15 text-xs font-bold text-purple-200">
              <ShieldCheck className="w-4 h-4 text-emerald-300" />
              <span>Hồ Sơ Riêng Tư Cá Nhân</span>
            </div>
            <h2 className="text-3xl font-heading font-black tracking-tight">
              Lịch Sử Khảo Thí & Ôn Tập
            </h2>
            <p className="text-sm text-purple-200/90 max-w-xl leading-relaxed">
              Toàn bộ dữ liệu làm bài được lưu trữ cục bộ bảo mật trên thiết bị của bạn. Hệ thống tuân thủ nguyên tắc tôn trọng quyền riêng tư học thuật tuyệt đối: không chia sẻ, không xếp hạng công khai.
            </p>
          </div>

          {totalTests > 0 && (
            <button
              onClick={handleClearHistory}
              className="self-start md:self-auto px-4 py-2.5 rounded-xl text-xs font-bold bg-white/10 hover:bg-rose-500/80 text-rose-200 hover:text-white border border-white/20 transition-colors flex items-center space-x-1.5"
            >
              <Trash2 className="w-4 h-4" />
              <span>Xóa lịch sử</span>
            </button>
          )}
        </div>
      </div>

      {/* Overview Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        <div className="bg-white p-6 rounded-2xl shadow-3d-sm border border-purple-100 flex items-center space-x-4">
          <div className="w-12 h-12 rounded-xl bg-purple-100 text-purple-primary flex items-center justify-center flex-shrink-0">
            <BookOpen className="w-6 h-6" />
          </div>
          <div>
            <div className="text-3xl font-heading font-black text-purple-950">{totalTests}</div>
            <div className="text-xs font-semibold text-slate-500">Lượt đề đã làm</div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-3d-sm border border-purple-100 flex items-center space-x-4">
          <div className="w-12 h-12 rounded-xl bg-purple-100 text-purple-primary flex items-center justify-center flex-shrink-0">
            <Award className="w-6 h-6" />
          </div>
          <div>
            <div className="text-3xl font-heading font-black text-purple-950">{avgScore}</div>
            <div className="text-xs font-semibold text-slate-500">Điểm trung bình (Thang 10)</div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-3d-sm border border-purple-100 flex items-center space-x-4">
          <div className="w-12 h-12 rounded-xl bg-emerald-100 text-emerald-600 flex items-center justify-center flex-shrink-0">
            <Sparkles className="w-6 h-6" />
          </div>
          <div>
            <div className="text-3xl font-heading font-black text-emerald-700">{highestScore}</div>
            <div className="text-xs font-semibold text-slate-500">Điểm cao nhất đạt được</div>
          </div>
        </div>
      </div>

      {/* History Items List */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-3d-md border border-purple-100 space-y-4">
        <h3 className="text-lg font-heading font-black text-purple-950 pb-3 border-b border-purple-100 flex items-center justify-between">
          <span>Chi Tiết Các Lần Luyện Tập</span>
          <span className="text-xs font-medium text-slate-500">
            Gần đây nhất lên đầu
          </span>
        </h3>

        {historyList.length === 0 ? (
          <div className="py-16 text-center space-y-3">
            <div className="w-16 h-16 rounded-2xl bg-purple-50 text-purple-primary mx-auto flex items-center justify-center">
              <History className="w-8 h-8" />
            </div>
            <h4 className="text-base font-bold text-slate-800">Chưa có lịch sử làm bài</h4>
            <p className="text-xs text-slate-500 max-w-sm mx-auto">
              Hãy chọn một môn học và thực hiện bài luyện thi trắc nghiệm đầu tiên để ghi nhận kết quả rèn luyện.
            </p>
            <button
              onClick={onGoHome}
              className="mt-3 px-6 py-2.5 rounded-xl text-xs font-bold bg-purple-primary text-white btn-3d shadow-sm inline-flex items-center space-x-2"
            >
              <span>Vào luyện thi ngay</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        ) : (
          <div className="divide-y divide-purple-50">
            {historyList.map((item, idx) => {
              const dateStr = item.submittedAt
                ? new Date(item.submittedAt).toLocaleString('vi-VN')
                : 'Vừa xong';

              return (
                <div
                  key={idx}
                  className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-purple-50/50 p-3 rounded-2xl transition-colors"
                >
                  <div className="space-y-1">
                    <div className="flex items-center space-x-2">
                      <span className="text-sm font-bold text-purple-950">
                        {item.courseTitle || 'Đề trắc nghiệm'}
                      </span>
                      <span className="text-xs px-2 py-0.5 rounded bg-purple-100 text-purple-800 font-semibold">
                        {item.totalQuestions} câu
                      </span>
                    </div>
                    <div className="flex items-center space-x-4 text-xs text-slate-500">
                      <span>Phạm vi: {item.chapterInfo || 'Tổng hợp môn'}</span>
                      <span>·</span>
                      <span>{dateStr}</span>
                    </div>
                  </div>

                  <div className="flex items-center space-x-4">
                    <div className="text-right">
                      <div className="text-2xl font-heading font-black text-purple-primary">
                        {item.score} <span className="text-xs text-slate-400 font-normal">/ 10</span>
                      </div>
                      <div className="text-[11px] font-semibold text-emerald-600">
                        Đúng {item.correctCount}/{item.totalQuestions} câu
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
