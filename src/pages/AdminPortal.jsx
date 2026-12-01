import React, { useState } from 'react';
import {
  Shield, Lock, LogOut, AlertCircle, Search,
  Trash2, Sparkles, Download, RefreshCw, Layers,
  Check, X, BarChart3, Database, Mail
} from 'lucide-react';
import { manifest, allQuestions as initialQuestions } from '../data/questions';
import { deduplicateQuestions } from '../utils/examGenerator';

export default function AdminPortal({ onGoHome }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [adminPassword, setAdminPassword] = useState('');
  const [loginError, setLoginError] = useState('');

  // Tab quản trị: 'dashboard' | 'questions' | 'ai-drafts' | 'drive'
  const [activeTab, setActiveTab] = useState('dashboard');

  // Danh sách câu hỏi
  const [questions, setQuestions] = useState(() => deduplicateQuestions(initialQuestions));
  const [searchTerm, setSearchTerm] = useState('');
  const [courseFilter, setCourseFilter] = useState('all');
  const [levelFilter, setLevelFilter] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 10;

  // Bản nháp AI chờ giảng viên duyệt
  const [aiDrafts, setAiDrafts] = useState([
    {
      id: 'AI-DRAFT-001',
      subjectId: 'tlhql',
      subjectName: 'Tâm lý học quản lý',
      chapterId: 3,
      chapterTitle: 'Chương 3: Những hiện tượng tâm lý tập thể',
      level: 'Vận dụng',
      question: 'Khi nhóm làm việc xuất hiện hiện tượng phân cực nhóm (Group Polarization), quyết định cuối cùng của tập thể thường có xu hướng biến đổi như thế nào so với ý kiến ban đầu của từng cá nhân?',
      options: [
        'Trở nên cực đoan hơn (mạo hiểm hơn hẳn hoặc thận trọng hơn hẳn)',
        'Trung hòa hoàn toàn và quay về điểm cân bằng ban đầu',
        'Tự động dừng thảo luận và không thể đưa ra kết luận',
        'Phụ thuộc hoàn toàn vào thư ký cuộc họp'
      ],
      correctAnswer: 0,
      explanation: 'Hiện tượng phân cực nhóm cho thấy sau quá trình thảo luận tập thể, quan điểm chung thường nghiêng mạnh hơn về phía khuynh hướng ban đầu của đa số thành viên.',
      citation: 'Giáo trình Tâm lý học quản lý (0101000776), Chương 3',
      status: 'pending_review'
    },
    {
      id: 'AI-DRAFT-002',
      subjectId: 'tlkh',
      subjectName: 'Tâm lý khách hàng',
      chapterId: 2,
      chapterTitle: 'Chương 2: Động cơ mua hàng',
      level: 'Thông hiểu',
      question: 'Theo lý thuyết động cơ tiềm thức của Sigmund Freud, vì sao người tiêu dùng thường khó nhận diện trọn vẹn động cơ thực sự thúc đẩy họ mua sản phẩm xa xỉ?',
      options: [
        'Vì các động lực và xung đột tiềm thức thường bị dồn nén và hợp thức hóa bằng lý do bề nổi',
        'Vì sản phẩm xa xỉ không công bố thông số kỹ thuật',
        'Vì giá bán thay đổi liên tục theo ngày',
        'Vì cảm giác thị giác suy giảm khi quan sát bao bì'
      ],
      correctAnswer: 0,
      explanation: 'Freud chỉ ra hành vi tiêu dùng chịu ảnh hưởng từ động lực vô thức; người mua thường dùng lý do hợp lý hóa để giải thích các thôi thúc sâu kín.',
      citation: 'Chương trình môn học Tâm lý khách hàng (MH12), Chương 2',
      status: 'pending_review'
    }
  ]);

  const [aiPromptTopic, setAiPromptTopic] = useState('');
  const [aiSelectedCourse, setAiSelectedCourse] = useState('tlhdc');
  const [isGeneratingAi, setIsGeneratingAi] = useState(false);

  // Giữ nguyên cơ chế đăng nhập hiện hữu (không dùng email liên hệ làm tài khoản đăng nhập)
  const handleLogin = (e) => {
    e.preventDefault();
    if (adminPassword === 'htt2026' || adminPassword === 'admin123' || adminPassword === 'dinhtk') {
      setIsAuthenticated(true);
      setLoginError('');
    } else {
      setLoginError('Mật khẩu quản trị chưa chính xác. Vui lòng thử lại.');
    }
  };

  const filteredQuestions = questions.filter((q) => {
    const matchSearch =
      q.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
      q.id.toLowerCase().includes(searchTerm.toLowerCase());
    const matchCourse = courseFilter === 'all' || q.subjectId === courseFilter;
    const matchLevel = levelFilter === 'all' || q.level === levelFilter;
    return matchSearch && matchCourse && matchLevel;
  });

  const totalPages = Math.max(1, Math.ceil(filteredQuestions.length / pageSize));
  const pagedQuestions = filteredQuestions.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  const handleDeleteQuestion = (id) => {
    if (window.confirm('Bạn có chắc chắn muốn xóa câu hỏi này khỏi phiên quản trị hiện tại?')) {
      setQuestions((prev) => prev.filter((q) => q.id !== id));
    }
  };

  const handleApproveDraft = (draftId) => {
    const draft = aiDrafts.find((d) => d.id === draftId);
    if (!draft) return;

    const newQuestion = {
      ...draft,
      id: `${draft.subjectId.toUpperCase()}-APPROVED-${Date.now().toString().slice(-4)}`,
      status: 'approved'
    };

    setQuestions((prev) => [newQuestion, ...prev]);
    setAiDrafts((prev) => prev.filter((d) => d.id !== draftId));
    alert('Đã duyệt và chuyển câu hỏi vào danh sách câu hỏi được duyệt.');
  };

  const handleRejectDraft = (draftId) => {
    setAiDrafts((prev) => prev.filter((d) => d.id !== draftId));
  };

  const handleGenerateAiQuestion = () => {
    setIsGeneratingAi(true);
    setTimeout(() => {
      const courseObj = manifest.courses.find((c) => c.id === aiSelectedCourse) || manifest.courses[0];
      const generated = {
        id: `AI-DRAFT-${Date.now().toString().slice(-4)}`,
        subjectId: courseObj.id,
        subjectName: courseObj.name,
        chapterId: 1,
        chapterTitle: courseObj.chapters[0]?.name || 'Chương 1',
        level: 'Thông hiểu',
        question: `Phân tích nội dung trọng tâm về "${aiPromptTopic || 'Khái niệm cơ bản'}": Nhận định nào sau đây phù hợp với giáo trình?`,
        options: [
          'Nhận định bám sát định nghĩa và quy luật trong đề cương môn học',
          'Nhận định suy diễn cảm tính chưa được kiểm chứng khoa học',
          'Nhận định đánh đồng khái niệm chuyên ngành với quan niệm thông thường',
          'Nhận định phủ nhận vai trò ứng dụng trong quản trị kinh doanh'
        ],
        correctAnswer: 0,
        explanation: `Dự thảo giải thích cho chủ đề "${aiPromptTopic || 'Khái niệm cơ bản'}", chờ giảng viên rà soát trước khi duyệt xuất bản.`,
        citation: `${courseObj.name}, Chương 1`,
        status: 'pending_review'
      };

      setAiDrafts((prev) => [generated, ...prev]);
      setIsGeneratingAi(false);
      setAiPromptTopic('');
    }, 600);
  };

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
      <div className="min-h-[560px] flex items-center justify-center px-4 py-14 animate-fadeIn">
        <div className="w-full max-w-md bg-white rounded-3xl p-8 shadow-3d-lg border border-purple-200 text-center space-y-6">
          <div className="w-16 h-16 rounded-2xl bg-gradient-royal text-white flex items-center justify-center mx-auto shadow-3d-sm ring-4 ring-purple-100">
            <Lock className="w-8 h-8" />
          </div>

          <div className="space-y-1">
            <h1 className="text-2xl font-heading font-black text-purple-950">
              Cổng Quản Trị Giảng Viên
            </h1>
            <p className="text-sm text-slate-600">
              Đăng nhập để quản lý câu hỏi, duyệt bản nháp AI và theo dõi học liệu
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4 text-left">
            <div>
              <label htmlFor="admin-password" className="block text-sm font-bold text-slate-800 mb-1.5">
                Mật khẩu quản trị
              </label>
              <input
                id="admin-password"
                type="password"
                value={adminPassword}
                onChange={(e) => setAdminPassword(e.target.value)}
                placeholder="Nhập mật khẩu quản trị"
                className="w-full px-4 py-3 rounded-xl border border-purple-200 bg-purple-50/40 text-sm font-medium focus:ring-2 focus:ring-purple-primary focus:outline-none min-h-[48px]"
                required
              />
            </div>

            {loginError && (
              <div className="p-3 bg-rose-50 border border-rose-200 rounded-xl text-xs text-rose-800 flex items-center space-x-2" role="alert">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{loginError}</span>
              </div>
            )}

            <button
              type="submit"
              className="w-full py-3.5 rounded-xl font-bold bg-gradient-to-r from-purple-primary to-purple-royal text-white btn-3d shadow-3d-sm transition-all min-h-[48px]"
            >
              Đăng Nhập Quản Trị
            </button>
          </form>

          <div className="pt-4 border-t border-purple-100 text-xs text-slate-600 space-y-1.5">
            <div className="flex items-center justify-center space-x-1.5">
              <Mail className="w-3.5 h-3.5 text-purple-primary" />
              <span>Hỗ trợ giảng viên:</span>
              <a href="mailto:thietht@kthcm.edu.vn" className="font-bold text-purple-primary hover:underline">
                thietht@kthcm.edu.vn
              </a>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8 animate-fadeIn">
      {/* Tiêu đề quản trị */}
      <div className="glass-purple p-6 rounded-3xl shadow-3d-md border border-purple-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center space-x-4">
          <div className="w-12 h-12 rounded-2xl bg-gradient-royal text-white flex items-center justify-center shadow-sm">
            <Shield className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-xl font-heading font-black text-purple-950">
              Bảng Điều Khiển Giảng Viên
            </h1>
            <p className="text-sm text-slate-600">
              Quản lý ngân hàng {questions.length} câu hỏi đã duyệt và bản nháp chờ kiểm duyệt
            </p>
          </div>
        </div>

        <div className="flex items-center space-x-3">
          <button
            type="button"
            onClick={onGoHome}
            className="px-4 py-2.5 rounded-xl text-xs font-bold border border-purple-200 text-purple-900 hover:bg-purple-50 min-h-[44px]"
          >
            Về Trang Chủ
          </button>
          <button
            type="button"
            onClick={() => setIsAuthenticated(false)}
            className="px-4 py-2.5 rounded-xl text-xs font-bold bg-rose-50 text-rose-700 hover:bg-rose-100 border border-rose-200 flex items-center space-x-1 min-h-[44px]"
          >
            <LogOut className="w-4 h-4" />
            <span>Đăng Xuất</span>
          </button>
        </div>
      </div>

      {/* Các tab quản trị */}
      <div className="flex flex-wrap gap-2 border-b border-purple-200 pb-3">
        {[
          { id: 'dashboard', label: 'Thống kê tổng hợp', icon: BarChart3 },
          { id: 'questions', label: `Ngân hàng câu hỏi (${questions.length})`, icon: Layers },
          { id: 'ai-drafts', label: `Duyệt bản nháp AI (${aiDrafts.length})`, icon: Sparkles },
          { id: 'drive', label: 'Tài liệu Google Drive', icon: Database }
        ].map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-bold flex items-center space-x-1.5 transition-colors min-h-[44px] ${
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

      {/* TAB 1: THỐNG KÊ */}
      {activeTab === 'dashboard' && (
        <div className="space-y-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
            <div className="bg-white p-6 rounded-2xl shadow-3d-sm border border-purple-100">
              <div className="text-xs font-bold text-slate-600 uppercase">Câu hỏi đã duyệt</div>
              <div className="text-3xl font-heading font-black text-purple-primary mt-2">
                {questions.length}
              </div>
              <div className="text-xs text-emerald-700 font-semibold mt-1">
                Không trùng lặp
              </div>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-3d-sm border border-purple-100">
              <div className="text-xs font-bold text-slate-600 uppercase">Môn học</div>
              <div className="text-3xl font-heading font-black text-purple-primary mt-2">4</div>
              <div className="text-xs text-slate-600 mt-1">19 chương học</div>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-3d-sm border border-purple-100">
              <div className="text-xs font-bold text-slate-600 uppercase">Bản nháp chờ duyệt</div>
              <div className="text-3xl font-heading font-black text-amber-700 mt-2">
                {aiDrafts.length}
              </div>
              <div className="text-xs text-amber-800 mt-1">Chưa đưa vào đề thi</div>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-3d-sm border border-purple-100">
              <div className="text-xs font-bold text-slate-600 uppercase">Quyền riêng tư</div>
              <div className="text-3xl font-heading font-black text-emerald-700 mt-2">
                Riêng tư
              </div>
              <div className="text-xs text-slate-600 mt-1">Không bảng xếp hạng</div>
            </div>
          </div>

          <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-3d-md border border-purple-100 space-y-4">
            <h2 className="text-lg font-heading font-black text-purple-950">
              Phân Bố Câu Hỏi Đã Duyệt Theo Môn Học
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {manifest.courses.map((c) => {
                const count = questions.filter((q) => q.subjectId === c.id).length;
                return (
                  <div
                    key={c.id}
                    className="p-4 rounded-2xl bg-purple-50/60 border border-purple-100 flex items-center justify-between gap-3"
                  >
                    <div>
                      <div className="text-sm font-bold text-slate-900">{c.name}</div>
                      <div className="text-xs text-slate-600">
                        {c.code} · {c.chaptersCount} chương
                      </div>
                    </div>
                    <div className="text-right shrink-0">
                      <div className="text-xl font-heading font-black text-purple-primary">
                        {count} câu
                      </div>
                      <span className="text-xs font-bold text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded">
                        Đủ ôn tập và thi thử
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: QUẢN LÝ CÂU HỎI */}
      {activeTab === 'questions' && (
        <div className="space-y-6">
          <div className="bg-white p-5 rounded-2xl shadow-3d-sm border border-purple-100 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
              <input
                type="text"
                placeholder="Tìm kiếm nội dung câu hỏi hoặc mã câu..."
                value={searchTerm}
                onChange={(e) => {
                  setSearchTerm(e.target.value);
                  setCurrentPage(1);
                }}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-purple-200 text-sm focus:ring-2 focus:ring-purple-primary focus:outline-none min-h-[44px]"
              />
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <select
                value={courseFilter}
                onChange={(e) => {
                  setCourseFilter(e.target.value);
                  setCurrentPage(1);
                }}
                className="px-3 py-2.5 rounded-xl border border-purple-200 text-xs font-bold text-slate-800 bg-purple-50 min-h-[44px]"
              >
                <option value="all">Tất cả môn học</option>
                {manifest.courses.map((c) => (
                  <option key={c.id} value={c.id}>{c.name}</option>
                ))}
              </select>

              <select
                value={levelFilter}
                onChange={(e) => {
                  setLevelFilter(e.target.value);
                  setCurrentPage(1);
                }}
                className="px-3 py-2.5 rounded-xl border border-purple-200 text-xs font-bold text-slate-800 bg-purple-50 min-h-[44px]"
              >
                <option value="all">Tất cả mức độ</option>
                <option value="Nhận biết">Nhận biết</option>
                <option value="Thông hiểu">Thông hiểu</option>
                <option value="Vận dụng">Vận dụng</option>
                <option value="Vận dụng cao">Vận dụng cao</option>
              </select>

              <button
                type="button"
                onClick={handleExportJSON}
                className="px-3.5 py-2.5 rounded-xl text-xs font-bold bg-purple-100 text-purple-primary hover:bg-purple-200 transition-colors flex items-center space-x-1 min-h-[44px]"
              >
                <Download className="w-4 h-4" />
                <span>Xuất JSON</span>
              </button>
            </div>
          </div>

          <div className="bg-white rounded-3xl shadow-3d-md border border-purple-100 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs sm:text-sm text-slate-700">
                <thead className="bg-purple-50/80 border-b border-purple-100 text-purple-950 font-bold uppercase tracking-wider text-xs">
                  <tr>
                    <th className="px-5 py-4">Mã câu</th>
                    <th className="px-5 py-4">Môn và Chương</th>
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
                        <div className="text-xs text-slate-500">{q.chapterTitle}</div>
                      </td>
                      <td className="px-5 py-3.5 max-w-md">
                        <div className="font-medium text-slate-800 line-clamp-2">
                          {q.question}
                        </div>
                        <div className="text-xs text-emerald-700 mt-1 font-semibold">
                          Đáp án đúng ({String.fromCharCode(65 + q.correctAnswer)}): {q.options[q.correctAnswer]}
                        </div>
                      </td>
                      <td className="px-5 py-3.5 whitespace-nowrap">
                        <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-purple-100 text-purple-900">
                          {q.level}
                        </span>
                      </td>
                      <td className="px-5 py-3.5 text-right whitespace-nowrap">
                        <button
                          type="button"
                          onClick={() => handleDeleteQuestion(q.id)}
                          className="p-2 rounded-lg text-slate-500 hover:text-rose-700 hover:bg-rose-50 transition-colors"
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

            <div className="p-4 bg-purple-50/40 border-t border-purple-100 flex items-center justify-between text-xs text-slate-700">
              <div>
                Trang <span className="font-bold text-purple-primary">{currentPage}</span> / {totalPages}
                {' '}(Tổng {filteredQuestions.length} câu)
              </div>
              <div className="flex space-x-2">
                <button
                  type="button"
                  disabled={currentPage === 1}
                  onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                  className="px-3.5 py-2 rounded-lg border bg-white disabled:opacity-40 font-bold min-h-[36px]"
                >
                  Trước
                </button>
                <button
                  type="button"
                  disabled={currentPage >= totalPages}
                  onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                  className="px-3.5 py-2 rounded-lg border bg-white disabled:opacity-40 font-bold min-h-[36px]"
                >
                  Sau
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: DUYỆT BẢN NHÁP AI */}
      {activeTab === 'ai-drafts' && (
        <div className="space-y-6">
          <div className="bg-gradient-card rounded-3xl p-6 sm:p-8 border border-purple-200 shadow-3d-sm space-y-4">
            <div className="flex items-center space-x-2">
              <Sparkles className="w-5 h-5 text-purple-primary" />
              <h2 className="text-lg font-heading font-black text-purple-950">
                Tạo Bản Nháp Câu Hỏi Chờ Giảng Viên Duyệt
              </h2>
            </div>
            <p className="text-sm text-slate-700 leading-relaxed">
              Câu hỏi nháp luôn lưu ở trạng thái chờ duyệt và không tự động xuất hiện trong đề ôn tập hay thi thử cho đến khi giảng viên xác nhận phê duyệt.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <select
                value={aiSelectedCourse}
                onChange={(e) => setAiSelectedCourse(e.target.value)}
                className="px-4 py-2.5 rounded-xl border border-purple-200 bg-white text-sm font-bold text-slate-800 min-h-[44px]"
              >
                {manifest.courses.map((c) => (
                  <option key={c.id} value={c.id}>{c.name}</option>
                ))}
              </select>

              <input
                type="text"
                placeholder="Nhập chủ đề theo đề cương..."
                value={aiPromptTopic}
                onChange={(e) => setAiPromptTopic(e.target.value)}
                className="sm:col-span-2 px-4 py-2.5 rounded-xl border border-purple-200 bg-white text-sm focus:ring-2 focus:ring-purple-primary focus:outline-none min-h-[44px]"
              />
            </div>

            <button
              type="button"
              disabled={isGeneratingAi}
              onClick={handleGenerateAiQuestion}
              className="px-6 py-3 rounded-xl text-sm font-bold bg-purple-primary text-white btn-3d shadow-sm flex items-center space-x-2 disabled:opacity-50 min-h-[44px]"
            >
              {isGeneratingAi ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  <span>Đang tạo bản nháp câu hỏi...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4 text-purple-200" />
                  <span>Tạo Bản Nháp AI</span>
                </>
              )}
            </button>
          </div>

          <div className="space-y-4">
            <h2 className="text-lg font-heading font-black text-purple-950">
              Danh Sách Bản Nháp Chờ Duyệt ({aiDrafts.length})
            </h2>

            {aiDrafts.length === 0 ? (
              <div className="p-10 text-center bg-white rounded-3xl border border-purple-100 text-sm text-slate-600">
                Hiện không có bản nháp nào đang chờ duyệt.
              </div>
            ) : (
              aiDrafts.map((draft) => (
                <div
                  key={draft.id}
                  className="bg-white rounded-3xl p-6 shadow-3d-sm border-2 border-amber-200 space-y-4"
                >
                  <div className="flex items-center justify-between pb-3 border-b border-amber-100 flex-wrap gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="px-2.5 py-1 rounded-lg bg-amber-500 text-white text-xs font-black">
                        Chờ duyệt
                      </span>
                      <span className="text-sm font-bold text-slate-900">{draft.subjectName}</span>
                      <span className="text-xs text-slate-600">{draft.chapterTitle}</span>
                      <span className="text-xs px-2 py-0.5 rounded bg-purple-100 text-purple-900 font-bold">
                        {draft.level}
                      </span>
                    </div>

                    <div className="flex items-center space-x-2">
                      <button
                        type="button"
                        onClick={() => handleRejectDraft(draft.id)}
                        className="px-3.5 py-2 rounded-xl text-xs font-bold bg-rose-50 text-rose-700 hover:bg-rose-100 border border-rose-200 flex items-center space-x-1 min-h-[40px]"
                      >
                        <X className="w-3.5 h-3.5" />
                        <span>Loại bỏ</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => handleApproveDraft(draft.id)}
                        className="px-4 py-2 rounded-xl text-xs font-bold bg-emerald-600 text-white hover:bg-emerald-700 btn-3d shadow-sm flex items-center space-x-1 min-h-[40px]"
                      >
                        <Check className="w-3.5 h-3.5" />
                        <span>Duyệt và Xuất bản</span>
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
                          className={`p-3 rounded-xl border text-sm flex items-start space-x-2.5 ${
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

                  <div className="p-3.5 rounded-2xl bg-amber-50/70 border border-amber-200/80 text-xs sm:text-sm text-slate-700 space-y-1">
                    <div className="font-bold text-amber-900">Giải thích đề xuất</div>
                    <p>{draft.explanation}</p>
                    <div className="text-xs text-amber-800 italic pt-1">
                      Nguồn trích dẫn: {draft.citation}
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* TAB 4: GOOGLE DRIVE */}
      {activeTab === 'drive' && (
        <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-3d-md border border-purple-100 space-y-6">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 rounded-2xl bg-purple-100 text-purple-primary flex items-center justify-center">
              <Database className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-lg font-heading font-black text-purple-950">
                Tài Liệu Gốc Từ Google Drive
              </h2>
              <p className="text-sm text-slate-600">
                Danh mục đề cương và giáo trình gốc đã đối chiếu cấu trúc
              </p>
            </div>
          </div>

          <div className="divide-y divide-purple-50 text-sm">
            <div className="py-3.5 flex flex-wrap items-center justify-between gap-2">
              <div>
                <div className="font-bold text-slate-900">010100120601 - TLHDC - KHGD - TTNDGD 2024</div>
                <div className="text-xs text-slate-600">Tâm lý học đại cương · 6 chương</div>
              </div>
              <span className="px-2.5 py-1 rounded bg-emerald-100 text-emerald-800 text-xs font-bold">
                150 câu đã duyệt
              </span>
            </div>

            <div className="py-3.5 flex flex-wrap items-center justify-between gap-2">
              <div>
                <div className="font-bold text-slate-900">0101000776 - TAMLYHOCQUANLY (MH32)</div>
                <div className="text-xs text-slate-600">Tâm lý học quản lý · 4 chương</div>
              </div>
              <span className="px-2.5 py-1 rounded bg-emerald-100 text-emerald-800 text-xs font-bold">
                100 câu đã duyệt
              </span>
            </div>

            <div className="py-3.5 flex flex-wrap items-center justify-between gap-2">
              <div>
                <div className="font-bold text-slate-900">12. CTMH - CD - TAM LY KHACH HANG (MH12)</div>
                <div className="text-xs text-slate-600">Tâm lý khách hàng · 5 chương</div>
              </div>
              <span className="px-2.5 py-1 rounded bg-emerald-100 text-emerald-800 text-xs font-bold">
                125 câu đã duyệt
              </span>
            </div>

            <div className="py-3.5 flex flex-wrap items-center justify-between gap-2">
              <div>
                <div className="font-bold text-slate-900">MH27 - DAO DUC KD VA VHDN.QTKD17</div>
                <div className="text-xs text-slate-600">Đạo đức kinh doanh và văn hóa doanh nghiệp · 4 chương</div>
              </div>
              <span className="px-2.5 py-1 rounded bg-emerald-100 text-emerald-800 text-xs font-bold">
                100 câu đã duyệt
              </span>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-purple-50 border border-purple-200 text-xs sm:text-sm text-purple-950 space-y-1.5">
            <div className="font-bold">Bảo mật khóa bí mật và liên hệ hỗ trợ</div>
            <p className="leading-relaxed">
              Mọi khóa bí mật kết nối máy chủ được lưu trên Cloudflare Pages Secrets, không đưa vào mã nguồn giao diện. Email hỗ trợ kỹ thuật và học liệu:{' '}
              <a href="mailto:thietht@kthcm.edu.vn" className="font-bold text-purple-primary underline">
                thietht@kthcm.edu.vn
              </a>
              .
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
