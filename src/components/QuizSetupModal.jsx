import React, { useState } from 'react';
import { X, Sparkles, Clock, BookOpen, Layers, CheckCircle2, Sliders } from 'lucide-react';
import { manifest } from '../data/questions';

export default function QuizSetupModal({ isOpen, onClose, onStartQuiz, defaultCourseId = 'tlhdc' }) {
  if (!isOpen) return null;

  const [selectedCourse, setSelectedCourse] = useState(defaultCourseId);
  const [selectedChapter, setSelectedChapter] = useState('all');
  const [questionCount, setQuestionCount] = useState(20);
  const [timeLimit, setTimeLimit] = useState(20); // in minutes, 0 means unlimited
  const [selectedLevel, setSelectedLevel] = useState('all');

  const currentCourseObj = manifest.courses.find((c) => c.id === selectedCourse) || manifest.courses[0];

  const handleStart = () => {
    onStartQuiz({
      courseId: selectedCourse,
      chapterId: selectedChapter,
      count: Number(questionCount),
      durationMinutes: Number(timeLimit),
      level: selectedLevel
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-purple-950/60 backdrop-blur-sm animate-fadeIn">
      <div className="relative w-full max-w-2xl bg-white rounded-3xl shadow-3d-lg border border-purple-200 overflow-hidden transform transition-all">
        {/* Header with Royal Purple gradient */}
        <div className="bg-gradient-royal p-6 text-white flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-white/15 flex items-center justify-center backdrop-blur-md">
              <Sliders className="w-5 h-5 text-purple-200" />
            </div>
            <div>
              <h3 className="text-xl font-heading font-black">Cấu hình Đề Luyện Trắc Nghiệm</h3>
              <p className="text-xs text-purple-200/90">
                Tùy biến môn học, chương, số câu hỏi và thời gian theo nhu cầu học tập
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-white/80 hover:text-white hover:bg-white/10 rounded-xl transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 space-y-6 max-h-[75vh] overflow-y-auto">
          {/* 1. Chọn Môn Học */}
          <div className="space-y-2">
            <label className="block text-sm font-bold text-purple-900 flex items-center space-x-1.5">
              <BookOpen className="w-4 h-4 text-purple-primary" />
              <span>1. Chọn Môn học:</span>
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {manifest.courses.map((course) => (
                <button
                  key={course.id}
                  type="button"
                  onClick={() => {
                    setSelectedCourse(course.id);
                    setSelectedChapter('all');
                  }}
                  className={`p-3.5 rounded-2xl text-left border transition-all flex items-center justify-between ${
                    selectedCourse === course.id
                      ? 'border-purple-primary bg-purple-50 ring-2 ring-purple-300'
                      : 'border-slate-200 hover:border-purple-200 hover:bg-slate-50'
                  }`}
                >
                  <div>
                    <div className="text-sm font-bold text-slate-800">{course.name}</div>
                    <div className="text-xs text-purple-600 font-medium">
                      {course.chaptersCount} chương · {course.questionCount} câu hỏi
                    </div>
                  </div>
                  {selectedCourse === course.id && (
                    <CheckCircle2 className="w-5 h-5 text-purple-primary flex-shrink-0 ml-2" />
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* 2. Chọn Chương học */}
          <div className="space-y-2">
            <label className="block text-sm font-bold text-purple-900 flex items-center space-x-1.5">
              <Layers className="w-4 h-4 text-purple-primary" />
              <span>2. Phạm vi Chương học:</span>
            </label>
            <select
              value={selectedChapter}
              onChange={(e) => setSelectedChapter(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-purple-200 bg-purple-50/50 text-slate-800 font-medium focus:ring-2 focus:ring-purple-primary focus:outline-none"
            >
              <option value="all">★ Tất cả các chương (Đề tổng hợp môn)</option>
              {currentCourseObj.chapters.map((ch) => (
                <option key={ch.id} value={ch.id}>
                  {ch.name} ({ch.questions} câu)
                </option>
              ))}
            </select>
          </div>

          {/* 3. Số câu hỏi & Thời gian làm bài */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Số câu */}
            <div className="space-y-2">
              <label className="block text-sm font-bold text-purple-900">3. Số lượng câu hỏi:</label>
              <div className="grid grid-cols-4 gap-2">
                {[10, 20, 30, 50].map((num) => (
                  <button
                    key={num}
                    type="button"
                    onClick={() => setQuestionCount(num)}
                    className={`py-2 rounded-xl text-sm font-bold border transition-all ${
                      questionCount === num
                        ? 'bg-purple-primary text-white border-purple-primary shadow-sm'
                        : 'border-slate-200 text-slate-700 hover:bg-purple-50'
                    }`}
                  >
                    {num} câu
                  </button>
                ))}
              </div>
            </div>

            {/* Thời gian */}
            <div className="space-y-2">
              <label className="block text-sm font-bold text-purple-900 flex items-center space-x-1">
                <Clock className="w-4 h-4 text-purple-primary" />
                <span>4. Thời gian làm bài:</span>
              </label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { label: '15 phút', val: 15 },
                  { label: '30 phút', val: 30 },
                  { label: 'Tự do', val: 0 }
                ].map((item) => (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => setTimeLimit(item.val)}
                    className={`py-2 rounded-xl text-xs font-bold border transition-all ${
                      timeLimit === item.val
                        ? 'bg-purple-primary text-white border-purple-primary shadow-sm'
                        : 'border-slate-200 text-slate-700 hover:bg-purple-50'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* 4. Mức độ nhận thức (Bloom) */}
          <div className="space-y-2">
            <label className="block text-sm font-bold text-purple-900">
              5. Mức độ nhận thức (Tùy chọn):
            </label>
            <div className="flex flex-wrap gap-2">
              {['all', 'Nhận biết', 'Thông hiểu', 'Vận dụng', 'Vận dụng cao'].map((lvl) => (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => setSelectedLevel(lvl)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all ${
                    selectedLevel === lvl
                      ? 'bg-purple-800 text-white border-purple-800'
                      : 'border-slate-200 text-slate-600 hover:bg-purple-50'
                  }`}
                >
                  {lvl === 'all' ? 'Tất cả mức độ' : lvl}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="p-6 bg-slate-50 border-t border-purple-100 flex items-center justify-between">
          <button
            onClick={onClose}
            className="px-5 py-2.5 rounded-xl text-sm font-semibold text-slate-600 hover:bg-slate-200 transition-colors"
          >
            Hủy bỏ
          </button>
          <button
            onClick={handleStart}
            className="px-8 py-3 rounded-xl text-sm font-bold bg-gradient-to-r from-[#8B5CF6] via-[#6633A6] to-[#32105F] text-white btn-3d shadow-3d-md flex items-center space-x-2"
          >
            <Sparkles className="w-4 h-4 text-purple-200" />
            <span>Bắt Đầu Làm Bài</span>
          </button>
        </div>
      </div>
    </div>
  );
}
