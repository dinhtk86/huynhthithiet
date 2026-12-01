import React from 'react';
import { BookOpen, Sparkles, CheckCircle2, FileText, GraduationCap, Clock } from 'lucide-react';
import CourseIcon3D from '../components/CourseIcon3D';
import { manifest, questionsByCourse } from '../data/questions';
import { getApprovedChapterCount, getApprovedCourseCount } from '../utils/examGenerator';

export default function LearningHubPage({ onSelectCourse, onOpenQuizModal }) {
  const courseMeta = {
    tlhdc: {
      department: 'Khoa Quản trị - Kinh doanh',
      target: 'Trang bị kiến thức nền tảng về bản chất tâm lý người, cơ sở tự nhiên và xã hội, hoạt động nhận thức, tình cảm, ý chí và sự hình thành nhân cách.',
      driveDoc: '010100120601_TLHDC_KHGD.csv'
    },
    tlhql: {
      department: 'Khoa Quản trị - Kinh doanh',
      target: 'Phân tích tâm lý cá nhân người lao động, các hiện tượng tâm lý tập thể, giải quyết xung đột và nghệ thuật lãnh đạo trong tổ chức.',
      driveDoc: '0101000776_TAMLYHOCQUANLY / MH32'
    },
    tlkh: {
      department: 'Khoa Quản trị - Kinh doanh',
      target: 'Nghiên cứu hành vi người tiêu dùng, động cơ mua hàng, cá tính, cảm xúc, nhận thức và các chiến lược tác động thái độ khách hàng.',
      driveDoc: '12. CTMH - CD - TAM LY KHACH HANG (MH12)'
    },
    ddkd: {
      department: 'Khoa Quản trị - Kinh doanh',
      target: 'Hệ thống hóa chuẩn mực đạo đức kinh doanh, trách nhiệm xã hội CSR, các cấp độ văn hóa tổ chức và phương pháp xây dựng văn hóa doanh nghiệp.',
      driveDoc: 'MH27 - DAO DUC KD VA VHDN.QTKD17'
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10 animate-fadeIn">
      {/* Tiêu đề */}
      <div className="bg-gradient-royal rounded-3xl p-7 sm:p-11 text-white shadow-3d-lg relative overflow-hidden">
        <div className="max-w-2xl space-y-3 relative z-10">
          <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-white/15 text-xs font-bold text-purple-100">
            <GraduationCap className="w-4 h-4 text-purple-200" />
            <span>Học Liệu Chuẩn Hóa Theo Đề Cương Gốc</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-heading font-black tracking-tight text-white">
            Cổng Học Liệu và Giáo Trình Môn Học
          </h1>
          <p className="text-sm sm:text-base text-purple-100/90 leading-relaxed">
            Tra cứu giáo trình số hóa toàn văn, đề cương từng chương, ôn tập 20 câu theo chương (45 phút) và thi thử 40 câu theo môn (60 phút).
          </p>
        </div>
      </div>

      {/* Danh sách 4 môn học */}
      <div className="space-y-8">
        {manifest.courses.map((course) => {
          const meta = courseMeta[course.id] || {};
          const courseQuestions = questionsByCourse[course.id] || [];
          const approvedTotal = getApprovedCourseCount(courseQuestions);

          return (
            <div
              key={course.id}
              className="bg-white rounded-3xl p-6 sm:p-8 shadow-3d-md border border-purple-100 card-3d space-y-6"
            >
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-4 border-b border-purple-100">
                <div className="flex items-center space-x-4">
                  <div className="shrink-0">
                    <CourseIcon3D courseId={course.id} size={56} />
                  </div>
                  <div className="min-w-0">
                    <span className="text-xs font-bold text-purple-primary uppercase tracking-wider">
                      Mã môn: {course.code} · {course.credits} Tín chỉ · {approvedTotal} câu đã duyệt
                    </span>
                    <h2 className="text-2xl font-heading font-black text-purple-950">
                      {course.name}
                    </h2>
                    <div className="text-xs text-slate-600 font-medium">{meta.department}</div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => onSelectCourse(course.id)}
                    className="px-4 py-2.5 rounded-xl text-sm font-bold bg-purple-50 text-purple-950 border border-purple-200 hover:bg-purple-100 transition-colors flex items-center space-x-1.5 min-h-[44px]"
                  >
                    <BookOpen className="w-4 h-4 text-purple-primary" />
                    <span>Đọc giáo trình</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onOpenQuizModal(course.id, 'chapter', 1)}
                    className="px-4 py-2.5 rounded-xl text-sm font-bold bg-white text-purple-primary border border-purple-300 hover:bg-purple-50 transition-colors flex items-center space-x-1.5 min-h-[44px]"
                  >
                    <Sparkles className="w-4 h-4" />
                    <span>Ôn tập chương (20 câu)</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onOpenQuizModal(course.id, 'mock', null)}
                    className="px-4 py-2.5 rounded-xl text-sm font-bold bg-purple-primary text-white btn-3d shadow-3d-sm flex items-center space-x-1.5 min-h-[44px]"
                  >
                    <Clock className="w-4 h-4" />
                    <span>Thi thử (40 câu)</span>
                  </button>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-purple-50/70 border border-purple-100">
                <div className="text-sm font-bold text-purple-950 mb-1 flex items-center space-x-1.5">
                  <CheckCircle2 className="w-4 h-4 text-purple-primary" />
                  <span>Mục tiêu học phần</span>
                </div>
                <p className="text-sm text-slate-700 leading-relaxed">
                  {meta.target}
                </p>
              </div>

              <div className="space-y-3">
                <div className="text-sm font-bold text-slate-800 flex items-center justify-between">
                  <span>Cấu trúc chương theo đề cương gốc</span>
                  <span className="text-xs font-bold text-purple-primary">
                    {course.chaptersCount} chương
                  </span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {course.chapters.map((ch) => {
                    const chCount = getApprovedChapterCount(courseQuestions, ch.id);
                    return (
                      <div
                        key={ch.id}
                        className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-800 flex items-center justify-between gap-3"
                      >
                        <div className="flex items-start space-x-2.5 min-w-0">
                          <span className="w-6 h-6 rounded-md bg-purple-100 text-purple-900 font-bold flex items-center justify-center shrink-0 text-xs mt-0.5">
                            {ch.id}
                          </span>
                          <span className="leading-snug font-medium">{ch.name}</span>
                        </div>
                        <button
                          type="button"
                          onClick={() => onOpenQuizModal(course.id, 'chapter', ch.id)}
                          className="text-xs font-bold text-purple-primary hover:underline shrink-0 px-2 py-1"
                        >
                          Ôn {chCount} câu
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-purple-800 bg-purple-50/60 p-3 rounded-xl border border-purple-100">
                <div className="flex items-center space-x-2 min-w-0">
                  <FileText className="w-4 h-4 text-purple-primary shrink-0" />
                  <span className="truncate">
                    Nguồn đối chiếu Google Drive: <strong className="font-semibold">{meta.driveDoc}</strong>
                  </span>
                </div>
                <span className="font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded border border-emerald-200 shrink-0">
                  Đã kiểm duyệt
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
