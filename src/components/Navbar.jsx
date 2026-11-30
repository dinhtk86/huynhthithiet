import React, { useState } from 'react';
import { BookOpen, GraduationCap, Award, History, Shield, Menu, X, ChevronDown, Sparkles } from 'lucide-react';

export default function Navbar({ currentView, setCurrentView, selectedCourse, setSelectedCourse }) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isCourseDropdownOpen, setIsCourseDropdownOpen] = useState(false);

  const courses = [
    { id: 'tlhdc', name: 'Tâm lý học đại cương' },
    { id: 'tlhql', name: 'Tâm lý học quản lý' },
    { id: 'tlkh', name: 'Tâm lý khách hàng' },
    { id: 'ddkd', name: 'Đạo đức kinh doanh & VHDN' }
  ];

  const handleNav = (view, courseId = null) => {
    setCurrentView(view);
    if (courseId) {
      setSelectedCourse(courseId);
    }
    setIsMobileMenuOpen(false);
    setIsCourseDropdownOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-50 glass-purple border-b border-purple-200/60 shadow-sm transition-all duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Brand Logo */}
          <button
            onClick={() => handleNav('home')}
            className="flex items-center space-x-3.5 group text-left focus:outline-none"
          >
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#8B5CF6] via-[#6633A6] to-[#32105F] flex items-center justify-center shadow-3d-sm group-hover:scale-105 transition-transform duration-200 ring-2 ring-purple-300/50">
              <GraduationCap className="w-7 h-7 text-white drop-shadow" />
            </div>
            <div>
              <span className="block text-xl font-heading font-black tracking-tight text-purple-900 group-hover:text-purple-600 transition-colors">
                HUỲNH THỊ THIỆT
              </span>
              <span className="block text-xs font-medium text-purple-600/85 tracking-wider uppercase">
                EdTech & Khảo Thí Trắc Nghiệm
              </span>
            </div>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-1.5">
            <button
              onClick={() => handleNav('home')}
              className={`px-3.5 py-2 rounded-xl text-sm font-semibold transition-all duration-150 ${
                currentView === 'home'
                  ? 'bg-purple-primary text-white shadow-3d-sm'
                  : 'text-slate-700 hover:text-purple-primary hover:bg-purple-100/60'
              }`}
            >
              Trang chủ
            </button>

            <button
              onClick={() => handleNav('learning')}
              className={`px-3.5 py-2 rounded-xl text-sm font-semibold transition-all duration-150 ${
                currentView === 'learning'
                  ? 'bg-purple-primary text-white shadow-3d-sm'
                  : 'text-slate-700 hover:text-purple-primary hover:bg-purple-100/60'
              }`}
            >
              Cổng học tập
            </button>

            {/* Courses Dropdown */}
            <div className="relative">
              <button
                onClick={() => setIsCourseDropdownOpen(!isCourseDropdownOpen)}
                className={`flex items-center space-x-1 px-3.5 py-2 rounded-xl text-sm font-semibold transition-all duration-150 ${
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
                  className="absolute left-0 mt-2 w-72 rounded-2xl bg-white shadow-3d-lg border border-purple-200/80 py-2.5 z-50 animate-fadeIn"
                  onMouseLeave={() => setIsCourseDropdownOpen(false)}
                >
                  <div className="px-4 py-1.5 text-xs font-bold text-purple-800 uppercase tracking-wider border-b border-purple-100">
                    Chuyên ngành Quản trị
                  </div>
                  {courses.map((c) => (
                    <button
                      key={c.id}
                      onClick={() => handleNav('course', c.id)}
                      className={`w-full text-left px-4 py-2.5 text-sm font-medium hover:bg-purple-50 transition-colors flex items-center justify-between ${
                        currentView === 'course' && selectedCourse === c.id
                          ? 'text-purple-primary font-bold bg-purple-50/80'
                          : 'text-slate-700'
                      }`}
                    >
                      <span>{c.name}</span>
                      <span className="text-xs px-2 py-0.5 rounded-full bg-purple-100 text-purple-700 font-semibold">
                        300 câu
                      </span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            <button
              onClick={() => handleNav('quiz')}
              className={`flex items-center space-x-1.5 px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-150 ${
                currentView === 'quiz'
                  ? 'bg-purple-primary text-white shadow-3d-sm'
                  : 'text-purple-700 bg-purple-100/80 hover:bg-purple-200/70'
              }`}
            >
              <Sparkles className="w-4 h-4 text-purple-500" />
              <span>Luyện trắc nghiệm</span>
            </button>

            <button
              onClick={() => handleNav('history')}
              className={`flex items-center space-x-1 px-3 py-2 rounded-xl text-sm font-medium transition-all duration-150 ${
                currentView === 'history'
                  ? 'bg-purple-primary text-white shadow-3d-sm'
                  : 'text-slate-600 hover:text-purple-primary hover:bg-purple-100/60'
              }`}
              title="Lịch sử làm bài cá nhân (Bảo mật riêng tư)"
            >
              <History className="w-4 h-4" />
              <span>Lịch sử</span>
            </button>

            <button
              onClick={() => handleNav('admin')}
              className={`flex items-center space-x-1.5 ml-2 px-3.5 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all duration-150 ${
                currentView === 'admin'
                  ? 'bg-purple-royal text-white shadow-3d-sm'
                  : 'text-purple-royal bg-purple-canvas hover:bg-purple-200/80 border border-purple-300/60'
              }`}
            >
              <Shield className="w-3.5 h-3.5 text-purple-primary" />
              <span>Giảng viên</span>
            </button>
          </nav>

          {/* Mobile Menu Button */}
          <div className="flex items-center lg:hidden space-x-2">
            <button
              onClick={() => handleNav('quiz')}
              className="px-3 py-1.5 text-xs font-bold rounded-lg bg-purple-primary text-white flex items-center space-x-1"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Thi thử</span>
            </button>
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 rounded-xl text-purple-900 hover:bg-purple-100/80 focus:outline-none"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-white/95 backdrop-blur-xl border-b border-purple-200 px-4 pt-3 pb-6 space-y-2 animate-fadeIn">
          <button
            onClick={() => handleNav('home')}
            className="w-full text-left px-3 py-2.5 rounded-xl font-semibold text-slate-800 hover:bg-purple-50"
          >
            Trang chủ
          </button>
          <button
            onClick={() => handleNav('learning')}
            className="w-full text-left px-3 py-2.5 rounded-xl font-semibold text-slate-800 hover:bg-purple-50"
          >
            Cổng học tập
          </button>
          
          <div className="pt-2 pb-1 border-t border-purple-100">
            <div className="px-3 text-xs font-bold text-purple-800 uppercase tracking-wider mb-1">
              4 Môn học chuyên ngành
            </div>
            {courses.map((c) => (
              <button
                key={c.id}
                onClick={() => handleNav('course', c.id)}
                className="w-full text-left px-3 py-2 text-sm text-slate-700 hover:bg-purple-50 rounded-lg flex items-center justify-between"
              >
                <span>{c.name}</span>
                <span className="text-xs text-purple-600 font-semibold">300 câu</span>
              </button>
            ))}
          </div>

          <div className="pt-2 border-t border-purple-100 space-y-2">
            <button
              onClick={() => handleNav('quiz')}
              className="w-full text-left px-3 py-2.5 rounded-xl font-bold bg-purple-primary text-white flex items-center space-x-2"
            >
              <Sparkles className="w-4 h-4" />
              <span>Luyện thi trắc nghiệm (1.200 câu)</span>
            </button>
            <button
              onClick={() => handleNav('history')}
              className="w-full text-left px-3 py-2.5 rounded-xl font-medium text-slate-700 hover:bg-purple-50 flex items-center space-x-2"
            >
              <History className="w-4 h-4 text-purple-600" />
              <span>Lịch sử ôn tập cá nhân</span>
            </button>
            <button
              onClick={() => handleNav('admin')}
              className="w-full text-left px-3 py-2.5 rounded-xl font-bold bg-purple-canvas text-purple-royal border border-purple-300 flex items-center space-x-2"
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
