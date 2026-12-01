-- ==============================================================
-- DATABASE SCHEMA FOR HUỲNH THỊ THIỆT EDTECH (CLOUDFLARE D1)
-- ==============================================================

-- Bảng Môn học
CREATE TABLE IF NOT EXISTS courses (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    code TEXT NOT NULL,
    credits INTEGER DEFAULT 3,
    department TEXT NOT NULL,
    description TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Bảng Chương học
CREATE TABLE IF NOT EXISTS chapters (
    id INTEGER NOT NULL,
    course_id TEXT NOT NULL,
    name TEXT NOT NULL,
    total_questions INTEGER DEFAULT 0,
    PRIMARY KEY (course_id, id),
    FOREIGN KEY (course_id) REFERENCES courses(id) ON DELETE CASCADE
);

-- Bảng Ngân hàng Câu hỏi Chuẩn hóa (1.200 câu)
CREATE TABLE IF NOT EXISTS questions (
    id TEXT PRIMARY KEY,
    subject_id TEXT NOT NULL,
    chapter_id INTEGER NOT NULL,
    level TEXT NOT NULL, -- 'Nhận biết', 'Thông hiểu', 'Vận dụng', 'Vận dụng cao'
    question_text TEXT NOT NULL,
    option_a TEXT NOT NULL,
    option_b TEXT NOT NULL,
    option_c TEXT NOT NULL,
    option_d TEXT NOT NULL,
    correct_answer INTEGER NOT NULL, -- 0 for A, 1 for B, 2 for C, 3 for D
    explanation TEXT NOT NULL,
    citation TEXT NOT NULL,
    status TEXT DEFAULT 'published', -- 'published', 'draft', 'archived'
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (subject_id) REFERENCES courses(id)
);

-- Bảng Bản nháp AI (Dành cho Giảng viên duyệt trước khi xuất bản)
CREATE TABLE IF NOT EXISTS ai_drafts (
    id TEXT PRIMARY KEY,
    subject_id TEXT NOT NULL,
    chapter_id INTEGER NOT NULL,
    level TEXT NOT NULL,
    question_text TEXT NOT NULL,
    option_a TEXT NOT NULL,
    option_b TEXT NOT NULL,
    option_c TEXT NOT NULL,
    option_d TEXT NOT NULL,
    correct_answer INTEGER NOT NULL,
    explanation TEXT NOT NULL,
    citation TEXT,
    status TEXT DEFAULT 'pending_review', -- 'pending_review', 'approved', 'rejected'
    reviewer_notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Bảng Lượt làm bài ẩn danh (Chỉ thống kê tổng thể, KHÔNG lưu danh tính sinh viên)
CREATE TABLE IF NOT EXISTS anonymous_stats (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    subject_id TEXT NOT NULL,
    chapter_id TEXT NOT NULL, -- 'all' hoặc số chương
    total_questions INTEGER NOT NULL,
    correct_count INTEGER NOT NULL,
    score REAL NOT NULL,
    time_spent_seconds INTEGER NOT NULL,
    completed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Khởi tạo dữ liệu 4 môn học
INSERT OR IGNORE INTO courses (id, name, code, credits, department, description) VALUES
('tlhdc', 'Tâm lý học đại cương', '010100120601', 3, 'Khoa Quản trị - Kinh doanh', 'Cơ sở tự nhiên và xã hội của tâm lý người, nhận thức, tình cảm và nhân cách'),
('tlhql', 'Tâm lý học quản lý', '0101000776', 3, 'Khoa Quản trị - Kinh doanh', 'Hiện tượng tâm lý cá nhân, nhóm và phong cách lãnh đạo trong tổ chức'),
('tlkh', 'Tâm lý khách hàng', 'MH12', 2, 'Khoa Quản trị - Kinh doanh', 'Hành vi mua sắm, tháp nhu cầu, nhận thức và thái độ người tiêu dùng'),
('ddkd', 'Đạo đức kinh doanh và văn hóa doanh nghiệp', 'MH27', 2, 'Khoa Quản trị - Kinh doanh', 'Chuẩn mực đạo đức, trách nhiệm xã hội CSR và kiến tạo văn hóa doanh nghiệp');


-- Bảng Phiên Làm Bài Trắc Nghiệm do Máy Chủ Quản Lý Thời Gian
CREATE TABLE IF NOT EXISTS quiz_sessions (
    id TEXT PRIMARY KEY,
    mode TEXT NOT NULL, -- 'chapter' (20 câu / 45 phút) | 'mock' (40 câu / 60 phút)
    course_id TEXT NOT NULL,
    chapter_id TEXT NOT NULL, -- số chương hoặc 'all'
    question_ids TEXT NOT NULL, -- JSON mảng ID câu hỏi theo thứ tự đề
    answers TEXT DEFAULT '{}', -- JSON đáp án đã chọn
    started_at INTEGER NOT NULL, -- Unix ms từ máy chủ
    expires_at INTEGER NOT NULL, -- Unix ms hết hạn từ máy chủ
    duration_seconds INTEGER NOT NULL,
    status TEXT DEFAULT 'in_progress', -- 'in_progress', 'submitted', 'expired'
    score_100 REAL,
    correct_count INTEGER,
    wrong_count INTEGER,
    unanswered_count INTEGER,
    submitted_at INTEGER
);
