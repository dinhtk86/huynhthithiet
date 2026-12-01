import React from 'react';
import { GraduationCap, ShieldCheck, Mail, Lock } from 'lucide-react';
import { manifest, questionsByCourse } from '../data/questions';
import { getApprovedCourseCount } from '../utils/examGenerator';

export default function Footer({ setCurrentView, setSelectedCourse }) {
  const handleCourse = (id) => {
    setSelectedCourse(id);
    setCurrentView('course', id);
  };

  return (
    <footer className="bg-gradient-to-b from-[#32105F] to-[#1D083B] text-white pt-14 pb-10 border-t border-purple-800/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-10 border-b border-purple-700/50">
          {/* Giới thiệu */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-xl bg-purple-primary flex items-center justify-center text-white ring-2 ring-purple-400">
                <GraduationCap className="w-6 h-6" />
              </div>
              <span className="text-xl font-heading font-black tracking-tight text-white">
                HUỲNH THỊ THIỆT
              </span>
            </div>
            <p className="text-sm text-purple-200 leading-relaxed">
              Website giáo dục số hóa giáo trình, ôn tập theo chương và thi thử trắc nghiệm dành cho sinh viên chuyên ngành Quản trị kinh doanh.
            </p>
            <div className="flex items-start space-x-2 text-xs text-purple-200 bg-purple-900/60 p-3 rounded-xl border border-purple-700/60">
              <Lock className="w-4 h-4 text-purple-300 shrink-0 mt-0.5" />
              <span>Lịch sử làm bài được lưu riêng tư trên thiết bị cá nhân, không công khai danh sách hay điểm số của sinh viên khác.</span>
            </div>
          </div>

          {/* 4 Môn học */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold tracking-wider uppercase text-purple-200">
              4 Môn Học Chuyên Ngành
            </h4>
            <ul className="space-y-2.5 text-sm text-purple-100">
              {manifest.courses.map((course) => {
                const count = getApprovedCourseCount(questionsByCourse[course.id] || []);
                return (
                  <li key={course.id}>
                    <button
                      type="button"
                      onClick={() => handleCourse(course.id)}
                      className="hover:text-white transition-colors flex items-start space-x-2 text-left"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-purple-300 mt-2 shrink-0"></span>
                      <span>{course.name} ({count} câu)</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Hình thức khảo thí */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold tracking-wider uppercase text-purple-200">
              Quy Chuẩn Làm Bài
            </h4>
            <ul className="space-y-2.5 text-sm text-purple-100">
              <li className="flex items-start space-x-2">
                <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>Ôn tập theo chương: 20 câu, 45 phút, 5 điểm mỗi câu</span>
              </li>
              <li className="flex items-start space-x-2">
                <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>Thi thử môn học: 40 câu, 60 phút, 2,5 điểm mỗi câu</span>
              </li>
              <li className="flex items-start space-x-2">
                <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>Hiển thị toàn bộ câu hỏi trên cùng một trang</span>
              </li>
              <li className="flex items-start space-x-2">
                <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>Đồng hồ và thời hạn do máy chủ quản lý</span>
              </li>
            </ul>
          </div>

          {/* Liên hệ và hỗ trợ */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold tracking-wider uppercase text-purple-200">
              Liên Hệ và Hỗ Trợ
            </h4>
            <p className="text-sm text-purple-200 leading-relaxed">
              Mọi góp ý về nội dung giáo trình, câu hỏi ôn tập hoặc hỗ trợ kỹ thuật vui lòng liên hệ qua email giảng viên:
            </p>
            <div className="pt-1">
              <a
                href="mailto:thietht@kthcm.edu.vn"
                className="inline-flex items-center space-x-2 text-sm font-bold text-white hover:text-purple-200 underline underline-offset-4"
              >
                <Mail className="w-4 h-4 text-purple-300 shrink-0" />
                <span>thietht@kthcm.edu.vn</span>
              </a>
            </div>
            <div className="pt-2">
              <button
                type="button"
                onClick={() => setCurrentView('admin')}
                className="inline-flex items-center space-x-2 px-3.5 py-2 rounded-xl bg-purple-700/70 hover:bg-purple-600 text-xs font-bold text-purple-100 border border-purple-500/50 transition-colors min-h-[40px]"
              >
                <span>Cổng quản trị giảng viên</span>
              </button>
            </div>
          </div>
        </div>

        {/* Bản quyền */}
        <div className="pt-7 flex flex-col sm:flex-row items-center justify-between text-xs text-purple-200/90 gap-4">
          <div>
            © {new Date().getFullYear()} Website giáo dục Huỳnh Thị Thiệt.
          </div>
          <div className="flex flex-wrap items-center gap-5">
            <button type="button" className="hover:text-white transition-colors" onClick={() => setCurrentView('learning')}>
              Giáo trình môn học
            </button>
            <button type="button" className="hover:text-white transition-colors" onClick={() => setCurrentView('quiz')}>
              Ôn tập theo chương
            </button>
            <button type="button" className="hover:text-white transition-colors" onClick={() => setCurrentView('mock')}>
              Thi thử 40 câu
            </button>
            <button type="button" className="hover:text-white transition-colors" onClick={() => setCurrentView('history')}>
              Lịch sử cá nhân
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
