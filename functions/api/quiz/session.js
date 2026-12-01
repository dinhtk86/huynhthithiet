// Cloudflare Pages Function: GET & PATCH /api/quiz/session
// Đồng bộ thời gian đếm ngược thực tế từ máy chủ và lưu đáp án đang làm (không bị đặt lại khi tải lại trang)

const CORS_HEADERS = {
  'Content-Type': 'application/json',
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, PATCH, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type'
};

export async function onRequestOptions() {
  return new Response(null, { status: 204, headers: CORS_HEADERS });
}

export async function onRequestGet({ request, env }) {
  try {
    const url = new URL(request.url);
    const sessionId = url.searchParams.get('id');

    if (!sessionId) {
      return new Response(
        JSON.stringify({ success: false, error: 'Thiếu mã phiên làm bài.' }),
        { status: 400, headers: CORS_HEADERS }
      );
    }

    const serverNow = Date.now();

    if (!env || !env.DB) {
      return new Response(
        JSON.stringify({
          success: true,
          serverManaged: false,
          serverNow
        }),
        { status: 200, headers: CORS_HEADERS }
      );
    }

    const row = await env.DB.prepare('SELECT * FROM quiz_sessions WHERE id = ?')
      .bind(sessionId)
      .first();

    if (!row) {
      return new Response(
        JSON.stringify({ success: false, error: 'Không tìm thấy phiên làm bài.' }),
        { status: 404, headers: CORS_HEADERS }
      );
    }

    const remainingMs = Math.max(0, row.expires_at - serverNow);
    const remainingSeconds = Math.ceil(remainingMs / 1000);
    let currentStatus = row.status;

    if (currentStatus === 'in_progress' && remainingMs <= 0) {
      currentStatus = 'expired';
      await env.DB.prepare('UPDATE quiz_sessions SET status = ? WHERE id = ?')
        .bind('expired', sessionId)
        .run();
    }

    let parsedAnswers = {};
    let parsedQuestionIds = [];
    try {
      parsedAnswers = JSON.parse(row.answers || '{}');
      parsedQuestionIds = JSON.parse(row.question_ids || '[]');
    } catch {
      parsedAnswers = {};
    }

    return new Response(
      JSON.stringify({
        success: true,
        serverManaged: true,
        sessionId: row.id,
        mode: row.mode,
        courseId: row.course_id,
        chapterId: row.chapter_id,
        questionIds: parsedQuestionIds,
        answers: parsedAnswers,
        startedAt: row.started_at,
        expiresAt: row.expires_at,
        durationSeconds: row.duration_seconds,
        serverNow,
        remainingSeconds,
        expired: remainingMs <= 0 || currentStatus === 'expired',
        status: currentStatus
      }),
      { status: 200, headers: CORS_HEADERS }
    );
  } catch (err) {
    return new Response(
      JSON.stringify({ success: false, error: err.message || 'Lỗi khi đồng bộ phiên làm bài.' }),
      { status: 500, headers: CORS_HEADERS }
    );
  }
}

export async function onRequestPatch({ request, env }) {
  try {
    const body = await request.json();
    const { sessionId, answers } = body || {};

    if (!sessionId || !answers || typeof answers !== 'object') {
      return new Response(
        JSON.stringify({ success: false, error: 'Dữ liệu lưu bài không hợp lệ.' }),
        { status: 400, headers: CORS_HEADERS }
      );
    }

    const serverNow = Date.now();

    if (!env || !env.DB) {
      return new Response(
        JSON.stringify({ success: true, serverManaged: false, serverNow }),
        { status: 200, headers: CORS_HEADERS }
      );
    }

    const row = await env.DB.prepare('SELECT id, expires_at, status FROM quiz_sessions WHERE id = ?')
      .bind(sessionId)
      .first();

    if (!row) {
      return new Response(
        JSON.stringify({ success: false, error: 'Không tìm thấy phiên làm bài.' }),
        { status: 404, headers: CORS_HEADERS }
      );
    }

    if (row.status === 'submitted') {
      return new Response(
        JSON.stringify({
          success: false,
          expired: true,
          status: 'submitted',
          serverNow,
          remainingSeconds: 0,
          error: 'Bài làm đã được nộp trước đó.'
        }),
        { status: 409, headers: CORS_HEADERS }
      );
    }

    const remainingMs = Math.max(0, row.expires_at - serverNow);
    const remainingSeconds = Math.ceil(remainingMs / 1000);

    if (remainingMs <= 0) {
      await env.DB.prepare('UPDATE quiz_sessions SET status = ? WHERE id = ?')
        .bind('expired', sessionId)
        .run();

      return new Response(
        JSON.stringify({
          success: false,
          expired: true,
          status: 'expired',
          serverNow,
          remainingSeconds: 0,
          error: 'Đã hết thời gian làm bài theo đồng hồ máy chủ.'
        }),
        { status: 409, headers: CORS_HEADERS }
      );
    }

    await env.DB.prepare('UPDATE quiz_sessions SET answers = ? WHERE id = ?')
      .bind(JSON.stringify(answers), sessionId)
      .run();

    return new Response(
      JSON.stringify({
        success: true,
        serverManaged: true,
        serverNow,
        remainingSeconds,
        expired: false,
        status: 'in_progress'
      }),
      { status: 200, headers: CORS_HEADERS }
    );
  } catch (err) {
    return new Response(
      JSON.stringify({ success: false, error: err.message || 'Lỗi khi lưu tiến độ bài làm.' }),
      { status: 500, headers: CORS_HEADERS }
    );
  }
}
