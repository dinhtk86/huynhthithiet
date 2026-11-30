import React, { useState } from 'react';
import { 
  ArrowLeft, 
  BookOpen, 
  Layers, 
  Sparkles, 
  CheckCircle2, 
  ChevronRight, 
  Eye, 
  EyeOff, 
  ShieldCheck, 
  FileText, 
  Download,
  BookMarked
} from 'lucide-react';
import CourseIcon3D from '../components/CourseIcon3D';
import DigitalTextbookReader from '../components/DigitalTextbookReader';
import { manifest, questionsByCourse } from '../data/questions';
import { getCourseTextbook } from '../data/textbooks';

export default function SubjectDetailPage({ courseId, onBack, onOpenQuizModal }) {
  const [activeTab, setActiveTab] = useState('textbook'); // 'textbook' | 'chapters' | 'questions'
  const [revealedExplanations, setRevealedExplanations] = useState({});
  const [selectedChapterFilter, setSelectedChapterFilter] = useState('all');

  const courseObj = manifest.courses.find((c) => c.id === courseId) || manifest.courses[0];
  const allCourseQuestions = questionsByCourse[courseId] || [];
  const currentTextbook = getCourseTextbook(courseId);

  const toggleExplanation = (qId) => {
    setRevealedExplanations((prev) => ({
      ...prev,
      [qId]: !prev[qId]
    }));
  };

  const filteredQuestions =
    selectedChapterFilter === 'all'
      ? allCourseQuestions
      : allCourseQuestions.filter((q) => String(q.chapterId) === String(selectedChapterFilter));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8 animate-fadeIn">
      {/* Back button */}
      <button
        onClick={onBack}
        className="inline-flex items-center space-x-2 text-xs font-bold text-purple-primary hover:text-purple-royal transition-colors bg-purple-50 px-3 py-2 rounded-xl border border-purple-200"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Quay lại Cổng Học Tập</span>
      </button>

      {/* Course Hero Banner */}
      <div className="bg-gradient-royal rounded-3xl p-8 sm:p-10 text-white shadow-3d-lg relative overflow-hidden">
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-start space-x-5">
            <CourseIcon3D courseId={courseId} size={72} />
            <div className="space-y-1">
              <div className="flex items-center space-x-2">
                <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-white/20 text-purple-200 uppercase">
                  {courseObj.code}
                </span>
                <span className="text-xs font-semibold text-purple-300">
                  {courseObj.credits} Tín chỉ
                </span>
              </div>
              <h1 className="text-3xl sm:text-4xl font-heading font-black tracking-tight text-white">
                {courseObj.name}
              </h1>
              <p className="text-xs text-purple-200/90 max-w-xl">
                Bộ môn: Khoa Quản trị - Kinh doanh · Giảng viên phụ trách: ThS. Huỳnh Thị Thiệt
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <button
              onClick={() => onOpenQuizModal(courseId)}
              className="px-6 py-3 rounded-2xl text-sm font-bold bg-white text-purple-royal hover:bg-purple-50 btn-3d shadow-3d-sm flex items-center justify-center space-x-2"
            >
              <Sparkles className="w-4 h-4 text-purple-primary" />
              <span>Luyện Trắc Nghiệm Ngay</span>
            </button>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex items-center space-x-2 border-b border-purple-200 pb-2 overflow-x-auto">
        <button
          onClick={() => setActiveTab('textbook')}
          className={`px-5 py-2.5 rounded-2xl text-xs sm:text-sm font-bold transition-all flex items-center space-x-2 shrink-0 ${
            activeTab === 'textbook'
              ? 'bg-purple-primary text-white shadow-3d-sm'
              : 'text-slate-600 hover:text-purple-primary hover:bg-purple-50'
          }`}
        >
          <BookMarked className="w-4 h-4" />
          <span>Giáo trình điện tử toàn văn</span>
        </button>
        <button
          onClick={() => setActiveTab('chapters')}
          className={`px-5 py-2.5 rounded-2xl text-xs sm:text-sm font-bold transition-all flex items-center space-x-2 shrink-0 ${
            activeTab === 'chapters'
              ? 'bg-purple-primary text-white shadow-3d-sm'
              : 'text-slate-600 hover:text-purple-primary hover:bg-purple-50'
          }`}
        >
          <Layers className="w-4 h-4" />
          <span>Cấu trúc đề cương ({courseObj.chaptersCount} chương)</span>
        </button>
        <button
          onClick={() => setActiveTab('questions')}
          className={`px-5 py-2.5 rounded-2xl text-xs sm:text-sm font-bold transition-all flex items-center space-x-2 shrink-0 ${
            activeTab === 'questions'
              ? 'bg-purple-primary text-white shadow-3d-sm'
              : 'text-slate-600 hover:text-purple-primary hover:bg-purple-50'
          }`}
        >
          <FileText className="w-4 h-4" />
          <span>Ngân hàng 300 câu trắc nghiệm</span>
        </button>
      </div>

      {/* Tab 1: Full Interactive Digital Textbook Reader */}
      {activeTab === 'textbook' && (
        <DigitalTextbookReader
          textbook={currentTextbook}
          onOpenQuizModal={onOpenQuizModal}
          courseId={courseId}
        />
      )}

      {/* Tab 2: Chapters View */}
      {activeTab === 'chapters' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {courseObj.chapters.map((ch) => (
              <div
                key={ch.id}
                className="bg-white rounded-3xl p-6 shadow-3d-sm border border-purple-100 flex flex-col justify-between space-y-4 card-3d"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="w-8 h-8 rounded-xl bg-purple-100 text-purple-primary font-black text-xs flex items-center justify-center">
                      CH {ch.id}
                    </span>
                    <span className="text-xs font-bold text-purple-700 bg-purple-50 px-2.5 py-1 rounded-full border border-purple-200">
                      {ch.questions} câu hỏi chuẩn hóa
                    </span>
                  </div>

                  <h3 className="text-lg font-heading font-black text-purple-950 mt-3">
                    {ch.name}
                  </h3>

                  <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                    Hệ thống hóa toàn diện các lý thuyết trọng tâm, bài học tình huống và câu hỏi rèn luyện bám sát đề thi định kỳ của khoa.
                  </p>
                </div>

                <div className="pt-4 border-t border-purple-50 flex items-center justify-between">
                  <span className="text-xs text-slate-500 font-medium">
                    Mức độ nhận thức: Đầy đủ 4 mức
                  </span>
                  <button
                    onClick={() => {
                      onOpenQuizModal(courseId);
                    }}
                    className="px-3.5 py-2 rounded-xl text-xs font-bold bg-purple-50 hover:bg-purple-primary hover:text-white text-purple-primary transition-all flex items-center space-x-1"
                  >
                    <span>Luyện đề chương này</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab 3: Question Bank Explorer */}
      {activeTab === 'questions' && (
        <div className="space-y-6">
          {/* Chapter filter selector */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-4 rounded-2xl border border-purple-100 shadow-sm">
            <div className="flex items-center space-x-2">
              <span className="text-xs font-bold text-purple-900">Lọc theo chương:</span>
              <select
                value={selectedChapterFilter}
                onChange={(e) => setSelectedChapterFilter(e.target.value)}
                className="px-3 py-1.5 rounded-xl border border-purple-200 bg-purple-50 text-xs font-bold text-slate-800 focus:outline-none"
              >
                <option value="all">Tất cả ({allCourseQuestions.length} câu)</option>
                {courseObj.chapters.map((ch) => (
                  <option key={ch.id} value={ch.id}>
                    Chương {ch.id} ({ch.questions} câu)
                  </option>
                ))}
              </select>
            </div>

            <div className="text-xs text-slate-500">
              Đang hiển thị: <strong className="text-purple-primary">{filteredQuestions.length}</strong> câu hỏi trắc nghiệm
            </div>
          </div>

          {/* Questions List */}
          <div className="space-y-4">
            {filteredQuestions.slice(0, 30).map((q, qIndex) => {
              const isRevealed = revealedExplanations[q.id];

              return (
                <div
                  key={q.id}
                  className="bg-white rounded-3xl p-6 shadow-3d-sm border border-purple-100/90 space-y-4"
                >
                  <div className="flex items-center justify-between pb-3 border-b border-purple-50">
                    <div className="flex items-center space-x-2">
                      <span className="px-2.5 py-1 rounded-lg bg-purple-primary text-white text-xs font-black">
                        #{qIndex + 1}
                      </span>
                      <span className="text-xs font-bold text-slate-700">{q.chapterTitle}</span>
                      <span className="text-xs px-2 py-0.5 rounded bg-purple-100 text-purple-800 font-semibold">
                        {q.level}
                      </span>
                    </div>

                    <button
                      onClick={() => toggleExplanation(q.id)}
                      className="px-3 py-1.5 rounded-xl text-xs font-bold bg-purple-50 hover:bg-purple-100 text-purple-primary flex items-center space-x-1"
                    >
                      {isRevealed ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                      <span>{isRevealed ? 'Ẩn đáp án' : 'Xem đáp án & giải thích'}</span>
                    </button>
                  </div>

                  <p className="text-base font-bold text-slate-900 leading-relaxed">
                    {q.question}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {q.options.map((opt, optIdx) => {
                      const isCorrect = optIdx === q.correctAnswer;
                      return (
                        <div
                          key={optIdx}
                          className={`p-3 rounded-xl border text-xs flex items-start space-x-2.5 ${
                            isRevealed && isCorrect
                              ? 'bg-emerald-50 border-emerald-400 text-emerald-950 font-bold ring-1 ring-emerald-300'
                              : 'bg-slate-50 border-slate-200 text-slate-700'
                          }`}
                        >
                          <span className="font-black text-purple-primary">
                            {String.fromCharCode(65 + optIdx)}.
                          </span>
                          <span className="leading-relaxed">{opt}</span>
                        </div>
                      );
                    })}
                  </div>

                  {isRevealed && (
                    <div className="p-4 rounded-2xl bg-purple-50/80 border border-purple-200 space-y-2 animate-fadeIn">
                      <div className="text-xs font-bold text-purple-900">
                        Căn cứ học thuật & Giải thích:
                      </div>
                      <p className="text-xs text-slate-700 leading-relaxed">
                        {q.explanation}
                      </p>
                      <div className="text-[11px] text-purple-700 italic pt-1 border-t border-purple-200/50">
                        {q.citation}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}

            {filteredQuestions.length > 30 && (
              <div className="p-6 bg-purple-50 rounded-2xl text-center text-xs text-purple-800">
                Hiển thị trước 30 câu mẫu. Để làm bài thi đầy đủ với đồng hồ đếm ngược và chấm điểm, hãy bấm{' '}
                <button
                  onClick={() => onOpenQuizModal(courseId)}
                  className="font-bold underline text-purple-primary"
                >
                  "Luyện Trắc Nghiệm"
                </button>
                !
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
