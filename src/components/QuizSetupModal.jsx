import React, { useState, useEffect } from 'react';
import { X, Sparkles, Clock, BookOpen, Layers, CheckCircle2, AlertTriangle, FileCheck } from 'lucide-react';
import { manifest, questionsByCourse } from '../data/questions';
import {
  EXAM_MODES,
  getApprovedChapterCount,
  getApprovedCourseCount
} from '../utils/examGenerator';

export default function QuizSetupModal({
  isOpen,
  onClose,
  onStartQuiz,
  defaultCourseId = 'tlhdc',
  defaultMode = 'chapter',
  defaultChapterId = null,
  isStarting = false,
  startError = ''
}) {
  const [mode, setMode] = useState(defaultMode || 'chapter');
  const [selectedCourse, setSelectedCourse] = useState(defaultCourseId || 'tlhdc');
  const [selectedChapter, setSelectedChapter] = useState(defaultChapterId ? String(defaultChapterId) : '1');

  useEffect(() => {
    if (isOpen) {
      const courseId = defaultCourseId || 'tlhdc';
      setSelectedCourse(courseId);
      setMode(defaultMode || 'chapter');
      const courseObj = manifest.courses.find((c) => c.id === courseId) || manifest.courses[0];
      const firstChapter = courseObj?.chapters?.[0]?.id ? String(courseObj.chapters[0].id) : '1';
      setSelectedChapter(defaultChapterId ? String(defaultChapterId) : firstChapter);
    }
  }, [isOpen, defaultCourseId, defaultMode, defaultChapterId]);

  if (!isOpen) return null;

  const currentCourseObj = manifest.courses.find((c) => c.id === selectedCourse) || manifest.courses[0];
  const courseQuestions = questionsByCourse[selectedCourse] || [];

  const approvedInCourse = getApprovedCourseCount(courseQuestions);
  const approvedInChapter = getApprovedChapterCount(courseQuestions, selectedChapter);

  const isChapterMode = mode === 'chapter';
  const requiredCount = isChapterMode ? EXAM_MODES.chapter.questionCount : EXAM_MODES.mock.questionCount;
  const durationMinutes = isChapterMode ? EXAM_MODES.chapter.durationMinutes : EXAM_MODES.mock.durationMinutes;
  const availableCount = isChapterMode ? approvedInChapter : approvedInCourse;
  const hasEnoughQuestions = availableCount >= requiredCount;

  const currentChapterObj = currentCourseObj.chapters.find(
    (ch) => String(ch.id) === String(selectedChapter)
  );

  const handleCourseChange = (courseId) => {
    setSelectedCourse(courseId);
    const nextCourse = manifest.courses.find((c) => c.id === courseId) || manifest.courses[0];
    setSelectedChapter(String(nextCourse?.chapters?.[0]?.id || 1));
  };

  const handleStart = () => {
    if (!hasEnoughQuestions || isStarting) return;
    onStartQuiz({
      mode,
      courseId: selectedCourse,
      chapterId: isChapterMode ? String(selectedChapter) : 'all',
      count: requiredCount,
      durationMinutes
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-purple-950/60 backdrop-blur-sm animate-fadeIn"
      role="dialog"
      aria-modal="true"
      aria-labelledby="quiz-setup-title"
    >
      <div className="relative w-full max-w-2xl bg-white rounded-3xl shadow-3d-lg border border-purple-200 overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-royal p-5 sm:p-6 text-white flex items-center justify-between gap-3">
          <div className="flex items-center space-x-3">
            <div className="w-11 h-11 rounded-xl bg-white/15 flex items-center justify-center shrink-0">
              <FileCheck className="w-5 h-5 text-purple-200" />
            </div>
            <div>
              <h3 id="quiz-setup-title" className="text-lg sm:text-xl font-heading font-black">
                Chọn Hình Thức Làm Bài Trắc Nghiệm
              </h3>
              <p className="text-xs sm:text-sm text-purple-200">
                Toàn bộ câu hỏi hiển thị trên cùng một trang, chấm điểm theo thang 100
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng cửa sổ chọn đề"
            className="min-w-[44px] min-h-[44px] flex items-center justify-center text-white/80 hover:text-white hover:bg-white/10 rounded-xl transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-5 sm:p-6 space-y-6 max-h-[75vh] overflow-y-auto">
          {/* 1. Chọn hình thức làm bài */}
          <div className="space-y-2.5">
            <label className="block text-sm font-bold text-purple-950">
              1. Chọn hình thức làm bài
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setMode('chapter')}
                className={`p-4 rounded-2xl text-left border-2 transition-all min-h-[96px] ${
                  isChapterMode
                    ? 'border-purple-primary bg-purple-50 shadow-3d-sm'
                    : 'border-slate-200 hover:border-purple-300 bg-white'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-base font-heading font-black text-purple-950">
                    Ôn tập theo chương
                  </span>
                  {isChapterMode && <CheckCircle2 className="w-5 h-5 text-purple-primary shrink-0" />}
                </div>
                <div className="mt-1.5 flex flex-wrap gap-1.5 text-xs font-bold text-purple-800">
                  <span className="px-2 py-0.5 rounded-md bg-purple-100">20 câu</span>
                  <span className="px-2 py-0.5 rounded-md bg-purple-100">45 phút</span>
                  <span className="px-2 py-0.5 rounded-md bg-purple-100">5 điểm/câu</span>
                </div>
                <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                  Lấy ngẫu nhiên đúng 20 câu đã duyệt trong chương được chọn, không lấy câu ngoài chương.
                </p>
              </button>

              <button
                type="button"
                onClick={() => setMode('mock')}
                className={`p-4 rounded-2xl text-left border-2 transition-all min-h-[96px] ${
                  !isChapterMode
                    ? 'border-purple-primary bg-purple-50 shadow-3d-sm'
                    : 'border-slate-200 hover:border-purple-300 bg-white'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-base font-heading font-black text-purple-950">
                    Thi thử môn học
                  </span>
                  {!isChapterMode && <CheckCircle2 className="w-5 h-5 text-purple-primary shrink-0" />}
                </div>
                <div className="mt-1.5 flex flex-wrap gap-1.5 text-xs font-bold text-purple-800">
                  <span className="px-2 py-0.5 rounded-md bg-purple-100">40 câu</span>
                  <span className="px-2 py-0.5 rounded-md bg-purple-100">60 phút</span>
                  <span className="px-2 py-0.5 rounded-md bg-purple-100">2,5 điểm/câu</span>
                </div>
                <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                  Lấy ngẫu nhiên 40 câu đã duyệt từ các chương của môn học, phân bổ hợp lý theo chương và mức độ.
                </p>
              </button>
            </div>
          </div>

          {/* 2. Chọn Môn học */}
          <div className="space-y-2.5">
            <label className="text-sm font-bold text-purple-950 flex items-center space-x-1.5">
              <BookOpen className="w-4 h-4 text-purple-primary" />
              <span>2. Chọn môn học</span>
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {manifest.courses.map((course) => {
                const count = getApprovedCourseCount(questionsByCourse[course.id] || []);
                return (
                  <button
                    key={course.id}
                    type="button"
                    onClick={() => handleCourseChange(course.id)}
                    className={`p-3.5 rounded-2xl text-left border transition-all flex items-center justify-between min-h-[60px] ${
                      selectedCourse === course.id
                        ? 'border-purple-primary bg-purple-50 ring-2 ring-purple-300'
                        : 'border-slate-200 hover:border-purple-200 hover:bg-slate-50'
                    }`}
                  >
                    <div>
                      <div className="text-sm font-bold text-slate-900">{course.name}</div>
                      <div className="text-xs text-purple-700 font-medium mt-0.5">
                        {course.chaptersCount} chương · {count} câu đã duyệt
                      </div>
                    </div>
                    {selectedCourse === course.id && (
                      <CheckCircle2 className="w-5 h-5 text-purple-primary shrink-0 ml-2" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* 3. Chọn Chương (chỉ khi Ôn tập theo chương) */}
          {isChapterMode ? (
            <div className="space-y-2">
              <label htmlFor="chapter-select" className="text-sm font-bold text-purple-950 flex items-center space-x-1.5">
                <Layers className="w-4 h-4 text-purple-primary" />
                <span>3. Chọn chương ôn tập</span>
              </label>
              <select
                id="chapter-select"
                value={selectedChapter}
                onChange={(e) => setSelectedChapter(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-purple-200 bg-purple-50/50 text-sm text-slate-900 font-medium focus:ring-2 focus:ring-purple-primary focus:outline-none min-h-[48px]"
              >
                {currentCourseObj.chapters.map((ch) => {
                  const chCount = getApprovedChapterCount(courseQuestions, ch.id);
                  return (
                    <option key={ch.id} value={ch.id}>
                      {ch.name} ({chCount} câu đã duyệt)
                    </option>
                  );
                })}
              </select>
            </div>
          ) : (
            <div className="p-4 rounded-2xl bg-purple-50 border border-purple-200 text-sm text-purple-950 flex items-start space-x-3">
              <Layers className="w-5 h-5 text-purple-primary shrink-0 mt-0.5" />
              <div className="space-y-1">
                <div className="font-bold">Phạm vi đề thi thử: Toàn bộ {currentCourseObj.chaptersCount} chương</div>
                <p className="text-xs text-slate-700 leading-relaxed">
                  Đề thi được rút ngẫu nhiên đúng 40 câu từ ngân hàng {approvedInCourse} câu đã duyệt của môn {currentCourseObj.name}, phân bổ cân đối giữa các chương và 4 mức nhận thức.
                </p>
              </div>
            </div>
          )}

          {/* Thông tin thời gian và thang điểm */}
          <div className="grid grid-cols-3 gap-3 p-4 rounded-2xl bg-slate-50 border border-slate-200 text-center">
            <div>
              <div className="text-xs text-slate-500 font-medium">Số câu hỏi</div>
              <div className="text-lg font-heading font-black text-purple-950">{requiredCount} câu</div>
            </div>
            <div className="border-x border-slate-200">
              <div className="text-xs text-slate-500 font-medium flex items-center justify-center space-x-1">
                <Clock className="w-3.5 h-3.5 text-purple-primary" />
                <span>Thời gian</span>
              </div>
              <div className="text-lg font-heading font-black text-purple-950">{durationMinutes} phút</div>
            </div>
            <div>
              <div className="text-xs text-slate-500 font-medium">Thang điểm</div>
              <div className="text-lg font-heading font-black text-purple-primary">100 điểm</div>
            </div>
          </div>

          {/* Cảnh báo thiếu câu hỏi được duyệt */}
          {!hasEnoughQuestions && (
            <div className="p-4 rounded-2xl bg-rose-50 border border-rose-300 text-rose-900 text-sm flex items-start space-x-3" role="alert">
              <AlertTriangle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
              <div>
                <div className="font-bold">Chưa đủ câu hỏi được duyệt</div>
                <p className="text-xs mt-1 leading-relaxed">
                  {isChapterMode
                    ? `${currentChapterObj?.name || `Chương ${selectedChapter}`} hiện chỉ có ${availableCount}/${requiredCount} câu hỏi được duyệt. Hệ thống không lấy câu ngoài chương.`
                    : `Môn ${currentCourseObj.name} hiện chỉ có ${availableCount}/${requiredCount} câu hỏi được duyệt, chưa đủ điều kiện tạo đề thi thử 40 câu.`}
                </p>
              </div>
            </div>
          )}

          {startError && (
            <div className="p-4 rounded-2xl bg-rose-50 border border-rose-300 text-rose-900 text-sm flex items-start space-x-3" role="alert">
              <AlertTriangle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
              <span>{startError}</span>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-5 sm:p-6 bg-slate-50 border-t border-purple-100 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-3 rounded-xl text-sm font-semibold text-slate-700 hover:bg-slate-200 transition-colors min-h-[44px]"
          >
            Hủy bỏ
          </button>
          <button
            type="button"
            disabled={!hasEnoughQuestions || isStarting}
            onClick={handleStart}
            className="px-7 py-3 rounded-xl text-sm font-bold bg-gradient-to-r from-[#8B5CF6] via-[#6633A6] to-[#32105F] text-white btn-3d shadow-3d-md flex items-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed min-h-[44px]"
          >
            <Sparkles className="w-4 h-4 text-purple-200" />
            <span>{isStarting ? 'Đang tạo phiên thi...' : 'Bắt Đầu Làm Bài'}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
