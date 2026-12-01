import React, { useState } from 'react';
import { GraduationCap, History, Shield, Menu, X, ChevronDown, Sparkles, Clock } from 'lucide-react';
import { manifest, questionsByCourse } from '../data/questions';
import { getApprovedCourseCount } from '../utils/examGenerator';

export default function Navbar({
  currentView,
  setCurrentView,
  selectedCourse,
  setSelectedCourse,
  hasActiveQuiz = false,
  onResumeQuiz
}) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isCourseDropdownOpen, setIsCourseDropdownOpen] = useState(false);

  const courses = manifest.courses.map((c) => ({
    id: c.id,
    name: c.name,
    count: getApprovedCourseCount(questionsByCourse[c.id] || [])
  }));

  const handleNav = (view, courseId = null) => {
    setCurrentView(view, courseId);
    if (courseId) {
      setSelectedCourse(courseId);
    }
    setIsMobileMenuOpen(false);
    setIsCourseDropdownOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 glass-purple border-b border-purple-200/60 shadow-sm transition-all duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Thương hiệu */}
          <button
            type="button"
            onClick={() => handleNav('home')}
            className="flex items-center space-x-2.5 sm:space-x-3 group text-left focus:outline-none min-h-[44px] min-w-0"
          >
            <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-2xl bg-gradient-to-br from-[#8B5CF6] via-[#6633A6] to-[#32105F] flex items-center justify-center shadow-3d-sm group-hover:scale-105 transition-transform duration-200 ring-2 ring-purple-300/50 shrink-0">
              <GraduationCap className="w-5 h-5 sm:w-6 sm:h-6 text-white drop-shadow" />
            </div>
            <div className="min-w-0">
              <span className="block text-base sm:text-xl font-heading font-black tracking-tight text-purple-950 group-hover:text-purple-primary transition-colors truncate">
                HUỲNH THỊ THIỆT
              </span>
              <span className="block text-[11px] sm:text-xs font-semibold text-purple-700 tracking-wide truncate">
                Học Tập và Khảo Thí Trực Tuyến
              </span>
            </div>
          </button>

          {/* Menu Desktop */}
          <nav className="hidden lg:flex items-center space-x-1.5" aria-label="Điều hướng chính">
            <button
              type="button"
              onClick={() => handleNav('home')}
              className={`px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-colors min-h-[44px] ${
                currentView === 'home'
                  ? 'bg-purple-primary text-white shadow-3d-sm'
                  : 'text-slate-700 hover:text-purple-primary hover:bg-purple-100/60'
              }`}
            >
              Trang chủ
            </button>

            <button
              type="button"
              onClick={() => handleNav('learning')}
              className={`px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-colors min-h-[44px] ${
                currentView === 'learning'
                  ? 'bg-purple-primary text-white shadow-3d-sm'
                  : 'text-slate-700 hover:text-purple-primary hover:bg-purple-100/60'
              }`}
            >
              Học liệu
            </button>

            {/* Menu thả xuống 4 Môn học */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setIsCourseDropdownOpen(!isCourseDropdownOpen)}
                aria-expanded={isCourseDropdownOpen}
                className={`flex items-center space-x-1 px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-colors min-h-[44px] ${
                  currentView === 'course'
                    ? 'bg-purple-100 text-purple-primary'
                    : 'text-slate-700 hover:text-purple-primary hover:bg-purple-100/60'
                }`}
              >
                <span>4 Môn học</span>
                <ChevronDown className="w-4 h-4 ml-0.5 text-purple-600" />
              </button>

              {isCourseDropdownOpen && (
                <div
                  className="absolute left-0 mt-2 w-80 rounded-2xl bg-white shadow-3d-lg border border-purple-200/80 py-2.5 z-50 animate-fadeIn"
                  onMouseLeave={() => setIsCourseDropdownOpen(false)}
                >
                  <div className="px-4 py-1.5 text-xs font-bold text-purple-900 uppercase tracking-wider border-b border-purple-100">
                    Danh sách môn học
                  </div>
                  {courses.map((c) => (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => handleNav('course', c.id)}
                      className={`w-full text-left px-4 py-3 text-sm font-medium hover:bg-purple-50 transition-colors flex items-center justify-between gap-2 min-h-[44px] ${
                        currentView === 'course' && selectedCourse === c.id
                          ? 'text-purple-primary font-bold bg-purple-50/80'
                          : 'text-slate-800'
                      }`}
                    >
                      <span className="leading-snug">{c.name}</span>
                      <span className="text-xs px-2 py-0.5 rounded-full bg-purple-100 text-purple-800 font-semibold shrink-0">
                        {c.count} câu
                      </span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => handleNav('quiz')}
              className="flex items-center space-x-1.5 px-4 py-2.5 rounded-xl text-sm font-bold text-purple-800 bg-purple-100 hover:bg-purple-200/80 transition-colors min-h-[44px]"
            >
              <Sparkles className="w-4 h-4 text-purple-primary" />
              <span>Ôn tập và Thi thử</span>
            </button>

            {hasActiveQuiz && currentView !== 'active-quiz' && (
              <button
                type="button"
                onClick={onResumeQuiz}
                className="flex items-center space-x-1.5 px-3.5 py-2.5 rounded-xl text-xs font-bold bg-amber-100 text-amber-900 border border-amber-300 hover:bg-amber-200 transition-colors min-h-[44px]"
              >
                <Clock className="w-4 h-4" />
                <span>Tiếp tục bài thi</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => handleNav('history')}
              className={`flex items-center space-x-1 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors min-h-[44px] ${
                currentView === 'history'
                  ? 'bg-purple-primary text-white shadow-3d-sm'
                  : 'text-slate-700 hover:text-purple-primary hover:bg-purple-100/60'
              }`}
              title="Lịch sử làm bài cá nhân"
            >
              <History className="w-4 h-4" />
              <span>Lịch sử</span>
            </button>

            <button
              type="button"
              onClick={() => handleNav('admin')}
              className={`flex items-center space-x-1.5 ml-1 px-3.5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-colors min-h-[44px] ${
                currentView === 'admin'
                  ? 'bg-purple-royal text-white shadow-3d-sm'
                  : 'text-purple-royal bg-purple-canvas hover:bg-purple-200/80 border border-purple-300/60'
              }`}
            >
              <Shield className="w-3.5 h-3.5 text-purple-primary" />
              <span>Quản trị</span>
            </button>
          </nav>

          {/* Nút điều khiển trên Mobile */}
          <div className="flex items-center lg:hidden space-x-1.5 shrink-0 ml-2">
            <button
              type="button"
              onClick={() => (hasActiveQuiz && currentView !== 'active-quiz' ? onResumeQuiz() : handleNav('quiz'))}
              className="px-3 py-2 text-xs font-bold rounded-xl bg-purple-primary text-white flex items-center space-x-1 min-h-[44px] whitespace-nowrap shrink-0"
            >
              <Sparkles className="w-3.5 h-3.5 shrink-0" />
              <span>{hasActiveQuiz && currentView !== 'active-quiz' ? 'Làm tiếp' : 'Làm bài'}</span>
            </button>
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-xl text-purple-950 hover:bg-purple-100/80 focus:outline-none shrink-0"
              aria-label="Mở hoặc đóng menu điều hướng"
              aria-expanded={isMobileMenuOpen}
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Menu Mobile */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-purple-200 px-4 pt-3 pb-6 space-y-2 animate-fadeIn">
          <button
            type="button"
            onClick={() => handleNav('home')}
            className="w-full text-left px-3 py-3 rounded-xl font-semibold text-slate-800 hover:bg-purple-50 min-h-[44px]"
          >
            Trang chủ
          </button>
          <button
            type="button"
            onClick={() => handleNav('learning')}
            className="w-full text-left px-3 py-3 rounded-xl font-semibold text-slate-800 hover:bg-purple-50 min-h-[44px]"
          >
            Học liệu và Giáo trình
          </button>

          <div className="pt-2 pb-1 border-t border-purple-100">
            <div className="px-3 text-xs font-bold text-purple-900 uppercase tracking-wider mb-1">
              4 Môn học
            </div>
            {courses.map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => handleNav('course', c.id)}
                className="w-full text-left px-3 py-2.5 text-sm text-slate-800 hover:bg-purple-50 rounded-lg flex items-center justify-between gap-2 min-h-[44px]"
              >
                <span>{c.name}</span>
                <span className="text-xs text-purple-700 font-semibold shrink-0">{c.count} câu</span>
              </button>
            ))}
          </div>

          <div className="pt-2 border-t border-purple-100 space-y-2">
            <button
              type="button"
              onClick={() => handleNav('quiz')}
              className="w-full text-left px-3.5 py-3 rounded-xl font-bold bg-purple-primary text-white flex items-center space-x-2 min-h-[44px]"
            >
              <Sparkles className="w-4 h-4" />
              <span>Ôn tập theo chương và Thi thử</span>
            </button>
            <button
              type="button"
              onClick={() => handleNav('history')}
              className="w-full text-left px-3.5 py-3 rounded-xl font-medium text-slate-800 hover:bg-purple-50 flex items-center space-x-2 min-h-[44px]"
            >
              <History className="w-4 h-4 text-purple-primary" />
              <span>Lịch sử cá nhân</span>
            </button>
            <button
              type="button"
              onClick={() => handleNav('admin')}
              className="w-full text-left px-3.5 py-3 rounded-xl font-bold bg-purple-canvas text-purple-royal border border-purple-300 flex items-center space-x-2 min-h-[44px]"
            >
              <Shield className="w-4 h-4 text-purple-primary" />
              <span>Trang quản trị Giảng viên</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
