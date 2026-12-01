// Cloudflare Pages Function: POST /api/quiz/submit
// Chốt nộp bài, xác nhận thời gian làm bài theo đồng hồ máy chủ và lưu thống kê ẩn danh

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
    const {
      sessionId,
      courseId,
      chapterId,
      mode,
      answers,
      score100,
      correctCount,
      wrongCount,
      unansweredCount,
      totalQuestions,
      autoSubmitted
    } = body || {};

    const serverNow = Date.now();
    let timeSpentSeconds = 0;

    if (env && env.DB && sessionId) {
      const row = await env.DB.prepare('SELECT * FROM quiz_sessions WHERE id = ?')
        .bind(sessionId)
        .first();

      if (row) {
        const elapsedSec = Math.max(0, Math.floor((serverNow - row.started_at) / 1000));
        timeSpentSeconds = Math.min(row.duration_seconds, elapsedSec);

        // Chốt trạng thái nộp bài một lần duy nhất
        if (row.status !== 'submitted') {
          await env.DB.prepare(
            `UPDATE quiz_sessions
             SET answers = ?, status = 'submitted', score_100 = ?,
                 correct_count = ?, wrong_count = ?, unanswered_count = ?,
                 submitted_at = ?
             WHERE id = ?`
          )
            .bind(
              JSON.stringify(answers || {}),
              Number(score100 ?? 0),
              Number(correctCount ?? 0),
              Number(wrongCount ?? 0),
              Number(unansweredCount ?? 0),
              serverNow,
              sessionId
            )
            .run();

          // Ghi nhận thống kê tổng hợp ẩn danh (không lưu danh tính sinh viên)
          await env.DB.prepare(
            `INSERT INTO anonymous_stats (
              subject_id, chapter_id, total_questions, correct_count, score, time_spent_seconds
            ) VALUES (?, ?, ?, ?, ?, ?)`
          )
            .bind(
              String(row.course_id || courseId || 'unknown'),
              String(row.chapter_id || chapterId || 'all'),
              Number(totalQuestions ?? (row.mode === 'chapter' ? 20 : 40)),
              Number(correctCount ?? 0),
              Number(score100 ?? 0),
              timeSpentSeconds
            )
            .run();
        } else {
          timeSpentSeconds = Math.min(
            row.duration_seconds,
            Math.max(0, Math.floor(((row.submitted_at || serverNow) - row.started_at) / 1000))
          );
        }
      }
    }

    return new Response(
      JSON.stringify({
        success: true,
        sessionId: sessionId || null,
        mode: mode || 'chapter',
        submittedAt: new Date(serverNow).toISOString(),
        serverNow,
        timeSpentSeconds,
        autoSubmitted: Boolean(autoSubmitted)
      }),
      { status: 200, headers: CORS_HEADERS }
    );
  } catch (err) {
    return new Response(
      JSON.stringify({ success: false, error: err.message || 'Lỗi máy chủ khi nộp bài.' }),
      { status: 500, headers: CORS_HEADERS }
    );
  }
}
