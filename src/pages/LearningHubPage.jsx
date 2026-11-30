import React, { useState } from 'react';
import { BookOpen, Layers, Sparkles, Download, CheckCircle2, FileText, ArrowRight, ChevronRight, GraduationCap } from 'lucide-react';
import CourseIcon3D from '../components/CourseIcon3D';
import { manifest } from '../data/questions';

export default function LearningHubPage({ onSelectCourse, onOpenQuizModal }) {
  const [filter, setFilter] = useState('all');

  const detailedCourses = [
    {
      id: 'tlhdc',
      name: 'Tâm lý học đại cương',
      code: '010100120601',
      credits: 3,
      department: 'Khoa Quản trị - Kinh doanh',
      target: 'Trang bị kiến thức khoa học về các quy luật tâm lý cơ bản, hoạt động nhận thức, đời sống tình cảm, ý chí và nhân cách con người.',
      driveDoc: '010100120601_TLHDC_KHGD.csv',
      chaptersCount: 6,
      chapters: [
        'Chương 1: Những vấn đề chung về tâm lý học (Bản chất, hiện tượng tâm lý, phương pháp nghiên cứu)',
        'Chương 2: Cơ sở tự nhiên và cơ sở xã hội của tâm lý (Hệ thần kinh, phản xạ có điều kiện, hoạt động & giao tiếp)',
        'Chương 3: Sự hình thành và phát triển tâm lý, ý thức (Nguồn gốc sinh vật, lao động & ngôn ngữ, tự ý thức, vô thức)',
        'Chương 4: Hoạt động nhận thức (Cảm giác, tri giác, trí nhớ, tư duy, tưởng tượng, ngôn ngữ)',
        'Chương 5: Tình cảm và ý chí (Xúc cảm & tình cảm, phẩm chất ý chí, hành động ý chí, kỹ xảo & thói quen)',
        'Chương 6: Nhân cách và sự hình thành nhân cách (Cấu trúc xu hướng, tính cách, khí chất, năng lực và giáo dục)'
      ]
    },
    {
      id: 'tlhql',
      name: 'Tâm lý học quản lý',
      code: '0101000776',
      credits: 3,
      department: 'Khoa Quản trị - Kinh doanh',
      target: 'Phân tích tâm lý người lao động, động cơ làm việc, tâm lý nhóm, giải quyết xung đột và nghệ thuật lãnh đạo trong kỷ nguyên số.',
      driveDoc: 'MH32- TAMLYHOCQUANLY.QTKD17.pdf',
      chaptersCount: 4,
      chapters: [
        'Chương 1: Tổng quan về tâm lý học quản lý (Thí nghiệm Hawthorne, Thuyết X-Y McGregor, Thuyết hai nhân tố Herzberg)',
        'Chương 2: Những hiện tượng tâm lý cá nhân (Nhu cầu, động cơ, tính cách, sự thỏa mãn công việc, stress nghề nghiệp)',
        'Chương 3: Những hiện tượng tâm lý tập thể (Giai đoạn nhóm Tuckman, bầu không khí tâm lý, Groupthink, giải quyết xung đột)',
        'Chương 4: Tâm lý của nhà lãnh đạo (Uy tín thực chất, phong cách Kurt Lewin, mô hình Hersey & Blanchard, EQ lãnh đạo)'
      ]
    },
    {
      id: 'tlkh',
      name: 'Tâm lý khách hàng',
      code: 'MH12',
      credits: 2,
      department: 'Khoa Quản trị - Kinh doanh',
      target: 'Thấu hiểu hành vi người tiêu dùng, tiến trình ra quyết định mua, tác động đa giác quan và chiến lược thay đổi thái độ khách hàng.',
      driveDoc: '12. CTMH - CD - TAM LY KHACH HANG',
      chaptersCount: 5,
      chapters: [
        'Chương 1: Tổng quan tâm lý học khách hàng (Mô hình 5 bước mua sắm, các loại hình hành vi, bất hòa sau mua)',
        'Chương 2: Động cơ mua hàng (Tháp Maslow, Thuyết McClelland, xung đột động cơ, tâm lý khan hiếm FOMO)',
        'Chương 3: Cá tính, cảm xúc và lối sống của khách hàng (Mô hình Aaker, Bản ngã lý tưởng, phân đoạn VALS, Gen Z)',
        'Chương 4: Nhận thức của khách hàng (Định luật Weber, giá tâm lý chữ số trái, Sensory Marketing, JND)',
        'Chương 5: Thái độ và sự thay đổi thái độ (Mô hình ABC, Thuyết cân bằng Heider, Mô hình ELM, thay đổi niềm tin)'
      ]
    },
    {
      id: 'ddkd',
      name: 'Đạo đức kinh doanh và văn hóa doanh nghiệp',
      code: 'MH27',
      credits: 2,
      department: 'Khoa Quản trị - Kinh doanh',
      target: 'Xây dựng chuẩn mực đạo đức kinh doanh, trách nhiệm xã hội CSR, quản trị văn hóa tổ chức và phát triển bền vững ESG.',
      driveDoc: 'MH27 - DAO DUC KD VA VHDN.QTKD17',
      chaptersCount: 4,
      chapters: [
        'Chương 1: Tổng quan về đạo đức trong kinh doanh (Thuyết vị lợi Bentham, Thuyết đạo nghĩa Kant, xung đột lợi ích)',
        'Chương 2: Xây dựng đạo đức trong kinh doanh & CSR (Kim tự tháp Carroll, Thuyết Stakeholder, phòng chống Greenwashing)',
        'Chương 3: Tổng quan về văn hóa doanh nghiệp (3 cấp độ Schein: Artifacts, Espoused values, Basic assumptions)',
        'Chương 4: Xây dựng và phát triển văn hóa doanh nghiệp (Quy trình xây dựng, vai trò lãnh đạo, Tổ chức học tập Peter Senge)'
      ]
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10 animate-fadeIn">
      {/* Header */}
      <div className="bg-gradient-royal rounded-3xl p-8 sm:p-12 text-white shadow-3d-lg relative overflow-hidden">
        <div className="max-w-2xl space-y-3 relative z-10">
          <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-white/15 text-xs font-bold text-purple-200">
            <GraduationCap className="w-4 h-4 text-purple-300" />
            <span>Chương Trình Đào Tạo Chuẩn</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-heading font-black tracking-tight text-white">
            Cổng Học Liệu & Khảo Thí Môn Học
          </h1>
          <p className="text-sm text-purple-200/90 leading-relaxed font-normal">
            Tổng hợp đầy đủ đề cương chi tiết, mục tiêu đào tạo, chuẩn đầu ra và ngân hàng câu hỏi ôn tập của 4 môn học chuyên ngành Quản trị.
          </p>
        </div>
      </div>

      {/* Courses List Detailed */}
      <div className="space-y-8">
        {detailedCourses.map((course) => (
          <div
            key={course.id}
            className="bg-white rounded-3xl p-6 sm:p-8 shadow-3d-md border border-purple-100 card-3d space-y-6"
          >
            {/* Top row */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-purple-100">
              <div className="flex items-center space-x-4">
                <CourseIcon3D courseId={course.id} size={56} />
                <div>
                  <span className="text-xs font-bold text-purple-primary uppercase tracking-wider">
                    Mã môn: {course.code} · {course.credits} Tín chỉ
                  </span>
                  <h3 className="text-2xl font-heading font-black text-purple-950">
                    {course.name}
                  </h3>
                  <div className="text-xs text-slate-500 font-medium">{course.department}</div>
                </div>
              </div>

              {/* Actions */}
              <div className="flex flex-wrap items-center gap-2 self-end sm:self-auto">
                <button
                  onClick={() => onSelectCourse(course.id)}
                  className="px-4 py-2.5 rounded-xl text-xs font-bold bg-purple-50 text-purple-900 border border-purple-200 hover:bg-purple-100 transition-colors flex items-center space-x-1.5"
                >
                  <BookOpen className="w-4 h-4 text-purple-primary" />
                  <span>Đọc giáo trình số hóa</span>
                </button>
                <button
                  onClick={() => onOpenQuizModal(course.id)}
                  className="px-4 py-2.5 rounded-xl text-xs font-bold bg-purple-primary text-white btn-3d shadow-3d-sm flex items-center space-x-1.5"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Ôn tập 300 câu</span>
                </button>
              </div>
            </div>

            {/* Target objective */}
            <div className="p-4 rounded-2xl bg-purple-50/70 border border-purple-100/80">
              <div className="text-xs font-bold text-purple-900 mb-1 flex items-center space-x-1.5">
                <CheckCircle2 className="w-4 h-4 text-purple-primary" />
                <span>Mục tiêu môn học & Chuẩn đầu ra:</span>
              </div>
              <p className="text-xs text-slate-700 leading-relaxed font-medium">
                {course.target}
              </p>
            </div>

            {/* Chapters Grid */}
            <div className="space-y-2.5">
              <h4 className="text-sm font-bold text-slate-800 flex items-center justify-between">
                <span>Cấu trúc các chương trong đề cương:</span>
                <span className="text-xs font-bold text-purple-primary">
                  {course.chaptersCount} Chương học
                </span>
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                {course.chapters.map((ch, idx) => (
                  <div
                    key={idx}
                    className="p-3 rounded-xl bg-slate-50 border border-slate-200/80 text-xs text-slate-700 flex items-start space-x-2"
                  >
                    <span className="w-5 h-5 rounded-md bg-purple-100 text-purple-800 font-bold flex items-center justify-center flex-shrink-0 text-[11px]">
                      {idx + 1}
                    </span>
                    <span className="leading-relaxed font-medium">{ch}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Google Drive reference link */}
            <div className="pt-2 flex items-center justify-between text-xs text-purple-700 bg-purple-50/50 p-3 rounded-xl border border-purple-100">
              <div className="flex items-center space-x-2 truncate">
                <FileText className="w-4 h-4 text-purple-primary flex-shrink-0" />
                <span className="truncate">
                  Tài liệu gốc đồng bộ từ Google Drive: <strong className="font-semibold">{course.driveDoc}</strong>
                </span>
              </div>
              <span className="text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200 flex-shrink-0">
                Đã chuẩn hóa
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
