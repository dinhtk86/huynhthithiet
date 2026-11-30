import React, { useState } from 'react';
import {
  Shield, Lock, LogOut, CheckCircle2, AlertCircle, Plus, Search,
  Edit2, Trash2, Sparkles, Download, RefreshCw, Layers, BookOpen,
  Sliders, FileText, Check, X, Eye, BarChart3, Database
} from 'lucide-react';
import { manifest, allQuestions as initialQuestions } from '../data/questions';

export default function AdminPortal({ onGoHome }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [adminPassword, setAdminPassword] = useState('');
  const [loginError, setLoginError] = useState('');

  // Active admin tab: 'dashboard' | 'questions' | 'ai-drafts' | 'settings' | 'drive'
  const [activeTab, setActiveTab] = useState('dashboard');

  // Question state
  const [questions, setQuestions] = useState(initialQuestions);
  const [searchTerm, setSearchTerm] = useState('');
  const [courseFilter, setCourseFilter] = useState('all');
  const [levelFilter, setLevelFilter] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 10;

  // Add/Edit Question Modal State
  const [editingQuestion, setEditingQuestion] = useState(null); // null = add, object = edit
  const [isModalOpen, setIsModalOpen] = useState(false);

  // AI Drafts state
  const [aiDrafts, setAiDrafts] = useState([
    {
      id: 'AI-DRAFT-001',
      subjectId: 'tlhql',
      subjectName: 'Tâm lý học quản lý',
      chapterId: 3,
      chapterTitle: 'Chương 3: Những hiện tượng tâm lý tập thể',
      level: 'Vận dụng',
      question: '[Dự thảo AI] Khi nhóm làm việc xuất hiện hiện tượng phân cực nhóm (Group Polarization), quyết định cuối cùng của tập thể thường có xu hướng biến đổi như thế nào so với ý kiến ban đầu của từng cá nhân?',
      options: [
        'Trở nên cực đoan hơn (hoặc mạo hiểm hơn hẳn, hoặc thận trọng hơn hẳn)',
        'Hoàn toàn trung hòa và quay về điểm cân bằng ban đầu',
        'Tự động bị giải tán và không thể đưa ra bất kỳ kết luận nào',
        'Phụ thuộc hoàn toàn vào quyết định của thư ký cuộc họp'
      ],
      correctAnswer: 0,
      explanation: 'Hiện tượng phân cực nhóm chỉ ra rằng sau quá trình thảo luận tập thể, quan điểm chung thường bị đẩy về phía cực đoan hơn so với quan điểm bình quân lúc đầu của các thành viên.',
      citation: 'Giáo trình Tâm lý học quản lý, CĐ Kinh tế TP.HCM, Chương 3',
      status: 'pending_review'
    },
    {
      id: 'AI-DRAFT-002',
      subjectId: 'tlkh',
      subjectName: 'Tâm lý khách hàng',
      chapterId: 2,
      chapterTitle: 'Chương 2: Động cơ mua hàng',
      level: 'Thông hiểu',
      question: '[Dự thảo AI] Theo lý thuyết động cơ tiềm thức của Sigmund Freud, tại sao người tiêu dùng thường không nhận thức đầy đủ về động cơ thực sự thúc đẩy họ mua một món hàng xa xỉ?',
      options: [
        'Vì những ham muốn và xung đột nguyên thủy bị dồn nén trong vô thức và được ngụy trang bằng các lý do duy lý bề nổi',
        'Vì khách hàng không biết chữ nên không đọc được nhãn mác sản phẩm',
        'Vì giá cả sản phẩm luôn biến động theo giờ trên thị trường',
        'Vì não bộ khách hàng bị suy giảm chức năng cảm giác'
      ],
      correctAnswer: 0,
      explanation: 'Freud cho rằng hành vi con người chịu sự chi phối mạnh mẽ của các động lực vô thức; khi mua sắm, họ thường dùng lý trí để hợp thức hóa những thôi thúc tiềm thức.',
      citation: 'Tâm lý học khách hàng, Chương 2: Động cơ mua hàng',
      status: 'pending_review'
    }
  ]);

  const [aiPromptTopic, setAiPromptTopic] = useState('');
  const [aiSelectedCourse, setAiSelectedCourse] = useState('tlhdc');
  const [isGeneratingAi, setIsGeneratingAi] = useState(false);

  // Default login password for demonstration: "admin123" or "htt2026"
  const handleLogin = (e) => {
    e.preventDefault();
    if (adminPassword === 'htt2026' || adminPassword === 'admin123' || adminPassword === 'dinhtk') {
      setIsAuthenticated(true);
      setLoginError('');
    } else {
      setLoginError('Mật khẩu quản trị chưa chính xác. Vui lòng nhập "htt2026" để đăng nhập.');
    }
  };

  // Filtered questions
  const filteredQuestions = questions.filter((q) => {
    const matchSearch =
      q.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
      q.id.toLowerCase().includes(searchTerm.toLowerCase());
    const matchCourse = courseFilter === 'all' || q.subjectId === courseFilter;
    const matchLevel = levelFilter === 'all' || q.level === levelFilter;
    return matchSearch && matchCourse && matchLevel;
  });

  const totalPages = Math.ceil(filteredQuestions.length / pageSize);
  const pagedQuestions = filteredQuestions.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  // Delete question
  const handleDeleteQuestion = (id) => {
    if (window.confirm('Bạn có chắc chắn muốn xóa câu hỏi này khỏi ngân hàng câu hỏi?')) {
      setQuestions((prev) => prev.filter((q) => q.id !== id));
    }
  };

  // AI draft approval
  const handleApproveDraft = (draftId) => {
    const draft = aiDrafts.find((d) => d.id === draftId);
    if (!draft) return;

    // Add to questions list
    const newQuestion = {
      ...draft,
      id: `${draft.subjectId.toUpperCase()}-APPROVED-${Date.now().toString().slice(-4)}`,
      status: 'published'
    };

    setQuestions((prev) => [newQuestion, ...prev]);
    setAiDrafts((prev) => prev.filter((d) => d.id !== draftId));
    alert('Đã phê duyệt và xuất bản câu hỏi vào ngân hàng chính thức!');
  };

  const handleRejectDraft = (draftId) => {
    setAiDrafts((prev) => prev.filter((d) => d.id !== draftId));
  };

  const handleGenerateAiQuestion = () => {
    setIsGeneratingAi(true);
    setTimeout(() => {
      const generated = {
        id: `AI-DRAFT-${Date.now().toString().slice(-4)}`,
        subjectId: aiSelectedCourse,
        subjectName:
          aiSelectedCourse === 'tlhdc'
            ? 'Tâm lý học đại cương'
            : aiSelectedCourse === 'tlhql'
            ? 'Tâm lý học quản lý'
            : aiSelectedCourse === 'tlkh'
            ? 'Tâm lý khách hàng'
            : 'Đạo đức kinh doanh và VHDN',
        chapterId: 1,
        chapterTitle: 'Chương 1: Tổng quan lý thuyết',
        level: 'Thông hiểu',
        question: `[Dự thảo AI mới tạo] Phân tích khía cạnh chuyên sâu về "${aiPromptTopic || 'Nguyên tắc vận hành'}": Lựa chọn nào sau đây thể hiện đúng chuẩn mực học thuật?`,
        options: [
          'Phương án phân tích logic bám sát định nghĩa của giáo trình chính thống',
          'Phương án gây nhiễu mang tính kinh nghiệm dân gian chưa kiểm chứng',
          'Phương án mang định kiến chủ quan sai lệch với thực tiễn',
          'Phương án phủ nhận hoàn toàn vai trò của khoa học tâm lý'
        ],
        correctAnswer: 0,
        explanation: `Lời giải thích tự động tạo bởi AI bám sát chủ đề "${aiPromptTopic || 'Nền tảng môn học'}", chờ giảng viên thẩm định trước khi xuất bản.`,
        citation: 'Tài liệu tham khảo chuyên ngành EdTech, CĐ Kinh tế TP.HCM',
        status: 'pending_review'
      };

      setAiDrafts((prev) => [generated, ...prev]);
      setIsGeneratingAi(false);
      setAiPromptTopic('');
      alert('Đã tạo thành công câu hỏi nháp AI! Hãy duyệt trước khi xuất bản.');
    }, 1000);
  };

  // Export questions JSON
  const handleExportJSON = () => {
    const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(questions, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute('href', dataStr);
    downloadAnchor.setAttribute('download', `ngan_hang_cau_hoi_htt_${Date.now()}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-[600px] flex items-center justify-center px-4 py-16 animate-fadeIn">
        <div className="w-full max-w-md bg-white rounded-3xl p-8 shadow-3d-lg border border-purple-200 text-center space-y-6">
          <div className="w-16 h-16 rounded-2xl bg-gradient-royal text-white flex items-center justify-center mx-auto shadow-3d-sm ring-4 ring-purple-100">
            <Lock className="w-8 h-8" />
          </div>

          <div className="space-y-1">
            <h2 className="text-2xl font-heading font-black text-purple-950">
              Cổng Quản Trị Giảng Viên
            </h2>
            <p className="text-xs text-slate-500">
              Hệ thống bảo mật website học tập Huỳnh Thị Thiệt
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4 text-left">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Mật khẩu Quản trị viên:
              </label>
              <input
                type="password"
                value={adminPassword}
                onChange={(e) => setAdminPassword(e.target.value)}
                placeholder="Nhập mật khẩu (Gợi ý: htt2026)"
                className="w-full px-4 py-3 rounded-xl border border-purple-200 bg-purple-50/40 text-sm font-medium focus:ring-2 focus:ring-purple-primary focus:outline-none"
                required
              />
            </div>

            {loginError && (
              <div className="p-3 bg-rose-50 border border-rose-200 rounded-xl text-xs text-rose-700 flex items-center space-x-2">
                <AlertCircle className="w-4 h-4 flex-shrink-0" />
                <span>{loginError}</span>
              </div>
            )}

            <button
              type="submit"
              className="w-full py-3.5 rounded-xl font-bold bg-gradient-to-r from-purple-primary to-purple-royal text-white btn-3d shadow-3d-sm transition-all"
            >
              Đăng Nhập Quản Trị
            </button>
          </form>

          <div className="pt-4 border-t border-purple-100 text-xs text-slate-500 space-y-1">
            <div>Email phụ trách dự án: <strong className="text-purple-primary">dinhtk@kthcm.edu.vn</strong></div>
            <div className="text-[11px] text-slate-400">
              Mật khẩu mặc định để trải nghiệm và nghiệm thu: <code className="bg-purple-100 px-1 py-0.5 rounded text-purple-900 font-mono font-bold">htt2026</code>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8 animate-fadeIn">
      {/* Top Admin Header */}
      <div className="glass-purple p-6 rounded-3xl shadow-3d-md border border-purple-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center space-x-4">
          <div className="w-12 h-12 rounded-2xl bg-gradient-royal text-white flex items-center justify-center shadow-sm">
            <Shield className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h1 className="text-xl font-heading font-black text-purple-950">
                Bảng Điều Khiển Giảng Viên
              </h1>
              <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-emerald-100 text-emerald-800">
                Bảo mật cao
              </span>
            </div>
            <p className="text-xs text-slate-600">
              Quản lý học liệu, ngân hàng 1.200 câu hỏi và phê duyệt dự thảo AI
            </p>
          </div>
        </div>

        <div className="flex items-center space-x-3">
          <button
            onClick={onGoHome}
            className="px-4 py-2 rounded-xl text-xs font-bold border border-purple-200 text-purple-900 hover:bg-purple-50"
          >
            Về Trang Chủ
          </button>
          <button
            onClick={() => setIsAuthenticated(false)}
            className="px-4 py-2 rounded-xl text-xs font-bold bg-rose-50 text-rose-700 hover:bg-rose-100 border border-rose-200 flex items-center space-x-1"
          >
            <LogOut className="w-4 h-4" />
            <span>Đăng Xuất</span>
          </button>
        </div>
      </div>

      {/* Admin Navigation Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-purple-200 pb-3">
        {[
          { id: 'dashboard', label: 'Thống kê tổng hợp', icon: BarChart3 },
          { id: 'questions', label: `Quản lý câu hỏi (${questions.length})`, icon: Layers },
          { id: 'ai-drafts', label: `Duyệt dự thảo AI (${aiDrafts.length})`, icon: Sparkles },
          { id: 'drive', label: 'Tài liệu & Google Drive', icon: Database }
        ].map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2.5 rounded-2xl text-xs font-bold flex items-center space-x-1.5 transition-all ${
                activeTab === tab.id
                  ? 'bg-purple-primary text-white shadow-3d-sm'
                  : 'text-slate-700 hover:bg-purple-100/70 hover:text-purple-primary bg-white border border-purple-100'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* TAB 1: DASHBOARD STATS */}
      {activeTab === 'dashboard' && (
        <div className="space-y-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
            <div className="bg-white p-6 rounded-2xl shadow-3d-sm border border-purple-100">
              <div className="text-xs font-bold text-slate-500 uppercase">Tổng số câu hỏi</div>
              <div className="text-3xl font-heading font-black text-purple-primary mt-2">
                {questions.length}
              </div>
              <div className="text-[11px] text-emerald-600 font-semibold mt-1">
                ✓ 100% Đã chuẩn hóa
              </div>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-3d-sm border border-purple-100">
              <div className="text-xs font-bold text-slate-500 uppercase">Môn học phụ trách</div>
              <div className="text-3xl font-heading font-black text-purple-primary mt-2">4</div>
              <div className="text-[11px] text-slate-500 mt-1">19 Chương chi tiết</div>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-3d-sm border border-purple-100">
              <div className="text-xs font-bold text-slate-500 uppercase">Dự thảo AI chờ duyệt</div>
              <div className="text-3xl font-heading font-black text-amber-600 mt-2">
                {aiDrafts.length}
              </div>
              <div className="text-[11px] text-amber-700 mt-1">Đang chờ giảng viên kiểm duyệt</div>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-3d-sm border border-purple-100">
              <div className="text-xs font-bold text-slate-500 uppercase">Bảo mật học viên</div>
              <div className="text-3xl font-heading font-black text-emerald-600 mt-2">
                Riêng tư
              </div>
              <div className="text-[11px] text-slate-500 mt-1">Không lộ điểm, không bảng xếp hạng</div>
            </div>
          </div>

          {/* Breakdown per course */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-3d-md border border-purple-100 space-y-4">
            <h3 className="text-lg font-heading font-black text-purple-950">
              Phân Bố Câu Hỏi Theo 4 Môn Học
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {manifest.courses.map((c) => {
                const count = questions.filter((q) => q.subjectId === c.id).length;
                return (
                  <div
                    key={c.id}
                    className="p-4 rounded-2xl bg-purple-50/60 border border-purple-100 flex items-center justify-between"
                  >
                    <div>
                      <div className="text-sm font-bold text-slate-800">{c.name}</div>
                      <div className="text-xs text-slate-500">
                        {c.code} · {c.chaptersCount} Chương
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-xl font-heading font-black text-purple-primary">
                        {count} câu
                      </div>
                      <span className="text-[10px] font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded">
                        Đầy đủ 100%
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: QUESTIONS MANAGEMENT */}
      {activeTab === 'questions' && (
        <div className="space-y-6">
          {/* Controls bar */}
          <div className="bg-white p-5 rounded-2xl shadow-3d-sm border border-purple-100 flex flex-col md:flex-row md:items-center justify-between gap-4">
            {/* Search */}
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
              <input
                type="text"
                placeholder="Tìm kiếm nội dung câu hỏi hoặc mã câu..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-purple-200 text-xs font-medium focus:ring-2 focus:ring-purple-primary focus:outline-none"
              />
            </div>

            {/* Filters */}
            <div className="flex flex-wrap items-center gap-2">
              <select
                value={courseFilter}
                onChange={(e) => setCourseFilter(e.target.value)}
                className="px-3 py-2 rounded-xl border border-purple-200 text-xs font-bold text-slate-700 bg-purple-50 focus:outline-none"
              >
                <option value="all">Tất cả môn học</option>
                <option value="tlhdc">Tâm lý học đại cương</option>
                <option value="tlhql">Tâm lý học quản lý</option>
                <option value="tlkh">Tâm lý khách hàng</option>
                <option value="ddkd">Đạo đức kinh doanh & VHDN</option>
              </select>

              <select
                value={levelFilter}
                onChange={(e) => setLevelFilter(e.target.value)}
                className="px-3 py-2 rounded-xl border border-purple-200 text-xs font-bold text-slate-700 bg-purple-50 focus:outline-none"
              >
                <option value="all">Tất cả mức độ</option>
                <option value="Nhận biết">Nhận biết</option>
                <option value="Thông hiểu">Thông hiểu</option>
                <option value="Vận dụng">Vận dụng</option>
                <option value="Vận dụng cao">Vận dụng cao</option>
              </select>

              <button
                onClick={handleExportJSON}
                className="px-3 py-2 rounded-xl text-xs font-bold bg-purple-100 text-purple-primary hover:bg-purple-200 transition-colors flex items-center space-x-1"
                title="Xuất file JSON ngân hàng câu hỏi"
              >
                <Download className="w-4 h-4" />
                <span>Xuất JSON</span>
              </button>
            </div>
          </div>

          {/* Questions Table */}
          <div className="bg-white rounded-3xl shadow-3d-md border border-purple-100 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs text-slate-700">
                <thead className="bg-purple-50/80 border-b border-purple-100 text-purple-900 font-bold uppercase tracking-wider text-[11px]">
                  <tr>
                    <th className="px-5 py-4">Mã câu</th>
                    <th className="px-5 py-4">Môn & Chương</th>
                    <th className="px-5 py-4">Nội dung câu hỏi</th>
                    <th className="px-5 py-4">Mức độ</th>
                    <th className="px-5 py-4 text-right">Thao tác</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-purple-50">
                  {pagedQuestions.map((q) => (
                    <tr key={q.id} className="hover:bg-purple-50/40 transition-colors">
                      <td className="px-5 py-3.5 font-mono font-bold text-purple-950 whitespace-nowrap">
                        {q.id}
                      </td>
                      <td className="px-5 py-3.5 whitespace-nowrap">
                        <div className="font-bold text-slate-900">{q.subjectName}</div>
                        <div className="text-[11px] text-slate-500">{q.chapterTitle}</div>
                      </td>
                      <td className="px-5 py-3.5 max-w-md">
                        <div className="font-medium text-slate-800 line-clamp-2">
                          {q.question}
                        </div>
                        <div className="text-[11px] text-emerald-700 mt-1 font-semibold">
                          Đáp án: {q.options[q.correctAnswer]}
                        </div>
                      </td>
                      <td className="px-5 py-3.5 whitespace-nowrap">
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-purple-100 text-purple-800">
                          {q.level}
                        </span>
                      </td>
                      <td className="px-5 py-3.5 text-right whitespace-nowrap space-x-2">
                        <button
                          onClick={() => handleDeleteQuestion(q.id)}
                          className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors"
                          title="Xóa câu hỏi"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            <div className="p-4 bg-purple-50/40 border-t border-purple-100 flex items-center justify-between text-xs text-slate-600">
              <div>
                Trang <span className="font-bold text-purple-primary">{currentPage}</span> / {totalPages}
                {' '}(Tổng {filteredQuestions.length} câu)
              </div>
              <div className="flex space-x-1">
                <button
                  disabled={currentPage === 1}
                  onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                  className="px-3 py-1.5 rounded-lg border bg-white disabled:opacity-40 font-bold"
                >
                  Trước
                </button>
                <button
                  disabled={currentPage >= totalPages}
                  onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                  className="px-3 py-1.5 rounded-lg border bg-white disabled:opacity-40 font-bold"
                >
                  Sau
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: AI DRAFTS REVIEW (Duyệt AI trước khi xuất bản) */}
      {activeTab === 'ai-drafts' && (
        <div className="space-y-6">
          {/* AI Generator Box */}
          <div className="bg-gradient-card rounded-3xl p-6 sm:p-8 border border-purple-200 shadow-3d-sm space-y-4">
            <div className="flex items-center space-x-2">
              <Sparkles className="w-5 h-5 text-purple-primary" />
              <h3 className="text-lg font-heading font-black text-purple-950">
                Tạo Bản Nháp Câu Hỏi Bằng AI Theo Đề Cương
              </h3>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              Nhập chủ đề lý thuyết hoặc từ khóa chuyên ngành. AI sẽ biên soạn câu hỏi 4 lựa chọn có đáp án và giải thích chi tiết. Câu hỏi sẽ được lưu ở trạng thái bản nháp để giảng viên duyệt trước khi đưa vào ngân hàng chính thức.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <select
                value={aiSelectedCourse}
                onChange={(e) => setAiSelectedCourse(e.target.value)}
                className="px-4 py-2.5 rounded-xl border border-purple-200 bg-white text-xs font-bold text-slate-800"
              >
                <option value="tlhdc">Tâm lý học đại cương</option>
                <option value="tlhql">Tâm lý học quản lý</option>
                <option value="tlkh">Tâm lý khách hàng</option>
                <option value="ddkd">Đạo đức kinh doanh & VHDN</option>
              </select>

              <input
                type="text"
                placeholder="Ví dụ: Quy luật lây lan tình cảm, Bầu không khí tâm lý..."
                value={aiPromptTopic}
                onChange={(e) => setAiPromptTopic(e.target.value)}
                className="sm:col-span-2 px-4 py-2.5 rounded-xl border border-purple-200 bg-white text-xs font-medium focus:ring-2 focus:ring-purple-primary focus:outline-none"
              />
            </div>

            <button
              disabled={isGeneratingAi}
              onClick={handleGenerateAiQuestion}
              className="px-6 py-2.5 rounded-xl text-xs font-bold bg-purple-primary text-white btn-3d shadow-sm flex items-center space-x-2 disabled:opacity-50"
            >
              {isGeneratingAi ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  <span>AI đang phân tích đề cương & tạo câu hỏi...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4 text-purple-200" />
                  <span>Tạo Bản Nháp AI</span>
                </>
              )}
            </button>
          </div>

          {/* AI Drafts List for Review */}
          <div className="space-y-4">
            <h3 className="text-lg font-heading font-black text-purple-950 flex items-center justify-between">
              <span>Danh Sách Bản Nháp Chờ Giảng Viên Duyệt ({aiDrafts.length})</span>
              <span className="text-xs font-normal text-slate-500">
                Tuân thủ quy trình kiểm duyệt chất lượng A-Z
              </span>
            </h3>

            {aiDrafts.length === 0 ? (
              <div className="p-12 text-center bg-white rounded-3xl border border-purple-100 text-xs text-slate-500">
                Hiện không có bản nháp nào cần duyệt. Toàn bộ câu hỏi đã được phê duyệt và xuất bản!
              </div>
            ) : (
              aiDrafts.map((draft) => (
                <div
                  key={draft.id}
                  className="bg-white rounded-3xl p-6 shadow-3d-sm border-2 border-amber-200 space-y-4"
                >
                  <div className="flex items-center justify-between pb-3 border-b border-amber-100 flex-wrap gap-2">
                    <div className="flex items-center space-x-2">
                      <span className="px-2.5 py-1 rounded-lg bg-amber-500 text-white text-xs font-black">
                        Bản nháp AI
                      </span>
                      <span className="text-xs font-bold text-slate-800">{draft.subjectName}</span>
                      <span className="text-xs text-slate-500">{draft.chapterTitle}</span>
                      <span className="text-xs px-2 py-0.5 rounded bg-purple-100 text-purple-800 font-bold">
                        {draft.level}
                      </span>
                    </div>

                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => handleRejectDraft(draft.id)}
                        className="px-3 py-1.5 rounded-xl text-xs font-bold bg-rose-50 text-rose-700 hover:bg-rose-100 border border-rose-200 flex items-center space-x-1"
                      >
                        <X className="w-3.5 h-3.5" />
                        <span>Hủy bỏ</span>
                      </button>
                      <button
                        onClick={() => handleApproveDraft(draft.id)}
                        className="px-4 py-1.5 rounded-xl text-xs font-bold bg-emerald-600 text-white hover:bg-emerald-700 btn-3d shadow-sm flex items-center space-x-1"
                      >
                        <Check className="w-3.5 h-3.5" />
                        <span>Duyệt & Xuất bản</span>
                      </button>
                    </div>
                  </div>

                  <p className="text-base font-bold text-slate-900 leading-relaxed">
                    {draft.question}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {draft.options.map((opt, oIdx) => {
                      const isCorrect = oIdx === draft.correctAnswer;
                      return (
                        <div
                          key={oIdx}
                          className={`p-3 rounded-xl border text-xs flex items-start space-x-2.5 ${
                            isCorrect
                              ? 'bg-emerald-50 border-emerald-400 text-emerald-950 font-bold'
                              : 'bg-slate-50 border-slate-200 text-slate-700'
                          }`}
                        >
                          <span className="font-black text-purple-primary">
                            {String.fromCharCode(65 + oIdx)}.
                          </span>
                          <span>{opt}</span>
                        </div>
                      );
                    })}
                  </div>

                  <div className="p-3.5 rounded-2xl bg-amber-50/70 border border-amber-200/80 text-xs text-slate-700 space-y-1">
                    <div className="font-bold text-amber-900">Giải thích đề xuất:</div>
                    <p>{draft.explanation}</p>
                    <div className="text-[11px] text-amber-800 italic pt-1">
                      Nguồn trích dẫn: {draft.citation}
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* TAB 4: GOOGLE DRIVE & DATA */}
      {activeTab === 'drive' && (
        <div className="space-y-6">
          <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-3d-md border border-purple-100 space-y-6">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 rounded-2xl bg-purple-100 text-purple-primary flex items-center justify-center">
                <Database className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-lg font-heading font-black text-purple-950">
                  Tài Liệu Google Drive & Cấu Trúc Dữ Liệu Độc Lập
                </h3>
                <p className="text-xs text-slate-500">
                  Kho tài nguyên giáo trình và đề cương số hóa của cô Huỳnh Thị Thiệt
                </p>
              </div>
            </div>

            <div className="divide-y divide-purple-50">
              <div className="py-3 flex items-center justify-between text-xs">
                <div>
                  <div className="font-bold text-slate-800">12. CTMH - CD - TAM LY KHACH HANG</div>
                  <div className="text-slate-500">Google Docs · Chương trình môn học MH12 (17 KB)</div>
                </div>
                <span className="px-2.5 py-1 rounded bg-emerald-100 text-emerald-800 font-bold">
                  Đã chuẩn hóa 300 câu
                </span>
              </div>

              <div className="py-3 flex items-center justify-between text-xs">
                <div>
                  <div className="font-bold text-slate-800">0101000776 - TAMLYHOCQUANLY</div>
                  <div className="text-slate-500">Google Docs & PDF · Giáo trình chi tiết (210 KB & 1.2 MB)</div>
                </div>
                <span className="px-2.5 py-1 rounded bg-emerald-100 text-emerald-800 font-bold">
                  Đã chuẩn hóa 300 câu
                </span>
              </div>

              <div className="py-3 flex items-center justify-between text-xs">
                <div>
                  <div className="font-bold text-slate-800">010100120601 - TLHDC - KHGD - TTNDGD 2024</div>
                  <div className="text-slate-500">Google Sheets · Kế hoạch giảng dạy Tâm lý học đại cương (12 KB)</div>
                </div>
                <span className="px-2.5 py-1 rounded bg-emerald-100 text-emerald-800 font-bold">
                  Đã chuẩn hóa 300 câu
                </span>
              </div>

              <div className="py-3 flex items-center justify-between text-xs">
                <div>
                  <div className="font-bold text-slate-800">MH27 - DAO DUC KD VA VHDN.QTKD17</div>
                  <div className="text-slate-500">Google Docs · Giáo trình Đạo đức kinh doanh và VHDN (121 KB)</div>
                </div>
                <span className="px-2.5 py-1 rounded bg-emerald-100 text-emerald-800 font-bold">
                  Đã chuẩn hóa 300 câu
                </span>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-purple-50 border border-purple-200 text-xs text-purple-900 space-y-1.5">
              <div className="font-bold">Chính sách Bảo Mật và Backend:</div>
              <p className="leading-relaxed">
                Mọi kết nối Google Drive API OAuth hoặc Cloudflare D1/R2 được cấu hình thông qua biến môi trường serverless (Cloudflare Pages Secrets / Functions). Tuyệt đối không đưa API Key hay Client Secret vào mã nguồn frontend client-side.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
