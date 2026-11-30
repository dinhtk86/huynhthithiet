import React, { useState, useRef } from 'react';
import { 
  BookOpen, 
  List, 
  Search, 
  Printer, 
  Sparkles, 
  ChevronRight, 
  ChevronDown, 
  FileCheck, 
  CheckCircle, 
  HelpCircle, 
  Bookmark, 
  Layers, 
  Globe, 
  Award, 
  Lightbulb, 
  Share2, 
  ExternalLink,
  ZoomIn,
  ZoomOut,
  X
} from 'lucide-react';

export default function DigitalTextbookReader({ textbook, onOpenQuizModal, courseId }) {
  const [activeChapterId, setActiveChapterId] = useState(textbook?.chapters?.[0]?.id || 1);
  const [searchQuery, setSearchQuery] = useState('');
  const [fontSize, setFontSize] = useState('base'); // 'sm' | 'base' | 'lg'
  const [mobileTocOpen, setMobileTocOpen] = useState(false);
  const [expandedSections, setExpandedSections] = useState({});

  if (!textbook) {
    return (
      <div className="p-8 text-center bg-white rounded-3xl border border-purple-100 shadow-sm">
        <p className="text-slate-600 font-medium">Đang tải giáo trình điện tử...</p>
      </div>
    );
  }

  const handleScrollTo = (elementId) => {
    const el = document.getElementById(elementId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    setMobileTocOpen(false);
  };

  const handlePrint = () => {
    window.print();
  };

  const toggleSection = (secId) => {
    setExpandedSections(prev => ({
      ...prev,
      [secId]: !prev[secId]
    }));
  };

  const fontSizeClass = {
    sm: 'text-sm leading-relaxed',
    base: 'text-base leading-relaxed',
    lg: 'text-lg leading-loose'
  }[fontSize];

  // Filter chapters if search query is entered
  const filteredChapters = searchQuery.trim()
    ? textbook.chapters.filter(ch => 
        ch.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        ch.sections?.some(sec => 
          sec.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          sec.content?.toLowerCase().includes(searchQuery.toLowerCase())
        )
      )
    : textbook.chapters;

  return (
    <div className="space-y-6">
      {/* Reader Controls Toolbar */}
      <div className="bg-white rounded-2xl p-4 border border-purple-100 shadow-3d-sm flex flex-col md:flex-row items-center justify-between gap-4 sticky top-16 z-20 print:hidden backdrop-blur-md bg-white/95">
        <div className="flex items-center space-x-2 w-full md:w-auto">
          {/* Mobile TOC Button */}
          <button
            onClick={() => setMobileTocOpen(true)}
            className="lg:hidden flex items-center space-x-2 px-3.5 py-2 rounded-xl bg-purple-50 text-purple-primary text-xs font-bold border border-purple-200 hover:bg-purple-100 transition-colors"
          >
            <List className="w-4 h-4" />
            <span>Mục lục</span>
          </button>

          {/* Search box */}
          <div className="relative flex-1 md:w-64">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-purple-400" />
            <input
              type="text"
              placeholder="Tìm mục, khái niệm..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-3 py-1.5 rounded-xl border border-purple-200 bg-purple-50/50 text-xs text-slate-800 placeholder-purple-300 focus:outline-none focus:ring-2 focus:ring-purple-primary/20"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Font size and Action controls */}
        <div className="flex items-center space-x-2 w-full md:w-auto justify-end">
          {/* Font size toggles */}
          <div className="flex items-center bg-purple-50 p-1 rounded-xl border border-purple-200">
            <button
              onClick={() => setFontSize('sm')}
              className={`px-2.5 py-1 text-xs font-bold rounded-lg transition-all ${fontSize === 'sm' ? 'bg-purple-primary text-white shadow-sm' : 'text-slate-600 hover:text-purple-900'}`}
              title="Cỡ chữ nhỏ"
            >
              A-
            </button>
            <button
              onClick={() => setFontSize('base')}
              className={`px-2.5 py-1 text-xs font-bold rounded-lg transition-all ${fontSize === 'base' ? 'bg-purple-primary text-white shadow-sm' : 'text-slate-600 hover:text-purple-900'}`}
              title="Cỡ chữ chuẩn"
            >
              A
            </button>
            <button
              onClick={() => setFontSize('lg')}
              className={`px-2.5 py-1 text-xs font-bold rounded-lg transition-all ${fontSize === 'lg' ? 'bg-purple-primary text-white shadow-sm' : 'text-slate-600 hover:text-purple-900'}`}
              title="Cỡ chữ lớn"
            >
              A+
            </button>
          </div>

          {/* Print / Save PDF Button */}
          <button
            onClick={handlePrint}
            className="flex items-center space-x-1.5 px-3.5 py-2 rounded-xl text-xs font-bold bg-purple-50 text-purple-primary border border-purple-200 hover:bg-purple-primary hover:text-white transition-all shadow-sm"
            title="In hoặc Lưu thành PDF"
          >
            <Printer className="w-4 h-4" />
            <span className="hidden sm:inline">In / Tải PDF</span>
          </button>

          {/* Quick Quiz CTA */}
          <button
            onClick={() => onOpenQuizModal(courseId)}
            className="flex items-center space-x-1.5 px-4 py-2 rounded-xl text-xs font-bold bg-gradient-to-r from-purple-primary to-purple-bright text-white shadow-3d-sm hover:opacity-95 transition-all"
          >
            <Sparkles className="w-4 h-4" />
            <span>Luyện Trắc Nghiệm</span>
          </button>
        </div>
      </div>

      {/* Main Layout: Sticky Sidebar TOC + Reader Area */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Desktop Sticky Table of Contents Sidebar */}
        <aside className="hidden lg:block lg:col-span-4 sticky top-36 max-h-[calc(100vh-160px)] overflow-y-auto bg-white p-5 rounded-3xl border border-purple-100 shadow-3d-sm space-y-4 print:hidden">
          <div className="flex items-center justify-between pb-3 border-b border-purple-100">
            <div className="flex items-center space-x-2">
              <BookOpen className="w-4 h-4 text-purple-primary" />
              <h4 className="text-xs font-heading font-black text-purple-950 uppercase tracking-wider">
                Mục Lục Giáo Trình
              </h4>
            </div>
            <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-purple-100 text-purple-800">
              {textbook.chapters.length} Chương
            </span>
          </div>

          <nav className="space-y-1.5" aria-label="Mục lục giáo trình chi tiết">
            {textbook.chapters.map((ch) => {
              const isActive = activeChapterId === ch.id;
              return (
                <div key={ch.id} className="space-y-1">
                  <button
                    onClick={() => {
                      setActiveChapterId(ch.id);
                      handleScrollTo(`chapter-${ch.id}`);
                    }}
                    className={`w-full text-left p-2.5 rounded-xl text-xs font-bold transition-all flex items-start space-x-2.5 ${
                      isActive 
                        ? 'bg-purple-100 text-purple-900 shadow-xs' 
                        : 'text-slate-700 hover:bg-purple-50 hover:text-purple-900'
                    }`}
                  >
                    <span className="w-5 h-5 rounded-lg bg-purple-200 text-purple-900 font-black text-[10px] flex items-center justify-center shrink-0 mt-0.5">
                      {ch.id}
                    </span>
                    <span className="line-clamp-2 leading-tight">
                      {ch.title}
                    </span>
                  </button>

                  {/* Subsections list under chapter */}
                  {isActive && ch.sections && ch.sections.length > 0 && (
                    <div className="pl-7 pr-1 py-1 space-y-1 border-l-2 border-purple-200 ml-3">
                      {ch.sections.map((sec) => (
                        <button
                          key={sec.code}
                          onClick={() => handleScrollTo(`sec-${sec.code.replace(/\./g, '-')}`)}
                          className="w-full text-left py-1 px-2 rounded-lg text-[11px] font-medium text-slate-600 hover:text-purple-primary hover:bg-purple-50 transition-colors line-clamp-1 block"
                        >
                          <span className="font-bold text-purple-700 mr-1">{sec.code}</span>
                          <span>{sec.title}</span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}

            {/* References link in TOC */}
            <button
              onClick={() => handleScrollTo('academic-references')}
              className="w-full text-left p-2.5 rounded-xl text-xs font-bold text-slate-700 hover:bg-purple-50 hover:text-purple-900 transition-all flex items-center space-x-2.5"
            >
              <FileCheck className="w-4 h-4 text-purple-primary" />
              <span>Tài Liệu Tham Khảo (APA 7)</span>
            </button>
          </nav>
        </aside>

        {/* Mobile Drawer Table of Contents */}
        {mobileTocOpen && (
          <div className="fixed inset-0 z-50 lg:hidden flex">
            <div 
              className="fixed inset-0 bg-purple-950/40 backdrop-blur-xs transition-opacity"
              onClick={() => setMobileTocOpen(false)}
            />
            <div className="relative w-4/5 max-w-sm bg-white h-full shadow-2xl flex flex-col p-6 z-10 space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-purple-100">
                <div className="flex items-center space-x-2">
                  <BookOpen className="w-5 h-5 text-purple-primary" />
                  <h4 className="font-heading font-black text-purple-950 text-sm">
                    Mục Lục Giáo Trình
                  </h4>
                </div>
                <button
                  onClick={() => setMobileTocOpen(false)}
                  className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 bg-slate-100"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="overflow-y-auto space-y-2 flex-1 pr-1">
                {textbook.chapters.map((ch) => (
                  <div key={ch.id} className="space-y-1">
                    <button
                      onClick={() => {
                        setActiveChapterId(ch.id);
                        handleScrollTo(`chapter-${ch.id}`);
                      }}
                      className="w-full text-left p-2.5 rounded-xl text-xs font-bold text-slate-800 hover:bg-purple-50 flex items-start space-x-2"
                    >
                      <span className="w-5 h-5 rounded bg-purple-100 text-purple-primary font-black text-[10px] flex items-center justify-center shrink-0">
                        {ch.id}
                      </span>
                      <span>{ch.title}</span>
                    </button>
                    {ch.sections && (
                      <div className="pl-6 space-y-1 border-l border-purple-100 ml-2">
                        {ch.sections.map((sec) => (
                          <button
                            key={sec.code}
                            onClick={() => handleScrollTo(`sec-${sec.code.replace(/\./g, '-')}`)}
                            className="w-full text-left py-1 px-2 text-[11px] text-slate-600 hover:text-purple-primary block"
                          >
                            <span className="font-bold text-purple-700 mr-1">{sec.code}</span>
                            {sec.title}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Main Content Reading Column */}
        <main className="col-span-1 lg:col-span-8 space-y-12">
          {/* Textbook Meta Header Card */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-purple-100 shadow-3d-sm relative overflow-hidden space-y-6">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-purple-100">
              <div>
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-purple-100 text-purple-900 border border-purple-200">
                  {textbook.courseCode} · {textbook.credits} Tín chỉ
                </span>
                <h2 className="text-2xl sm:text-3xl font-heading font-black text-purple-950 mt-2">
                  {textbook.courseName}
                </h2>
                <p className="text-xs text-slate-600 mt-1">
                  Khoa Quản trị - Kinh doanh · Bản chuẩn hóa điện tử giảng dạy chính thức
                </p>
              </div>

              <div className="flex items-center space-x-2 text-xs text-purple-700 bg-purple-50 px-3.5 py-2 rounded-xl border border-purple-200 shrink-0">
                <FileCheck className="w-4 h-4 text-purple-primary" />
                <span className="font-bold">Đề cương chuẩn hóa 100%</span>
              </div>
            </div>

            {/* Introduction / Description */}
            <div className="space-y-4">
              <h3 className="text-sm font-heading font-bold text-purple-900 uppercase tracking-wider flex items-center space-x-2">
                <Award className="w-4 h-4 text-purple-primary" />
                <span>Giới Thiệu Học Phần & Chuẩn Đầu Ra (CLOs)</span>
              </h3>
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed text-justify">
                {textbook.description}
              </p>

              {textbook.learningOutcomes && textbook.learningOutcomes.length > 0 && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                  {textbook.learningOutcomes.map((clo, idx) => (
                    <div key={idx} className="p-3 rounded-2xl bg-purple-50/60 border border-purple-100 flex items-start space-x-2.5">
                      <CheckCircle className="w-4 h-4 text-purple-primary shrink-0 mt-0.5" />
                      <span className="text-xs text-slate-700 font-medium leading-relaxed">
                        {clo}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Chapters Rendering */}
          <div className="space-y-12">
            {filteredChapters.map((chapter) => (
              <article
                key={chapter.id}
                id={`chapter-${chapter.id}`}
                className="bg-white rounded-3xl p-6 sm:p-10 border border-purple-100 shadow-3d-sm space-y-8 scroll-mt-24"
              >
                {/* Chapter Title Badge & Actions */}
                <div className="pb-6 border-b border-purple-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <span className="px-3 py-1 rounded-lg bg-gradient-to-r from-purple-primary to-purple-royal text-white text-xs font-black tracking-wider uppercase inline-block mb-2">
                      Chương {chapter.id}
                    </span>
                    <h3 className="text-2xl sm:text-3xl font-heading font-black text-purple-950">
                      {chapter.title}
                    </h3>
                  </div>

                  <button
                    onClick={() => onOpenQuizModal(courseId)}
                    className="self-start sm:self-center px-4 py-2 rounded-xl text-xs font-bold bg-purple-50 hover:bg-purple-primary hover:text-white text-purple-primary border border-purple-200 transition-all flex items-center space-x-1.5 shadow-xs"
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Luyện trắc nghiệm Chương {chapter.id}</span>
                  </button>
                </div>

                {/* Chapter Objectives Box */}
                {chapter.objectives && (
                  <div className="p-5 rounded-2xl bg-purple-50/80 border border-purple-200/80 space-y-2.5">
                    <h4 className="text-xs font-heading font-black text-purple-900 uppercase tracking-wider flex items-center space-x-2">
                      <Lightbulb className="w-4 h-4 text-purple-primary" />
                      <span>Mục Tiêu & Chuẩn Đầu Ra Chương {chapter.id}</span>
                    </h4>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-700">
                      {chapter.objectives.map((obj, i) => (
                        <li key={i} className="flex items-start space-x-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-purple-primary shrink-0 mt-1.5" />
                          <span className="leading-relaxed">{obj}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Conceptual SVG Diagram */}
                {chapter.diagramSvg && (
                  <figure className="my-8 space-y-3">
                    <div 
                      className="p-4 sm:p-6 rounded-3xl bg-slate-50 border border-purple-200/60 overflow-hidden shadow-inner flex items-center justify-center"
                      dangerouslySetInnerHTML={{ __html: chapter.diagramSvg }}
                    />
                    {chapter.diagramCaption && (
                      <figcaption className="text-center text-xs font-bold text-purple-900 italic">
                        {chapter.diagramCaption}
                      </figcaption>
                    )}
                  </figure>
                )}

                {/* Subsections Content */}
                <div className="space-y-8">
                  {chapter.sections && chapter.sections.map((section) => (
                    <section
                      key={section.code}
                      id={`sec-${section.code.replace(/\./g, '-')}`}
                      className="space-y-4 pt-4 border-t border-purple-50 scroll-mt-28"
                    >
                      <h4 className="text-lg sm:text-xl font-heading font-black text-purple-950 flex items-center space-x-2">
                        <span className="text-purple-primary font-mono">{section.code}</span>
                        <span>{section.title}</span>
                      </h4>

                      {/* Section Content Paragraphs */}
                      <div className={`text-slate-800 ${fontSizeClass} space-y-4 text-justify whitespace-pre-line`}>
                        {section.content}
                      </div>

                      {/* Highlight Box if available */}
                      {section.highlight && (
                        <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 text-amber-950 text-xs sm:text-sm leading-relaxed font-medium">
                          <strong className="text-amber-900 font-bold block mb-1">Ghi chú quan trọng:</strong>
                          {section.highlight}
                        </div>
                      )}

                      {/* Vietnam / Global Real-world Example */}
                      {section.caseExample && (
                        <div className="p-5 rounded-2xl bg-purple-50/90 border border-purple-200 space-y-2">
                          <div className="flex items-center space-x-2 text-xs font-heading font-black text-purple-900 uppercase tracking-wider">
                            <Globe className="w-4 h-4 text-purple-primary" />
                            <span>Tình Huống Thực Tiễn Doanh Nghiệp (Case Example)</span>
                          </div>
                          <p className="text-xs sm:text-sm text-slate-700 leading-relaxed italic">
                            "{section.caseExample}"
                          </p>
                        </div>
                      )}
                    </section>
                  ))}
                </div>

                {/* Chapter Summary Card */}
                {chapter.summary && (
                  <div className="p-6 rounded-2xl bg-gradient-to-br from-purple-50 to-indigo-50 border border-purple-200 space-y-3">
                    <h4 className="text-xs font-heading font-black text-purple-900 uppercase tracking-wider flex items-center space-x-2">
                      <Bookmark className="w-4 h-4 text-purple-primary" />
                      <span>Tóm Tắt Khái Niệm Trọng Tâm Chương {chapter.id}</span>
                    </h4>
                    <p className="text-xs sm:text-sm text-slate-700 leading-relaxed text-justify">
                      {chapter.summary}
                    </p>
                  </div>
                )}

                {/* Review Questions & Practical Exercises */}
                {chapter.reviewQuestions && chapter.reviewQuestions.length > 0 && (
                  <div className="p-6 rounded-2xl bg-white border-2 border-purple-100 space-y-4">
                    <div className="flex items-center justify-between">
                      <h4 className="text-xs font-heading font-black text-purple-900 uppercase tracking-wider flex items-center space-x-2">
                        <HelpCircle className="w-4 h-4 text-purple-primary" />
                        <span>Câu Hỏi Ôn Tập Tự Luận & Thảo Luận Chương {chapter.id}</span>
                      </h4>
                      <span className="text-[11px] font-bold text-purple-700">
                        {chapter.reviewQuestions.length} Câu
                      </span>
                    </div>

                    <ol className="space-y-2.5 list-decimal list-inside text-xs sm:text-sm text-slate-700">
                      {chapter.reviewQuestions.map((q, qIdx) => (
                        <li key={qIdx} className="leading-relaxed pl-1">
                          <span className="font-medium text-slate-800">{q}</span>
                        </li>
                      ))}
                    </ol>
                  </div>
                )}

                {/* Case Study if present */}
                {chapter.caseStudy && (
                  <div className="p-6 rounded-2xl bg-purple-950 text-white space-y-3 shadow-3d-sm">
                    <div className="flex items-center space-x-2 text-xs font-bold text-purple-300 uppercase tracking-wider">
                      <Sparkles className="w-4 h-4 text-purple-300" />
                      <span>Bài Tập Tình Huống Vận Dụng (Case Study)</span>
                    </div>
                    <h4 className="text-base font-bold text-white">
                      {chapter.caseStudy.title}
                    </h4>
                    <p className="text-xs sm:text-sm text-purple-100/90 leading-relaxed text-justify">
                      {chapter.caseStudy.scenario}
                    </p>
                    {chapter.caseStudy.tasks && (
                      <div className="pt-3 border-t border-purple-800/80 space-y-2">
                        <span className="text-xs font-bold text-purple-200">Nhiệm vụ sinh viên:</span>
                        <ul className="space-y-1 text-xs text-purple-100 list-disc list-inside">
                          {chapter.caseStudy.tasks.map((task, tIdx) => (
                            <li key={tIdx}>{task}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                )}
              </article>
            ))}
          </div>

          {/* Academic References Section (APA 7th Edition) */}
          <section
            id="academic-references"
            className="bg-white rounded-3xl p-6 sm:p-10 border border-purple-100 shadow-3d-sm space-y-6 scroll-mt-24"
          >
            <div className="flex items-center space-x-3 pb-4 border-b border-purple-100">
              <div className="w-10 h-10 rounded-2xl bg-purple-100 text-purple-primary flex items-center justify-center font-black">
                <FileCheck className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-xl font-heading font-black text-purple-950">
                  Tài Liệu Tham Khảo Học Thuật
                </h3>
                <p className="text-xs text-slate-600">
                  Được chuẩn hóa nghiêm ngặt theo quy chuẩn học thuật quốc tế APA 7th Edition
                </p>
              </div>
            </div>

            <div className="space-y-4">
              {textbook.references && textbook.references.map((ref, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-2xl bg-purple-50/50 border border-purple-100 text-xs sm:text-sm text-slate-800 space-y-1.5 flex items-start space-x-3"
                >
                  <span className="font-mono font-bold text-purple-primary shrink-0 mt-0.5">
                    [{idx + 1}]
                  </span>
                  <div className="space-y-1 leading-relaxed">
                    <div>{ref.citation || ref}</div>
                    {ref.url && (
                      <a
                        href={ref.url}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center space-x-1 text-xs font-bold text-purple-primary hover:underline pt-0.5"
                      >
                        <span>Truy cập nguồn tài liệu / DOI</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}
