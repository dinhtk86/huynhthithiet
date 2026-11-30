import React from 'react';
import { GraduationCap, ShieldCheck, Mail, BookOpen, Lock } from 'lucide-react';

export default function Footer({ setCurrentView, setSelectedCourse }) {
  const handleCourse = (id) => {
    setSelectedCourse(id);
    setCurrentView('course');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-gradient-to-b from-[#32105F] to-[#1D083B] text-white pt-16 pb-12 border-t border-purple-800/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-purple-700/50">
          {/* Brand info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-xl bg-purple-primary flex items-center justify-center text-white ring-2 ring-purple-400">
                <GraduationCap className="w-6 h-6" />
              </div>
              <span className="text-xl font-heading font-black tracking-tight text-white">
                HUỲNH THỊ THIỆT
              </span>
            </div>
            <p className="text-sm text-purple-200/90 leading-relaxed">
              Hệ thống học tập, nghiên cứu và khảo thí trực tuyến chuẩn hóa EdTech. Bám sát đề cương giảng dạy và giáo trình chuyên ngành Quản trị kinh doanh.
            </p>
            <div className="flex items-center space-x-2 text-xs text-purple-300 bg-purple-900/60 p-2.5 rounded-xl border border-purple-700/60">
              <Lock className="w-4 h-4 text-purple-400 flex-shrink-0" />
              <span>Cam kết bảo mật: 100% riêng tư dữ liệu cá nhân sinh viên, không bảng điểm công khai.</span>
            </div>
          </div>

          {/* 4 Môn học */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold tracking-wider uppercase text-purple-300">
              Chương trình 4 Môn học
            </h4>
            <ul className="space-y-2 text-sm text-purple-200">
              <li>
                <button
                  onClick={() => handleCourse('tlhdc')}
                  className="hover:text-white transition-colors flex items-center space-x-2"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-purple-400"></span>
                  <span>Tâm lý học đại cương (300 câu)</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleCourse('tlhql')}
                  className="hover:text-white transition-colors flex items-center space-x-2"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-purple-400"></span>
                  <span>Tâm lý học quản lý (300 câu)</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleCourse('tlkh')}
                  className="hover:text-white transition-colors flex items-center space-x-2"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-purple-400"></span>
                  <span>Tâm lý khách hàng (300 câu)</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleCourse('ddkd')}
                  className="hover:text-white transition-colors flex items-center space-x-2"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-purple-400"></span>
                  <span>Đạo đức kinh doanh & VHDN (300 câu)</span>
                </button>
              </li>
            </ul>
          </div>

          {/* Tiêu chuẩn EdTech */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold tracking-wider uppercase text-purple-300">
              Chuẩn mực Khảo thí
            </h4>
            <ul className="space-y-2 text-sm text-purple-200">
              <li className="flex items-center space-x-2">
                <ShieldCheck className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                <span>Ngân hàng 1.200 câu hỏi chuẩn hóa</span>
              </li>
              <li className="flex items-center space-x-2">
                <ShieldCheck className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                <span>Phân loại 4 mức nhận thức Bloom</span>
              </li>
              <li className="flex items-center space-x-2">
                <ShieldCheck className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                <span>Giải thích chi tiết & trích dẫn nguồn</span>
              </li>
              <li className="flex items-center space-x-2">
                <ShieldCheck className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                <span>Chống gian lận & thi thử không giới hạn</span>
              </li>
            </ul>
          </div>

          {/* Quản lý dự án & Liên hệ */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold tracking-wider uppercase text-purple-300">
              Quản trị Dự án
            </h4>
            <p className="text-xs text-purple-200/80 leading-relaxed">
              Dự án giáo dục độc lập Huỳnh Thị Thiệt, phục vụ công tác giảng dạy và ôn tập cho sinh viên.
            </p>
            <div className="text-xs text-purple-300 space-y-1.5 pt-1">
              <div className="flex items-center space-x-2">
                <Mail className="w-4 h-4 text-purple-400" />
                <span>dinhtk@kthcm.edu.vn</span>
              </div>
              <div className="text-purple-400 text-[11px]">
                (Sử dụng khi được cấp quyền theo quy định dự án)
              </div>
            </div>
            <div className="pt-2">
              <button
                onClick={() => {
                  setCurrentView('admin');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-purple-700/60 hover:bg-purple-600/80 text-xs text-purple-200 border border-purple-500/40 transition-colors"
              >
                <span>Cổng giảng viên đăng nhập</span>
                <span className="text-[10px] bg-purple-500 px-1.5 py-0.2 rounded text-white">Admin</span>
              </button>
            </div>
          </div>
        </div>

        {/* Copyright notice */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-purple-300/80 space-y-4 sm:space-y-0">
          <div>
            © {new Date().getFullYear()} Bản quyền thuộc về Giảng viên Huỳnh Thị Thiệt. Mọi quyền được bảo lưu.
          </div>
          <div className="flex space-x-6">
            <span className="hover:text-white transition-colors cursor-pointer" onClick={() => setCurrentView('learning')}>
              Đề cương môn học
            </span>
            <span className="hover:text-white transition-colors cursor-pointer" onClick={() => setCurrentView('quiz')}>
              Luyện trắc nghiệm
            </span>
            <span className="hover:text-white transition-colors cursor-pointer" onClick={() => setCurrentView('history')}>
              Lịch sử cá nhân
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
