import React, { useState, useEffect } from 'react';
import {
  BookOpen,
  List,
  Search,
  Printer,
  Sparkles,
  FileCheck,
  CheckCircle,
  HelpCircle,
  Bookmark,
  Globe,
  Award,
  Lightbulb,
  ExternalLink,
  ZoomIn,
  ZoomOut,
  RotateCcw,
  Maximize2,
  X,
  Briefcase,
  ClipboardList
} from 'lucide-react';

/**
 * Định dạng nội dung học thuật theo đoạn văn, tiêu mục số và danh sách gạch đầu dòng dễ tra cứu
 */
function FormattedAcademicContent({ content, textSizeClass }) {
  if (!content) return null;
  const blocks = content.split(/\n\s*\n/).filter((b) => b.trim().length > 0);

  return (
    <div className={`space-y-4 text-slate-800 ${textSizeClass} leading-[1.65]`}>
      {blocks.map((block, bIdx) => {
        const lines = block.split('\n').filter((l) => l.trim().length > 0);

        return (
          <div key={bIdx} className="space-y-2">
            {lines.map((rawLine, lIdx) => {
              const line = rawLine.trim();

              // Tiểu mục đánh số thập phân như 1.1.1., 2.3.2.
              const subMatch = line.match(/^(\d+\.\d+\.\d+\.?\s+[^:]+:)(.*)$/);
              if (subMatch) {
                return (
                  <p key={lIdx} className="pt-1">
                    <strong className="text-purple-950 font-bold">{subMatch[1]}</strong>
                    {subMatch[2]}
                  </p>
                );
              }

              // Mục đánh số 1., 2., 3. có dấu hai chấm
              const numMatch = line.match(/^(\d+\.\s+[^:]+:)(.*)$/);
              if (numMatch) {
                return (
                  <p key={lIdx} className="pt-1">
                    <strong className="text-purple-900 font-bold">{numMatch[1]}</strong>
                    {numMatch[2]}
                  </p>
                );
              }

              // Gạch đầu dòng cấp 1 (- ...)
              if (line.startsWith('- ')) {
                const body = line.slice(2);
                const colonIdx = body.indexOf(':');
                return (
                  <div key={lIdx} className="flex items-start space-x-2.5 pl-2 sm:pl-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-purple-primary shrink-0 mt-[0.65em]" />
                    <p className="flex-1">
                      {colonIdx > 0 && colonIdx < 65 ? (
                        <>
                          <strong className="text-slate-900 font-semibold">{body.slice(0, colonIdx + 1)}</strong>
                          {body.slice(colonIdx + 1)}
                        </>
                      ) : (
                        body
                      )}
                    </p>
                  </div>
                );
              }

              // Gạch đầu dòng cấp 2 (+ ...)
              if (line.startsWith('+ ')) {
                const body = line.slice(2);
                const colonIdx = body.indexOf(':');
                return (
                  <div key={lIdx} className="flex items-start space-x-2 pl-6 sm:pl-8 text-slate-700">
                    <span className="w-1.5 h-1.5 rounded-full border border-purple-primary shrink-0 mt-[0.65em]" />
                    <p className="flex-1">
                      {colonIdx > 0 && colonIdx < 55 ? (
                        <>
                          <strong className="text-slate-900 font-semibold">{body.slice(0, colonIdx + 1)}</strong>
                          {body.slice(colonIdx + 1)}
                        </>
                      ) : (
                        body
                      )}
                    </p>
                  </div>
                );
              }

              return <p key={lIdx}>{line}</p>;
            })}
          </div>
        );
      })}
    </div>
  );
}

/**
 * Tách URL hoặc DOI từ chuỗi tài liệu tham khảo APA 7
 */
function renderReferenceText(ref) {
  const text = typeof ref === 'string' ? ref : ref?.citation || '';
  const urlMatch = text.match(/(https?:\/\/[^\s]+)/);
  if (!urlMatch) return <span>{text}</span>;

  const url = urlMatch[1];
  const before = text.slice(0, urlMatch.index).trim();
  return (
    <div className="space-y-1">
      <span>{before}</span>
      <div>
        <a
          href={url}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center space-x-1 text-sm font-bold text-purple-primary hover:underline break-all"
        >
          <span>{url}</span>
          <ExternalLink className="w-3.5 h-3.5 shrink-0" />
        </a>
      </div>
    </div>
  );
}

export default function DigitalTextbookReader({ textbook, onOpenQuizModal, courseId }) {
  const [activeChapterId, setActiveChapterId] = useState(textbook?.chapters?.[0]?.id || 1);
  const [searchQuery, setSearchQuery] = useState('');
  const [fontSize, setFontSize] = useState('base'); // 'base' (16-17px) | 'lg' (18px) | 'xl' (19-20px)
  const [mobileTocOpen, setMobileTocOpen] = useState(false);

  // Hộp thoại phóng to sơ đồ
  const [zoomedDiagram, setZoomedDiagram] = useState(null); // { title, svg }
  const [zoomScale, setZoomScale] = useState(1);

  useEffect(() => {
    setActiveChapterId(textbook?.chapters?.[0]?.id || 1);
    setSearchQuery('');
  }, [textbook?.courseId]);

  // Hỗ trợ phím Escape đóng hộp thoại phóng to sơ đồ
  useEffect(() => {
    if (!zoomedDiagram) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setZoomedDiagram(null);
        setZoomScale(1);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [zoomedDiagram]);

  if (!textbook) {
    return (
      <div className="p-8 text-center bg-white rounded-3xl border border-purple-100 shadow-sm">
        <p className="text-base text-slate-600 font-medium">Đang tải nội dung giáo trình...</p>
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

  const openDiagramZoom = (title, svg) => {
    setZoomedDiagram({ title, svg });
    setZoomScale(1.15);
  };

  const textSizeClass = {
    base: 'text-[16px] sm:text-[17px]',
    lg: 'text-[17px] sm:text-[18px]',
    xl: 'text-[18px] sm:text-[20px]'
  }[fontSize];

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const filteredChapters = normalizedQuery
    ? textbook.chapters.filter(
        (ch) =>
          ch.title.toLowerCase().includes(normalizedQuery) ||
          ch.summary?.toLowerCase().includes(normalizedQuery) ||
          ch.keyTerms?.some(
            (kt) =>
              kt.term.toLowerCase().includes(normalizedQuery) ||
              kt.definition.toLowerCase().includes(normalizedQuery)
          ) ||
          ch.sections?.some(
            (sec) =>
              sec.title.toLowerCase().includes(normalizedQuery) ||
              sec.content?.toLowerCase().includes(normalizedQuery) ||
              sec.examples?.toLowerCase().includes(normalizedQuery) ||
              sec.caseStudy?.toLowerCase().includes(normalizedQuery)
          )
      )
    : textbook.chapters;

  return (
    <div className="space-y-6">
      {/* Thanh công cụ đọc giáo trình */}
      <div className="bg-white/95 backdrop-blur-md rounded-2xl p-3.5 sm:p-4 border border-purple-200 shadow-3d-sm flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3 sticky top-20 z-20 print:hidden">
        <div className="flex items-center space-x-2 flex-1">
          <button
            type="button"
            onClick={() => setMobileTocOpen(true)}
            className="lg:hidden flex items-center space-x-1.5 px-3.5 py-2.5 rounded-xl bg-purple-50 text-purple-900 text-xs sm:text-sm font-bold border border-purple-200 hover:bg-purple-100 transition-colors min-h-[44px] shrink-0"
          >
            <List className="w-4 h-4 text-purple-primary" />
            <span>Mục lục</span>
          </button>

          <div className="relative flex-1 md:max-w-sm">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-purple-500" />
            <input
              type="text"
              placeholder="Tra cứu chương, mục, thuật ngữ..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              aria-label="Tra cứu nội dung giáo trình"
              className="w-full pl-10 pr-9 py-2.5 rounded-xl border border-purple-200 bg-purple-50/50 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-purple-primary/30 min-h-[44px]"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Xóa từ khóa tìm kiếm"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-slate-500 hover:text-slate-800"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Cỡ chữ, In PDF, Thi thử */}
        <div className="flex flex-wrap items-center justify-between md:justify-end gap-2">
          <div className="flex items-center bg-purple-50 p-1 rounded-xl border border-purple-200" role="group" aria-label="Điều chỉnh cỡ chữ">
            {[
              { id: 'base', label: '16px', title: 'Cỡ chữ tiêu chuẩn 16 đến 17px' },
              { id: 'lg', label: '18px', title: 'Cỡ chữ lớn 18px' },
              { id: 'xl', label: '20px', title: 'Cỡ chữ rất lớn' }
            ].map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setFontSize(opt.id)}
                title={opt.title}
                className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-colors min-h-[36px] ${
                  fontSize === opt.id
                    ? 'bg-purple-primary text-white shadow-xs'
                    : 'text-slate-700 hover:text-purple-950'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => window.print()}
            className="flex items-center space-x-1.5 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold bg-purple-50 text-purple-900 border border-purple-200 hover:bg-purple-primary hover:text-white transition-colors min-h-[44px]"
            title="In hoặc lưu PDF giáo trình"
          >
            <Printer className="w-4 h-4" />
            <span>In hoặc lưu PDF</span>
          </button>

          <button
            type="button"
            onClick={() => onOpenQuizModal(courseId, 'mock', null)}
            className="flex items-center space-x-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold bg-gradient-to-r from-purple-primary to-purple-royal text-white shadow-3d-sm hover:opacity-95 transition-opacity min-h-[44px]"
          >
            <Sparkles className="w-4 h-4" />
            <span>Thi thử 40 câu</span>
          </button>
        </div>
      </div>

      {/* Bố cục 2 cột trên desktop, 1 cột trên mobile */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Mục lục cố định trên Desktop */}
        <aside className="hidden lg:block lg:col-span-4 xl:col-span-3 sticky top-40 max-h-[calc(100vh-180px)] overflow-y-auto bg-white p-5 rounded-3xl border border-purple-100 shadow-3d-sm space-y-4 print:hidden">
          <div className="flex items-center justify-between pb-3 border-b border-purple-100">
            <div className="flex items-center space-x-2">
              <BookOpen className="w-4 h-4 text-purple-primary" />
              <h2 className="text-xs font-heading font-black text-purple-950 uppercase tracking-wider">
                Mục Lục Giáo Trình
              </h2>
            </div>
            <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-purple-100 text-purple-900">
              {textbook.chapters.length} chương
            </span>
          </div>

          <nav className="space-y-2" aria-label="Mục lục giáo trình chi tiết">
            <button
              type="button"
              onClick={() => handleScrollTo('textbook-overview')}
              className="w-full text-left px-3 py-2 rounded-xl text-xs font-bold text-slate-700 hover:bg-purple-50 hover:text-purple-950 transition-colors"
            >
              Giới thiệu và Chuẩn đầu ra
            </button>

            {textbook.chapters.map((ch) => {
              const isActive = activeChapterId === ch.id;
              return (
                <div key={ch.id} className="space-y-1">
                  <button
                    type="button"
                    onClick={() => {
                      setActiveChapterId(ch.id);
                      handleScrollTo(`chapter-${ch.id}`);
                    }}
                    className={`w-full text-left p-2.5 rounded-xl text-xs font-bold transition-colors flex items-start space-x-2.5 ${
                      isActive
                        ? 'bg-purple-100 text-purple-950'
                        : 'text-slate-700 hover:bg-purple-50 hover:text-purple-950'
                    }`}
                  >
                    <span className="w-6 h-6 rounded-lg bg-purple-primary text-white font-black text-[11px] flex items-center justify-center shrink-0 mt-0.5">
                      {ch.id}
                    </span>
                    <span className="leading-snug">{ch.title}</span>
                  </button>

                  {ch.sections && ch.sections.length > 0 && (
                    <div className="pl-5 pr-1 py-1 space-y-1 border-l-2 border-purple-200 ml-3">
                      {ch.sections.map((sec) => {
                        const secKey = String(sec.id || sec.title).replace(/[^a-zA-Z0-9]+/g, '-');
                        return (
                          <button
                            key={secKey}
                            type="button"
                            onClick={() => {
                              setActiveChapterId(ch.id);
                              handleScrollTo(`sec-${ch.id}-${secKey}`);
                            }}
                            className="w-full text-left py-1.5 px-2 rounded-lg text-xs font-medium text-slate-600 hover:text-purple-primary hover:bg-purple-50 transition-colors block leading-snug"
                          >
                            {sec.title}
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}

            <button
              type="button"
              onClick={() => handleScrollTo('academic-references')}
              className="w-full text-left p-2.5 rounded-xl text-xs font-bold text-slate-700 hover:bg-purple-50 hover:text-purple-950 transition-colors flex items-center space-x-2"
            >
              <FileCheck className="w-4 h-4 text-purple-primary shrink-0" />
              <span>Tài liệu tham khảo (APA 7)</span>
            </button>
          </nav>
        </aside>

        {/* Ngăn kéo Mục lục trên Mobile */}
        {mobileTocOpen && (
          <div className="fixed inset-0 z-50 lg:hidden flex">
            <div
              className="fixed inset-0 bg-purple-950/50 backdrop-blur-xs"
              onClick={() => setMobileTocOpen(false)}
            />
            <div className="relative w-11/12 max-w-sm bg-white h-full shadow-2xl flex flex-col p-5 z-10 space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-purple-100">
                <div className="flex items-center space-x-2">
                  <BookOpen className="w-5 h-5 text-purple-primary" />
                  <h2 className="font-heading font-black text-purple-950 text-base">
                    Mục Lục Giáo Trình
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setMobileTocOpen(false)}
                  aria-label="Đóng mục lục"
                  className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-xl text-slate-600 bg-slate-100"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="overflow-y-auto space-y-2.5 flex-1 pr-1">
                {textbook.chapters.map((ch) => (
                  <div key={ch.id} className="space-y-1">
                    <button
                      type="button"
                      onClick={() => {
                        setActiveChapterId(ch.id);
                        handleScrollTo(`chapter-${ch.id}`);
                      }}
                      className="w-full text-left p-3 rounded-xl text-sm font-bold text-purple-950 bg-purple-50/70 hover:bg-purple-100 flex items-start space-x-2.5 min-h-[44px]"
                    >
                      <span className="w-6 h-6 rounded-lg bg-purple-primary text-white font-black text-xs flex items-center justify-center shrink-0">
                        {ch.id}
                      </span>
                      <span className="leading-snug">{ch.title}</span>
                    </button>
                    {ch.sections && (
                      <div className="pl-5 space-y-1 border-l-2 border-purple-200 ml-3">
                        {ch.sections.map((sec) => {
                          const secKey = String(sec.id || sec.title).replace(/[^a-zA-Z0-9]+/g, '-');
                          return (
                            <button
                              key={secKey}
                              type="button"
                              onClick={() => {
                                setActiveChapterId(ch.id);
                                handleScrollTo(`sec-${ch.id}-${secKey}`);
                              }}
                              className="w-full text-left py-2 px-2.5 text-sm text-slate-700 hover:text-purple-primary block min-h-[40px]"
                            >
                              {sec.title}
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>
                ))}
                <button
                  type="button"
                  onClick={() => handleScrollTo('academic-references')}
                  className="w-full text-left p-3 rounded-xl text-sm font-bold text-purple-900 hover:bg-purple-50 flex items-center space-x-2 min-h-[44px]"
                >
                  <FileCheck className="w-4 h-4 text-purple-primary" />
                  <span>Tài liệu tham khảo (APA 7)</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Cột nội dung giáo trình chính */}
        <div className="col-span-1 lg:col-span-8 xl:col-span-9 space-y-10 min-w-0">
          {/* Phần Mở đầu và Chuẩn đầu ra môn học */}
          <section
            id="textbook-overview"
            className="bg-white rounded-3xl p-6 sm:p-9 border border-purple-100 shadow-3d-sm space-y-6 scroll-mt-36"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-purple-100">
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-3 py-1 rounded-full text-xs font-bold bg-purple-100 text-purple-950 border border-purple-200">
                    Mã học phần: {textbook.courseCode}
                  </span>
                  <span className="px-3 py-1 rounded-full text-xs font-bold bg-purple-50 text-purple-900 border border-purple-200">
                    {textbook.credits} Tín chỉ
                  </span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-heading font-black text-purple-950 pt-1">
                  Giáo Trình {textbook.courseName}
                </h2>
                <p className="text-sm text-slate-600">
                  {textbook.department} · {textbook.hours}
                </p>
              </div>
            </div>

            {/* Lời giới thiệu */}
            <div className="space-y-3">
              <h3 className="text-base font-heading font-black text-purple-950 uppercase tracking-wide flex items-center space-x-2">
                <Award className="w-5 h-5 text-purple-primary" />
                <span>Giới Thiệu Học Phần</span>
              </h3>
              <p className={`text-slate-800 ${textSizeClass} leading-[1.65]`}>
                {textbook.introduction}
              </p>
            </div>

            {/* Mục tiêu và Chuẩn đầu ra (Kiến thức - Kỹ năng - Trách nhiệm) */}
            {textbook.objectives && (
              <div className="space-y-4 pt-2">
                <h3 className="text-base font-heading font-black text-purple-950 uppercase tracking-wide flex items-center space-x-2">
                  <ClipboardList className="w-5 h-5 text-purple-primary" />
                  <span>Mục Tiêu và Chuẩn Đầu Ra</span>
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {textbook.objectives.knowledge && (
                    <div className="p-4 rounded-2xl bg-purple-50/70 border border-purple-200/80 space-y-2.5">
                      <h4 className="text-sm font-bold text-purple-950">Về kiến thức</h4>
                      <ul className="space-y-2 text-sm text-slate-800 leading-[1.6]">
                        {textbook.objectives.knowledge.map((item, idx) => (
                          <li key={idx} className="flex items-start space-x-2">
                            <CheckCircle className="w-4 h-4 text-purple-primary shrink-0 mt-1" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {textbook.objectives.skills && (
                    <div className="p-4 rounded-2xl bg-purple-50/50 border border-purple-200/80 space-y-2.5">
                      <h4 className="text-sm font-bold text-purple-950">Về kỹ năng</h4>
                      <ul className="space-y-2 text-sm text-slate-800 leading-[1.6]">
                        {textbook.objectives.skills.map((item, idx) => (
                          <li key={idx} className="flex items-start space-x-2">
                            <CheckCircle className="w-4 h-4 text-purple-primary shrink-0 mt-1" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {textbook.objectives.responsibility && (
                    <div className="p-4 rounded-2xl bg-slate-50 border border-purple-200/70 space-y-2.5">
                      <h4 className="text-sm font-bold text-purple-950">Về năng lực tự chủ và trách nhiệm</h4>
                      <ul className="space-y-2 text-sm text-slate-800 leading-[1.6]">
                        {textbook.objectives.responsibility.map((item, idx) => (
                          <li key={idx} className="flex items-start space-x-2">
                            <CheckCircle className="w-4 h-4 text-purple-primary shrink-0 mt-1" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </div>
            )}
          </section>

          {/* Kết quả tìm kiếm rỗng */}
          {filteredChapters.length === 0 && (
            <div className="bg-white rounded-3xl p-10 border border-purple-100 text-center space-y-3">
              <p className="text-base font-bold text-slate-800">
                Không tìm thấy nội dung phù hợp với từ khóa "{searchQuery}".
              </p>
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="px-5 py-2.5 rounded-xl text-sm font-bold bg-purple-primary text-white min-h-[44px]"
              >
                Hiển thị lại toàn bộ giáo trình
              </button>
            </div>
          )}

          {/* Các Chương học chi tiết */}
          <div className="space-y-10">
            {filteredChapters.map((chapter) => (
              <article
                key={chapter.id}
                id={`chapter-${chapter.id}`}
                className="bg-white rounded-3xl p-5 sm:p-9 border border-purple-100 shadow-3d-sm space-y-8 scroll-mt-36"
              >
                {/* Tiêu đề Chương */}
                <div className="pb-6 border-b border-purple-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="space-y-2">
                    <span className="px-3 py-1 rounded-lg bg-gradient-to-r from-purple-primary to-purple-royal text-white text-xs font-black tracking-wider uppercase inline-block">
                      Chương {chapter.id}
                    </span>
                    <h2 className="text-2xl sm:text-3xl font-heading font-black text-purple-950 leading-snug">
                      {chapter.title}
                    </h2>
                  </div>

                  <button
                    type="button"
                    onClick={() => onOpenQuizModal(courseId, 'chapter', chapter.id)}
                    className="self-start sm:self-center px-4 py-3 rounded-xl text-sm font-bold bg-purple-50 hover:bg-purple-primary hover:text-white text-purple-900 border border-purple-200 transition-colors flex items-center space-x-2 shrink-0 min-h-[44px] print:hidden"
                  >
                    <Sparkles className="w-4 h-4" />
                    <span>Ôn tập Chương {chapter.id} (20 câu · 45 phút)</span>
                  </button>
                </div>

                {/* Sơ đồ hệ thống hóa kiến thức SVG Responsive có thể phóng to */}
                {chapter.mindmapSvg && (
                  <figure className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-heading font-bold text-purple-950">
                        Sơ đồ hệ thống hóa kiến thức Chương {chapter.id}
                      </span>
                      <button
                        type="button"
                        onClick={() => openDiagramZoom(`Sơ đồ Chương ${chapter.id}: ${chapter.title}`, chapter.mindmapSvg)}
                        className="inline-flex items-center space-x-1.5 px-3 py-2 rounded-xl text-xs font-bold bg-purple-100 text-purple-950 hover:bg-purple-primary hover:text-white transition-colors min-h-[40px] print:hidden"
                      >
                        <Maximize2 className="w-3.5 h-3.5" />
                        <span>Phóng to sơ đồ</span>
                      </button>
                    </div>

                    <div
                      onClick={() => openDiagramZoom(`Sơ đồ Chương ${chapter.id}: ${chapter.title}`, chapter.mindmapSvg)}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          openDiagramZoom(`Sơ đồ Chương ${chapter.id}: ${chapter.title}`, chapter.mindmapSvg);
                        }
                      }}
                      aria-label={`Nhấp để phóng to sơ đồ Chương ${chapter.id}`}
                      className="p-3 sm:p-5 rounded-2xl bg-[#F8F5FF] border border-purple-200 overflow-hidden cursor-zoom-in hover:border-purple-primary transition-colors"
                    >
                      <div
                        className="w-full [&_svg]:w-full [&_svg]:h-auto [&_svg]:max-w-full [&_svg]:block"
                        dangerouslySetInnerHTML={{ __html: chapter.mindmapSvg }}
                      />
                    </div>
                    <figcaption className="text-center text-xs sm:text-sm text-slate-600 italic">
                      Hình {chapter.id}. Sơ đồ cấu trúc nội dung trọng tâm {chapter.title}. Nhấp vào sơ đồ để phóng to xem chi tiết.
                    </figcaption>
                  </figure>
                )}

                {/* Nội dung các mục và tiểu mục theo đúng hệ thống đánh số đề cương */}
                <div className="space-y-9">
                  {chapter.sections &&
                    chapter.sections.map((section) => {
                      const secKey = String(section.id || section.title).replace(/[^a-zA-Z0-9]+/g, '-');
                      return (
                        <section
                          key={secKey}
                          id={`sec-${chapter.id}-${secKey}`}
                          className="space-y-5 pt-6 border-t border-purple-100 scroll-mt-36"
                        >
                          <h3 className="text-xl sm:text-2xl font-heading font-black text-purple-950 leading-snug">
                            {section.title}
                          </h3>

                          {/* Nội dung học thuật chuẩn 16-18px, line-height 1.65 */}
                          <FormattedAcademicContent
                            content={section.content}
                            textSizeClass={textSizeClass}
                          />

                          {/* Ví dụ thực tiễn */}
                          {section.examples && (
                            <div className="p-5 rounded-2xl bg-purple-50/80 border-l-4 border-purple-primary space-y-2">
                              <div className="flex items-center space-x-2 text-sm font-heading font-bold text-purple-950">
                                <Globe className="w-4 h-4 text-purple-primary shrink-0" />
                                <span>Ví dụ thực tiễn</span>
                              </div>
                              <p className={`text-slate-800 ${textSizeClass} leading-[1.65]`}>
                                {section.examples}
                              </p>
                            </div>
                          )}

                          {/* Tình huống vận dụng */}
                          {section.caseStudy && (
                            <div className="p-5 rounded-2xl bg-[#FAF7FD] border border-purple-200 space-y-2">
                              <div className="flex items-center space-x-2 text-sm font-heading font-bold text-purple-950">
                                <Briefcase className="w-4 h-4 text-purple-primary shrink-0" />
                                <span>Tình huống vận dụng</span>
                              </div>
                              <p className={`text-slate-800 ${textSizeClass} leading-[1.65]`}>
                                {section.caseStudy}
                              </p>
                            </div>
                          )}
                        </section>
                      );
                    })}
                </div>

                {/* Kiến thức trọng tâm và Khái niệm cốt lõi */}
                {chapter.keyTerms && chapter.keyTerms.length > 0 && (
                  <div className="p-5 sm:p-6 rounded-2xl bg-purple-50/70 border border-purple-200 space-y-4">
                    <h3 className="text-base font-heading font-black text-purple-950 uppercase tracking-wide flex items-center space-x-2">
                      <Lightbulb className="w-5 h-5 text-purple-primary" />
                      <span>Kiến Thức Trọng Tâm Chương {chapter.id}</span>
                    </h3>
                    <dl className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                      {chapter.keyTerms.map((item, kIdx) => (
                        <div key={kIdx} className="p-4 rounded-xl bg-white border border-purple-100 space-y-1">
                          <dt className="text-sm font-bold text-purple-950">{item.term}</dt>
                          <dd className="text-sm sm:text-base text-slate-700 leading-[1.6]">
                            {item.definition}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                )}

                {/* Tổng kết chương */}
                {chapter.summary && (
                  <div className="p-5 sm:p-6 rounded-2xl bg-gradient-to-br from-purple-50 to-white border border-purple-200 space-y-2.5">
                    <h3 className="text-base font-heading font-black text-purple-950 uppercase tracking-wide flex items-center space-x-2">
                      <Bookmark className="w-5 h-5 text-purple-primary" />
                      <span>Tổng Kết Chương {chapter.id}</span>
                    </h3>
                    <p className={`text-slate-800 ${textSizeClass} leading-[1.65]`}>
                      {chapter.summary}
                    </p>
                  </div>
                )}

                {/* Câu hỏi ôn tập và Bài tập vận dụng */}
                {((chapter.reviewQuestions && chapter.reviewQuestions.length > 0) || chapter.practicalExercise) && (
                  <div className="p-5 sm:p-6 rounded-2xl bg-white border-2 border-purple-100 space-y-5">
                    {chapter.reviewQuestions && chapter.reviewQuestions.length > 0 && (
                      <div className="space-y-3">
                        <h3 className="text-base font-heading font-black text-purple-950 uppercase tracking-wide flex items-center space-x-2">
                          <HelpCircle className="w-5 h-5 text-purple-primary" />
                          <span>Câu Hỏi Ôn Tập Chương {chapter.id}</span>
                        </h3>
                        <ul className={`space-y-2.5 text-slate-800 ${textSizeClass} leading-[1.65]`}>
                          {chapter.reviewQuestions.map((q, qIdx) => (
                            <li key={qIdx} className="pl-1 font-medium">
                              {q}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {chapter.practicalExercise && (
                      <div className="pt-4 border-t border-purple-100 space-y-2">
                        <h4 className="text-sm font-heading font-bold text-purple-950 uppercase tracking-wide">
                          Bài tập vận dụng thực hành
                        </h4>
                        <p className={`text-slate-800 ${textSizeClass} leading-[1.65]`}>
                          {chapter.practicalExercise}
                        </p>
                      </div>
                    )}

                    <div className="pt-3 border-t border-purple-100 flex justify-end print:hidden">
                      <button
                        type="button"
                        onClick={() => onOpenQuizModal(courseId, 'chapter', chapter.id)}
                        className="px-5 py-3 rounded-xl text-sm font-bold bg-purple-primary text-white btn-3d shadow-3d-sm flex items-center space-x-2 min-h-[44px]"
                      >
                        <Sparkles className="w-4 h-4" />
                        <span>Làm bài ôn tập Chương {chapter.id} (20 câu · 45 phút)</span>
                      </button>
                    </div>
                  </div>
                )}
              </article>
            ))}
          </div>

          {/* Tài liệu tham khảo chuẩn APA 7 */}
          {textbook.references && textbook.references.length > 0 && (
            <section
              id="academic-references"
              className="bg-white rounded-3xl p-6 sm:p-9 border border-purple-100 shadow-3d-sm space-y-5 scroll-mt-36"
            >
              <div className="flex items-center space-x-3 pb-4 border-b border-purple-100">
                <div className="w-10 h-10 rounded-2xl bg-purple-100 text-purple-primary flex items-center justify-center shrink-0">
                  <FileCheck className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-xl font-heading font-black text-purple-950">
                    Tài Liệu Tham Khảo Học Thuật
                  </h2>
                  <p className="text-sm text-slate-600">
                    Trình bày theo chuẩn trích dẫn học thuật APA 7
                  </p>
                </div>
              </div>

              <ol className="space-y-3">
                {textbook.references.map((ref, idx) => (
                  <li
                    key={idx}
                    className="p-4 rounded-2xl bg-purple-50/50 border border-purple-100 text-sm sm:text-base text-slate-800 leading-[1.6] flex items-start space-x-3"
                  >
                    <span className="font-mono font-bold text-purple-primary shrink-0">
                      [{idx + 1}]
                    </span>
                    <div className="min-w-0 flex-1">{renderReferenceText(ref)}</div>
                  </li>
                ))}
              </ol>
            </section>
          )}
        </div>
      </div>

      {/* Hộp thoại phóng to sơ đồ học thuật */}
      {zoomedDiagram && (
        <div
          className="fixed inset-0 z-50 bg-purple-950/80 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 animate-fadeIn print:hidden"
          role="dialog"
          aria-modal="true"
          aria-label={zoomedDiagram.title}
        >
          <div className="bg-white rounded-3xl w-full max-w-6xl max-h-[92vh] flex flex-col overflow-hidden shadow-2xl border border-purple-200">
            <div className="px-4 sm:px-6 py-4 bg-purple-50 border-b border-purple-200 flex flex-wrap items-center justify-between gap-3">
              <h3 className="text-sm sm:text-base font-heading font-black text-purple-950">
                {zoomedDiagram.title}
              </h3>

              <div className="flex items-center space-x-2">
                <button
                  type="button"
                  onClick={() => setZoomScale((s) => Math.max(0.75, Number((s - 0.25).toFixed(2))))}
                  className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-xl bg-white border border-purple-200 text-purple-900 hover:bg-purple-100"
                  aria-label="Thu nhỏ sơ đồ"
                >
                  <ZoomOut className="w-4 h-4" />
                </button>
                <span className="text-xs font-bold text-purple-950 min-w-[48px] text-center">
                  {Math.round(zoomScale * 100)}%
                </span>
                <button
                  type="button"
                  onClick={() => setZoomScale((s) => Math.min(2.5, Number((s + 0.25).toFixed(2))))}
                  className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-xl bg-white border border-purple-200 text-purple-900 hover:bg-purple-100"
                  aria-label="Phóng to sơ đồ"
                >
                  <ZoomIn className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setZoomScale(1)}
                  className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-xl bg-white border border-purple-200 text-purple-900 hover:bg-purple-100"
                  aria-label="Đặt lại tỷ lệ 100%"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setZoomedDiagram(null);
                    setZoomScale(1);
                  }}
                  className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-xl bg-purple-primary text-white hover:bg-purple-royal"
                  aria-label="Đóng cửa sổ phóng to"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-auto p-4 sm:p-8 bg-[#FAF7FD]">
              <div
                style={{
                  width: `${Math.round(zoomScale * 100)}%`,
                  minWidth: '100%'
                }}
                className="mx-auto transition-all duration-200 [&_svg]:w-full [&_svg]:h-auto"
                dangerouslySetInnerHTML={{ __html: zoomedDiagram.svg }}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
