import React from 'react';
import { ArrowRight, Sparkles, BookOpen, ShieldCheck, Users, HelpCircle, CheckCircle2, ChevronRight, Award, Lock, ExternalLink } from 'lucide-react';
import Hero3DCanvas from '../components/Hero3DCanvas';
import CourseIcon3D from '../components/CourseIcon3D';
import { manifest } from '../data/questions';

export default function HomePage({ onOpenQuizModal, onSelectCourse, onNavigate }) {
  const courseDetails = {
    tlhdc: {
      tagline: 'Cơ sở nền tảng của nhận thức, ý thức và nhân cách con người',
      badge: 'Cơ sở ngành · 3 Tín chỉ',
      color: 'from-[#8B5CF6] to-[#6633A6]'
    },
    tlhql: {
      tagline: 'Tâm lý cá nhân, động lực nhóm và nghệ thuật lãnh đạo tổ chức',
      badge: 'Chuyên ngành · 3 Tín chỉ',
      color: 'from-[#A77DF0] to-[#50238C]'
    },
    tlkh: {
      tagline: 'Hành vi người tiêu dùng, động cơ mua sắm và nhận thức đa giác quan',
      badge: 'Chuyên môn · 2 Tín chỉ',
      color: 'from-[#8B5CF6] to-[#7C3AED]'
    },
    ddkd: {
      tagline: 'Chuẩn mực đạo đức, trách nhiệm xã hội CSR và văn hóa tổ chức',
      badge: 'Cốt lõi · 2 Tín chỉ',
      color: 'from-[#6633A6] to-[#32105F]'
    }
  };

  return (
    <div className="space-y-16 pb-20 animate-fadeIn">
      {/* 3D Hero Section */}
      <section className="relative min-h-[580px] sm:min-h-[620px] bg-gradient-banner text-white overflow-hidden flex items-center">
        {/* Interactive 3D Canvas */}
        <Hero3DCanvas />

        {/* Floating gradient glow spheres */}
        <div className="absolute top-1/4 left-10 w-72 h-72 bg-purple-pastel/15 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-purple-bright/20 rounded-full blur-3xl pointer-events-none"></div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <div className="max-w-3xl space-y-6">
            {/* Academic badge */}
            <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-purple-300/30 text-purple-200 text-xs font-bold tracking-wide shadow-3d-sm">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
              <span>CỔNG KHẢO THÍ CHUẨN HÓA 1.200 CÂU HỎI TRẮC NGHIỆM</span>
            </div>

            <h1 className="text-4xl sm:text-6xl font-heading font-black tracking-tight text-white leading-tight">
              Hệ Thống Học Tập & Ôn Thi <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-pastel via-white to-purple-200 text-glow">
                Huỳnh Thị Thiệt
              </span>
            </h1>

            <p className="text-base sm:text-lg text-purple-100/90 leading-relaxed font-normal">
              Đồng hành cùng sinh viên Khoa Quản trị - Kinh doanh trong việc nghiên cứu học phần, tự rèn luyện và nâng cao năng lực tư duy qua ngân hàng câu hỏi học thuật phân loại chuẩn Bloom.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap gap-4 pt-4">
              <button
                onClick={() => onOpenQuizModal('tlhdc')}
                className="px-8 py-4 rounded-2xl text-base font-bold bg-white text-purple-royal hover:bg-purple-50 btn-3d shadow-3d-lg flex items-center space-x-2.5 transition-all group"
              >
                <Sparkles className="w-5 h-5 text-purple-primary group-hover:rotate-12 transition-transform" />
                <span>Bắt Đầu Luyện Thi Ngay</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={() => onNavigate('learning')}
                className="px-6 py-4 rounded-2xl text-base font-semibold bg-purple-royal/40 hover:bg-purple-royal/70 text-white border border-purple-300/40 backdrop-blur-md transition-all flex items-center space-x-2"
              >
                <BookOpen className="w-5 h-5 text-purple-300" />
                <span>Xem Đề Cương 4 Môn</span>
              </button>
            </div>

            {/* Key trust indicators */}
            <div className="pt-6 border-t border-purple-500/30 grid grid-cols-3 gap-4 text-xs text-purple-200">
              <div className="flex items-center space-x-2">
                <ShieldCheck className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                <span>100% Bảo mật điểm số</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle2 className="w-4 h-4 text-purple-300 flex-shrink-0" />
                <span>300 câu/môn có giải thích</span>
              </div>
              <div className="flex items-center space-x-2">
                <Lock className="w-4 h-4 text-purple-300 flex-shrink-0" />
                <span>Không công khai dữ liệu</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quantitative Stats Bar */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-12 relative z-20">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
          <div className="bg-white p-6 rounded-3xl shadow-3d-md border border-purple-100/90 text-center card-3d">
            <div className="text-3xl sm:text-4xl font-heading font-black text-purple-primary">
              1.200
            </div>
            <div className="text-xs sm:text-sm font-bold text-slate-700 mt-1">Câu hỏi trắc nghiệm</div>
            <div className="text-[11px] text-slate-500 mt-0.5">Chuẩn hóa A-B-C-D kèm đáp án</div>
          </div>

          <div className="bg-white p-6 rounded-3xl shadow-3d-md border border-purple-100/90 text-center card-3d">
            <div className="text-3xl sm:text-4xl font-heading font-black text-purple-primary">
              4
            </div>
            <div className="text-xs sm:text-sm font-bold text-slate-700 mt-1">Môn học cốt lõi</div>
            <div className="text-[11px] text-slate-500 mt-0.5">Khung đào tạo Cao đẳng & Đại học</div>
          </div>

          <div className="bg-white p-6 rounded-3xl shadow-3d-md border border-purple-100/90 text-center card-3d">
            <div className="text-3xl sm:text-4xl font-heading font-black text-purple-primary">
              4 Mức
            </div>
            <div className="text-xs sm:text-sm font-bold text-slate-700 mt-1">Nhận thức Bloom</div>
            <div className="text-[11px] text-slate-500 mt-0.5">Biết · Hiểu · Vận dụng · Vận dụng cao</div>
          </div>

          <div className="bg-white p-6 rounded-3xl shadow-3d-md border border-purple-100/90 text-center card-3d">
            <div className="text-3xl sm:text-4xl font-heading font-black text-emerald-600">
              100%
            </div>
            <div className="text-xs sm:text-sm font-bold text-slate-700 mt-1">Riêng tư tuyệt đối</div>
            <div className="text-[11px] text-slate-500 mt-0.5">Không bảng vàng, không lộ điểm</div>
          </div>
        </div>
      </section>

      {/* 4 Interactive Course Hub Cards */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <span className="text-xs font-bold text-purple-primary bg-purple-100 px-3 py-1 rounded-full uppercase tracking-wider">
            Chương Trình Đào Tạo
          </span>
          <h2 className="text-3xl sm:text-4xl font-heading font-black text-purple-950">
            Bốn Môn Học Chuyên Ngành
          </h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            Học liệu được xây dựng bài bản theo đúng đề cương chi tiết của giảng viên Huỳnh Thị Thiệt, liên kết trực tiếp với tài liệu học thuật và giáo trình chuẩn mực.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {manifest.courses.map((course) => {
            const meta = courseDetails[course.id] || {};

            return (
              <div
                key={course.id}
                className="bg-white rounded-3xl p-7 shadow-3d-md border border-purple-100/90 card-3d flex flex-col justify-between relative overflow-hidden group"
              >
                <div className="space-y-4">
                  {/* Card top row */}
                  <div className="flex items-start justify-between">
                    <CourseIcon3D courseId={course.id} size={64} />
                    <span className="text-xs font-bold px-3 py-1 rounded-full bg-purple-50 text-purple-800 border border-purple-200">
                      {meta.badge}
                    </span>
                  </div>

                  {/* Title & Tagline */}
                  <div>
                    <h3 className="text-2xl font-heading font-black text-purple-950 group-hover:text-purple-primary transition-colors">
                      {course.name}
                    </h3>
                    <p className="text-xs font-medium text-purple-700 mt-1">
                      Mã học phần: {course.code}
                    </p>
                    <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                      {meta.tagline}
                    </p>
                  </div>

                  {/* Chapters Preview Bar */}
                  <div className="pt-2">
                    <div className="text-xs font-bold text-slate-700 mb-2 flex items-center justify-between">
                      <span>Cấu trúc nội dung đề cương:</span>
                      <span className="text-purple-primary font-black">
                        {course.chaptersCount} Chương · 300 Câu hỏi
                      </span>
                    </div>
                    <div className="space-y-1.5">
                      {course.chapters.slice(0, 3).map((ch) => (
                        <div
                          key={ch.id}
                          className="text-xs text-slate-600 py-1 px-2.5 rounded-lg bg-slate-50 flex items-center justify-between"
                        >
                          <span className="truncate pr-2">{ch.name}</span>
                          <span className="font-semibold text-purple-700 flex-shrink-0">
                            {ch.questions} câu
                          </span>
                        </div>
                      ))}
                      {course.chapters.length > 3 && (
                        <div className="text-[11px] text-purple-600 font-semibold pl-2 italic">
                          + {course.chapters.length - 3} chương chuyên sâu tiếp theo...
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Card Actions */}
                <div className="pt-6 mt-6 border-t border-purple-100/80 flex items-center space-x-3">
                  <button
                    onClick={() => onSelectCourse(course.id)}
                    className="flex-1 py-3 rounded-xl text-xs font-bold bg-purple-50 hover:bg-purple-100 text-purple-900 border border-purple-200 transition-colors flex items-center justify-center space-x-1.5"
                  >
                    <BookOpen className="w-4 h-4 text-purple-primary" />
                    <span>Đọc Giáo Trình Số Hóa</span>
                  </button>

                  <button
                    onClick={() => onOpenQuizModal(course.id)}
                    className="flex-1 py-3 rounded-xl text-xs font-bold bg-gradient-to-r from-purple-primary to-purple-royal hover:from-purple-bright hover:to-purple-primary text-white btn-3d shadow-3d-sm flex items-center justify-center space-x-1.5"
                  >
                    <Sparkles className="w-4 h-4" />
                    <span>Luyện Trắc Nghiệm</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Pedagogical Quality & Security Principles */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-card rounded-3xl p-8 sm:p-12 border border-purple-200 shadow-3d-md space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-xs font-bold text-purple-primary bg-purple-100 px-3 py-1 rounded-full uppercase tracking-wider">
              Cam Kết Chuẩn Mực
            </span>
            <h2 className="text-3xl font-heading font-black text-purple-950">
              Định Hướng Khảo Thí EdTech Tiến Bộ
            </h2>
            <p className="text-sm text-slate-600">
              Hệ thống được thiết kế dựa trên các nguyên tắc sư phạm hiện đại, tôn trọng trải nghiệm cá nhân hóa của người học.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-2xl bg-white border border-purple-100 shadow-sm space-y-3">
              <div className="w-12 h-12 rounded-xl bg-purple-100 text-purple-primary flex items-center justify-center">
                <Lock className="w-6 h-6" />
              </div>
              <h3 className="text-base font-bold text-purple-950">
                100% Bảo Mật & Riêng Tư
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Tuyệt đối không hiển thị danh sách sinh viên, không bảng vàng ganh đua, không công khai điểm của người khác. Mỗi cá nhân có không gian tự do để học hỏi từ sai lầm mà không bị áp lực thành tích.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white border border-purple-100 shadow-sm space-y-3">
              <div className="w-12 h-12 rounded-xl bg-purple-100 text-purple-primary flex items-center justify-center">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="text-base font-bold text-purple-950">
                Học Thuật Chuẩn Xác & Trích Dẫn
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Tất cả câu hỏi đều có giải thích cặn kẽ và trích dẫn chuẩn mực đến từng chương của giáo trình. Không sử dụng câu hỏi giả mạo hoặc câu hỏi ngoài đề cương để làm đầy số lượng.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white border border-purple-100 shadow-sm space-y-3">
              <div className="w-12 h-12 rounded-xl bg-purple-100 text-purple-primary flex items-center justify-center">
                <Sparkles className="w-6 h-6" />
              </div>
              <h3 className="text-base font-bold text-purple-950">
                Rèn Luyện Tư Duy Đa Tầng
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Câu hỏi được cân đối khoa học theo 4 tầng nhận thức Bloom: Nhận biết, Thông hiểu, Vận dụng và Vận dụng cao (tình huống thực tiễn quản trị kinh doanh).
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
