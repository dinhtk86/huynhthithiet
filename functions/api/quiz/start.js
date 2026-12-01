// Cloudflare Pages Function: POST /api/quiz/start
// Khởi tạo phiên làm bài được quản lý thời hạn trực tiếp trên máy chủ (D1)

const CORS_HEADERS = {
  'Content-Type': 'application/json',
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type'
};

export async function onRequestOptions() {
  return new Response(null, { status: 204, headers: CORS_HEADERS });
}

export async function onRequestPost({ request, env }) {
  try {
    const body = await request.json();
    const { mode, courseId, chapterId, questionIds } = body || {};

    if (!mode || !courseId || !Array.isArray(questionIds)) {
      return new Response(
        JSON.stringify({
          success: false,
          error: 'Thiếu thông tin khởi tạo phiên làm bài.'
        }),
        { status: 400, headers: CORS_HEADERS }
      );
    }

    const isChapterMode = mode === 'chapter';
    const isMockMode = mode === 'mock';

    if (!isChapterMode && !isMockMode) {
      return new Response(
        JSON.stringify({
          success: false,
          error: 'Hình thức làm bài không hợp lệ. Chỉ hỗ trợ ôn tập theo chương hoặc thi thử.'
        }),
        { status: 400, headers: CORS_HEADERS }
      );
    }

    const requiredCount = isChapterMode ? 20 : 40;
    const durationMinutes = isChapterMode ? 45 : 60;
    const durationSeconds = durationMinutes * 60;

    // Kiểm tra số lượng câu hỏi và không trùng lặp
    const uniqueIds = Array.from(new Set(questionIds));
    if (uniqueIds.length !== requiredCount) {
      return new Response(
        JSON.stringify({
          success: false,
          error: isChapterMode
            ? `Chương được chọn hiện chỉ có ${uniqueIds.length}/${requiredCount} câu hỏi được duyệt. Hệ thống không lấy câu ngoài chương.`
            : `Môn học hiện chưa đủ ${requiredCount} câu hỏi được duyệt để lập đề thi thử.`
        }),
        { status: 400, headers: CORS_HEADERS }
      );
    }

    const now = Date.now();
    const expiresAt = now + durationSeconds * 1000;
    const randomPart = crypto.randomUUID ? crypto.randomUUID() : `${now}-${Math.random().toString(36).slice(2, 10)}`;
    const sessionId = `QS-${randomPart}`;

    if (env && env.DB) {
      await env.DB.prepare(
        `INSERT INTO quiz_sessions (
          id, mode, course_id, chapter_id, question_ids, answers,
          started_at, expires_at, duration_seconds, status
        ) VALUES (?, ?, ?, ?, ?, '{}', ?, ?, ?, 'in_progress')`
      )
        .bind(
          sessionId,
          mode,
          String(courseId),
          String(chapterId ?? 'all'),
          JSON.stringify(uniqueIds),
          now,
          expiresAt,
          durationSeconds
        )
        .run();
    }

    return new Response(
      JSON.stringify({
        success: true,
        sessionId,
        mode,
        courseId,
        chapterId: String(chapterId ?? 'all'),
        questionCount: requiredCount,
        durationMinutes,
        durationSeconds,
        startedAt: now,
        expiresAt,
        serverNow: now,
        remainingSeconds: durationSeconds,
        status: 'in_progress',
        serverManaged: Boolean(env && env.DB)
      }),
      { status: 200, headers: CORS_HEADERS }
    );
  } catch (err) {
    return new Response(
      JSON.stringify({ success: false, error: err.message || 'Lỗi máy chủ khi khởi tạo phiên thi.' }),
      { status: 500, headers: CORS_HEADERS }
    );
  }
}
