import React, { useState } from 'react';
import {
  ArrowLeft,
  Layers,
  Sparkles,
  ChevronRight,
  Clock,
  BookMarked
} from 'lucide-react';
import CourseIcon3D from '../components/CourseIcon3D';
import DigitalTextbookReader from '../components/DigitalTextbookReader';
import { manifest, questionsByCourse } from '../data/questions';
import { getCourseTextbook } from '../data/textbooks';
import { getApprovedChapterCount, getApprovedCourseCount } from '../utils/examGenerator';

export default function SubjectDetailPage({ courseId, onBack, onOpenQuizModal }) {
  const [activeTab, setActiveTab] = useState('textbook'); // 'textbook' | 'chapters'

  const courseObj = manifest.courses.find((c) => c.id === courseId) || manifest.courses[0];
  const allCourseQuestions = questionsByCourse[courseId] || [];
  const approvedCourseCount = getApprovedCourseCount(allCourseQuestions);
  const currentTextbook = getCourseTextbook(courseId);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-8 animate-fadeIn">
      {/* Quay lại */}
      <button
        type="button"
        onClick={onBack}
        className="inline-flex items-center space-x-2 text-sm font-bold text-purple-primary hover:text-purple-royal transition-colors bg-purple-50 px-4 py-2.5 rounded-xl border border-purple-200 min-h-[44px] print:hidden"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Quay lại danh sách môn học</span>
      </button>

      {/* Banner môn học */}
      <div className="bg-gradient-royal rounded-3xl p-6 sm:p-10 text-white shadow-3d-lg relative overflow-hidden">
        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="flex items-start space-x-4 sm:space-x-5">
            <div className="shrink-0">
              <CourseIcon3D courseId={courseId} size={64} />
            </div>
            <div className="space-y-1.5 min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-white/20 text-purple-100 uppercase">
                  {courseObj.code}
                </span>
                <span className="text-xs font-semibold text-purple-200">
                  {courseObj.credits} Tín chỉ · {courseObj.chaptersCount} Chương · {approvedCourseCount} câu đã duyệt
                </span>
              </div>
              <h1 className="text-2xl sm:text-4xl font-heading font-black tracking-tight text-white">
                {courseObj.name}
              </h1>
              <p className="text-sm text-purple-100/90 max-w-xl">
                Khoa Quản trị - Kinh doanh · Giảng viên phụ trách: ThS. Huỳnh Thị Thiệt
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-3 print:hidden">
            <button
              type="button"
              onClick={() => onOpenQuizModal(courseId, 'chapter', 1)}
              className="px-5 py-3 rounded-2xl text-sm font-bold bg-white text-purple-royal hover:bg-purple-50 btn-3d shadow-3d-sm flex items-center justify-center space-x-2 min-h-[44px]"
            >
              <Sparkles className="w-4 h-4 text-purple-primary" />
              <span>Ôn tập chương (20 câu)</span>
            </button>
            <button
              type="button"
              onClick={() => onOpenQuizModal(courseId, 'mock', null)}
              className="px-5 py-3 rounded-2xl text-sm font-bold bg-purple-bright/30 hover:bg-purple-bright/50 text-white border border-purple-200/50 transition-colors flex items-center justify-center space-x-2 min-h-[44px]"
            >
              <Clock className="w-4 h-4 text-purple-100" />
              <span>Thi thử (40 câu · 60 phút)</span>
            </button>
          </div>
        </div>
      </div>

      {/* Tab điều hướng môn học */}
      <div className="flex items-center space-x-2 border-b border-purple-200 pb-2 overflow-x-auto print:hidden">
        <button
          type="button"
          onClick={() => setActiveTab('textbook')}
          className={`px-5 py-3 rounded-2xl text-sm font-bold transition-colors flex items-center space-x-2 shrink-0 min-h-[44px] ${
            activeTab === 'textbook'
              ? 'bg-purple-primary text-white shadow-3d-sm'
              : 'text-slate-700 hover:text-purple-primary hover:bg-purple-50'
          }`}
        >
          <BookMarked className="w-4 h-4" />
          <span>Giáo trình toàn văn</span>
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('chapters')}
          className={`px-5 py-3 rounded-2xl text-sm font-bold transition-colors flex items-center space-x-2 shrink-0 min-h-[44px] ${
            activeTab === 'chapters'
              ? 'bg-purple-primary text-white shadow-3d-sm'
              : 'text-slate-700 hover:text-purple-primary hover:bg-purple-50'
          }`}
        >
          <Layers className="w-4 h-4" />
          <span>Ôn tập theo từng chương ({courseObj.chaptersCount} chương)</span>
        </button>
      </div>

      {/* Tab 1: Giáo trình toàn văn */}
      {activeTab === 'textbook' && (
        <DigitalTextbookReader
          textbook={currentTextbook}
          onOpenQuizModal={onOpenQuizModal}
          courseId={courseId}
        />
      )}

      {/* Tab 2: Ôn tập theo từng chương (20 câu · 45 phút) */}
      {activeTab === 'chapters' && (
        <div className="space-y-6">
          <div className="p-5 rounded-2xl bg-purple-50 border border-purple-200 text-sm text-purple-950 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <strong>Quy định ôn tập theo chương:</strong> Mỗi lượt lấy ngẫu nhiên đúng 20 câu đã duyệt trong chương được chọn, thời gian 45 phút, thang điểm 100 (5 điểm mỗi câu). Đáp án và giải thích chỉ hiển thị sau khi nộp bài.
            </div>
            <button
              type="button"
              onClick={() => onOpenQuizModal(courseId, 'mock', null)}
              className="px-4 py-2.5 rounded-xl text-xs font-bold bg-purple-primary text-white shrink-0 min-h-[44px]"
            >
              Thi thử tổng hợp (40 câu · 60 phút)
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {courseObj.chapters.map((ch) => {
              const chApproved = getApprovedChapterCount(allCourseQuestions, ch.id);
              const enough = chApproved >= 20;

              return (
                <div
                  key={ch.id}
                  className="bg-white rounded-3xl p-6 shadow-3d-sm border border-purple-100 flex flex-col justify-between space-y-4 card-3d"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="px-3 py-1 rounded-xl bg-purple-100 text-purple-primary font-black text-xs">
                        Chương {ch.id}
                      </span>
                      <span
                        className={`text-xs font-bold px-2.5 py-1 rounded-full border ${
                          enough
                            ? 'text-emerald-800 bg-emerald-50 border-emerald-200'
                            : 'text-rose-800 bg-rose-50 border-rose-200'
                        }`}
                      >
                        {chApproved} câu đã duyệt
                      </span>
                    </div>

                    <h2 className="text-lg font-heading font-black text-purple-950 mt-3 leading-snug">
                      {ch.name}
                    </h2>

                    <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                      {enough
                        ? 'Lấy ngẫu nhiên 20 câu trong chương, thời gian 45 phút, chấm điểm thang 100 (5 điểm mỗi câu).'
                        : `Chương hiện chưa đủ 20 câu được duyệt (${chApproved}/20). Hệ thống không lấy câu ngoài chương.`}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-purple-100 flex items-center justify-between gap-2">
                    <span className="text-xs text-slate-500 font-semibold">
                      4 mức nhận thức
                    </span>
                    <button
                      type="button"
                      onClick={() => onOpenQuizModal(courseId, 'chapter', ch.id)}
                      className="px-4 py-2.5 rounded-xl text-xs font-bold bg-purple-50 hover:bg-purple-primary hover:text-white text-purple-900 border border-purple-200 transition-colors flex items-center space-x-1 min-h-[44px]"
                    >
                      <span>Ôn tập 20 câu (45 phút)</span>
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
