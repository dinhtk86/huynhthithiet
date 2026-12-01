import React from 'react';
import { ArrowRight, Sparkles, BookOpen, ShieldCheck, CheckCircle2, Lock, Mail, Clock } from 'lucide-react';
import Hero3DCanvas from '../components/Hero3DCanvas';
import CourseIcon3D from '../components/CourseIcon3D';
import { manifest, questionsByCourse, allQuestions } from '../data/questions';
import { deduplicateQuestions, getApprovedChapterCount, getApprovedCourseCount } from '../utils/examGenerator';

export default function HomePage({ onOpenQuizModal, onSelectCourse, onNavigate }) {
  const totalApproved = deduplicateQuestions(allQuestions).length;

  const courseDetails = {
    tlhdc: {
      tagline: 'Cơ sở nền tảng của nhận thức, ý thức, tình cảm, ý chí và nhân cách con người.',
      badge: '3 Tín chỉ'
    },
    tlhql: {
      tagline: 'Tâm lý cá nhân người lao động, tâm lý tập thể và nghệ thuật lãnh đạo trong tổ chức.',
      badge: '3 Tín chỉ'
    },
    tlkh: {
      tagline: 'Hành vi mua sắm, động cơ, cá tính, nhận thức và chiến lược tác động thái độ khách hàng.',
      badge: '2 Tín chỉ'
    },
    ddkd: {
      tagline: 'Chuẩn mực đạo đức kinh doanh, trách nhiệm xã hội CSR và kiến tạo văn hóa doanh nghiệp.',
      badge: '2 Tín chỉ'
    }
  };

  return (
    <div className="space-y-16 pb-20 animate-fadeIn">
      {/* Banner chính */}
      <section className="relative min-h-[540px] sm:min-h-[580px] bg-gradient-banner text-white overflow-hidden flex items-center">
        <Hero3DCanvas />

        <div className="absolute top-1/4 left-10 w-72 h-72 bg-purple-pastel/15 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-purple-bright/20 rounded-full blur-3xl pointer-events-none"></div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
          <div className="max-w-3xl space-y-6">
            <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-white/15 backdrop-blur-md border border-purple-300/30 text-purple-100 text-xs font-bold tracking-wide">
              <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
              <span>HỆ THỐNG GIÁO TRÌNH SỐ HÓA VÀ TRẮC NGHIỆM CHUẨN HÓA</span>
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-heading font-black tracking-tight text-white leading-tight">
              Hệ Thống Học Tập và Ôn Thi <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-pastel via-white to-purple-200 text-glow">
                Huỳnh Thị Thiệt
              </span>
            </h1>

            <p className="text-base sm:text-lg text-purple-100 leading-relaxed max-w-2xl">
              Nền tảng học tập trực tuyến dành cho sinh viên 4 học phần chuyên ngành Quản trị kinh doanh: tra cứu giáo trình theo đề cương gốc, ôn tập 20 câu theo chương và thi thử 40 câu theo thang điểm 100.
            </p>

            {/* Nút hành động chính */}
            <div className="flex flex-wrap gap-3.5 pt-2">
              <button
                type="button"
                onClick={() => onOpenQuizModal('tlhdc', 'chapter', 1)}
                className="px-7 py-3.5 rounded-2xl text-base font-bold bg-white text-purple-royal hover:bg-purple-50 btn-3d shadow-3d-lg flex items-center space-x-2 transition-all min-h-[48px]"
              >
                <Sparkles className="w-5 h-5 text-purple-primary" />
                <span>Ôn Tập Theo Chương</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => onOpenQuizModal('tlhdc', 'mock', null)}
                className="px-6 py-3.5 rounded-2xl text-base font-bold bg-purple-bright/30 hover:bg-purple-bright/45 text-white border border-purple-200/50 backdrop-blur-md transition-all flex items-center space-x-2 min-h-[48px]"
              >
                <Clock className="w-5 h-5 text-purple-200" />
                <span>Thi Thử 40 Câu (60 Phút)</span>
              </button>

              <button
                type="button"
                onClick={() => onNavigate('learning')}
                className="px-6 py-3.5 rounded-2xl text-base font-semibold bg-purple-royal/50 hover:bg-purple-royal/75 text-white border border-purple-300/40 backdrop-blur-md transition-all flex items-center space-x-2 min-h-[48px]"
              >
                <BookOpen className="w-5 h-5 text-purple-200" />
                <span>Đọc Giáo Trình</span>
              </button>
            </div>

            <div className="pt-5 border-t border-purple-500/30 grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs sm:text-sm text-purple-100">
              <div className="flex items-center space-x-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Hiển thị toàn bộ câu trên một trang</span>
              </div>
              <div className="flex items-center space-x-2">
                <ShieldCheck className="w-4 h-4 text-purple-200 shrink-0" />
                <span>Chấm điểm thang 100 có giải thích</span>
              </div>
              <div className="flex items-center space-x-2">
                <Lock className="w-4 h-4 text-purple-200 shrink-0" />
                <span>Lưu lịch sử riêng tư cá nhân</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Thống kê thực tế */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-12 relative z-20">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
          <div className="bg-white p-5 sm:p-6 rounded-3xl shadow-3d-md border border-purple-100 text-center card-3d">
            <div className="text-3xl sm:text-4xl font-heading font-black text-purple-primary">
              {totalApproved}
            </div>
            <div className="text-sm font-bold text-slate-800 mt-1">Câu hỏi đã duyệt</div>
            <div className="text-xs text-slate-600 mt-0.5">Không trùng lặp, có giải thích</div>
          </div>

          <div className="bg-white p-5 sm:p-6 rounded-3xl shadow-3d-md border border-purple-100 text-center card-3d">
            <div className="text-3xl sm:text-4xl font-heading font-black text-purple-primary">
              4
            </div>
            <div className="text-sm font-bold text-slate-800 mt-1">Môn học chuyên ngành</div>
            <div className="text-xs text-slate-600 mt-0.5">19 chương theo đề cương gốc</div>
          </div>

          <div className="bg-white p-5 sm:p-6 rounded-3xl shadow-3d-md border border-purple-100 text-center card-3d">
            <div className="text-3xl sm:text-4xl font-heading font-black text-purple-primary">
              20 / 40
            </div>
            <div className="text-sm font-bold text-slate-800 mt-1">Ôn tập và Thi thử</div>
            <div className="text-xs text-slate-600 mt-0.5">45 phút theo chương · 60 phút thi thử</div>
          </div>

          <div className="bg-white p-5 sm:p-6 rounded-3xl shadow-3d-md border border-purple-100 text-center card-3d">
            <div className="text-3xl sm:text-4xl font-heading font-black text-emerald-700">
              100
            </div>
            <div className="text-sm font-bold text-slate-800 mt-1">Thang điểm chấm bài</div>
            <div className="text-xs text-slate-600 mt-0.5">5 điểm/câu ôn tập · 2,5 điểm/câu thi thử</div>
          </div>
        </div>
      </section>

      {/* 4 Môn học */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-2.5">
          <span className="text-xs font-bold text-purple-primary bg-purple-100 px-3 py-1 rounded-full uppercase tracking-wider">
            Chương Trình Đào Tạo
          </span>
          <h2 className="text-3xl sm:text-4xl font-heading font-black text-purple-950">
            Bốn Môn Học Chuyên Ngành
          </h2>
          <p className="text-base text-slate-600 leading-relaxed">
            Giáo trình và ngân hàng câu hỏi bám sát đề cương chi tiết từng chương của giảng viên Huỳnh Thị Thiệt.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
          {manifest.courses.map((course) => {
            const meta = courseDetails[course.id] || {};
            const courseQuestions = questionsByCourse[course.id] || [];
            const approvedTotal = getApprovedCourseCount(courseQuestions);

            return (
              <div
                key={course.id}
                className="bg-white rounded-3xl p-6 sm:p-7 shadow-3d-md border border-purple-100 card-3d flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="flex items-start justify-between gap-3">
                    <CourseIcon3D courseId={course.id} size={60} />
                    <span className="text-xs font-bold px-3 py-1 rounded-full bg-purple-50 text-purple-900 border border-purple-200">
                      {meta.badge} · {course.chaptersCount} chương
                    </span>
                  </div>

                  <div>
                    <h3 className="text-xl sm:text-2xl font-heading font-black text-purple-950">
                      {course.name}
                    </h3>
                    <p className="text-xs font-semibold text-purple-700 mt-1">
                      Mã học phần: {course.code} · {approvedTotal} câu đã duyệt
                    </p>
                    <p className="text-sm sm:text-base text-slate-700 mt-2 leading-relaxed">
                      {meta.tagline}
                    </p>
                  </div>

                  <div className="pt-1 space-y-1.5">
                    {course.chapters.slice(0, 3).map((ch) => {
                      const chApproved = getApprovedChapterCount(courseQuestions, ch.id);
                      return (
                        <div
                          key={ch.id}
                          className="text-xs sm:text-sm text-slate-700 py-1.5 px-3 rounded-xl bg-slate-50 flex items-center justify-between gap-2"
                        >
                          <span className="truncate">{ch.name}</span>
                          <span className="font-bold text-purple-800 shrink-0">{chApproved} câu</span>
                        </div>
                      );
                    })}
                    {course.chapters.length > 3 && (
                      <div className="text-xs text-purple-700 font-semibold pl-2">
                        Còn {course.chapters.length - 3} chương khác trong đề cương
                      </div>
                    )}
                  </div>
                </div>

                <div className="pt-5 mt-5 border-t border-purple-100 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => onSelectCourse(course.id)}
                    className="py-3 px-4 rounded-xl text-sm font-bold bg-purple-50 hover:bg-purple-100 text-purple-950 border border-purple-200 transition-colors flex items-center justify-center space-x-1.5 min-h-[44px]"
                  >
                    <BookOpen className="w-4 h-4 text-purple-primary" />
                    <span>Đọc Giáo Trình</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => onOpenQuizModal(course.id, 'mock', null)}
                    className="py-3 px-4 rounded-xl text-sm font-bold bg-gradient-to-r from-purple-primary to-purple-royal text-white btn-3d shadow-3d-sm flex items-center justify-center space-x-1.5 min-h-[44px]"
                  >
                    <Sparkles className="w-4 h-4" />
                    <span>Ôn Tập và Thi Thử</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Nguyên tắc vận hành và Liên hệ hỗ trợ */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-card rounded-3xl p-6 sm:p-10 border border-purple-200 shadow-3d-md space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="p-5 rounded-2xl bg-white border border-purple-100 space-y-2.5">
              <div className="w-11 h-11 rounded-xl bg-purple-100 text-purple-primary flex items-center justify-center">
                <Lock className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-purple-950">Bảo Mật và Riêng Tư</h3>
              <p className="text-sm text-slate-700 leading-relaxed">
                Không hiển thị danh sách sinh viên, bảng xếp hạng hoặc điểm của người khác. Lịch sử làm bài chỉ lưu trên thiết bị cá nhân.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-white border border-purple-100 space-y-2.5">
              <div className="w-11 h-11 rounded-xl bg-purple-100 text-purple-primary flex items-center justify-center">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-purple-950">Kiểm Duyệt Học Thuật</h3>
              <p className="text-sm text-slate-700 leading-relaxed">
                Chỉ sử dụng câu hỏi đã duyệt thuộc đúng chương mục trong đề cương, có giải thích và trích dẫn sau khi nộp bài.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-white border border-purple-100 space-y-2.5">
              <div className="w-11 h-11 rounded-xl bg-purple-100 text-purple-primary flex items-center justify-center">
                <Mail className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-purple-950">Liên Hệ Giảng Viên</h3>
              <p className="text-sm text-slate-700 leading-relaxed">
                Cần trao đổi về học liệu hoặc phản hồi câu hỏi, vui lòng gửi thư tới{' '}
                <a
                  href="mailto:thietht@kthcm.edu.vn"
                  className="font-bold text-purple-primary hover:underline"
                >
                  thietht@kthcm.edu.vn
                </a>
                .
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
