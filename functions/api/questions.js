// Cloudflare Pages Function: /api/questions
// Supports querying D1 if env.DB is bound, or returning static fallback
export async function onRequestGet({ request, env }) {
  const url = new URL(request.url);
  const courseId = url.searchParams.get('courseId');
  const chapterId = url.searchParams.get('chapterId');
  const level = url.searchParams.get('level');
  const limit = parseInt(url.searchParams.get('limit') || '50', 10);

  if (env && env.DB) {
    try {
      let query = 'SELECT * FROM questions WHERE status = "published"';
      const params = [];

      if (courseId) {
        query += ' AND subject_id = ?';
        params.push(courseId);
      }
      if (chapterId && chapterId !== 'all') {
        query += ' AND chapter_id = ?';
        params.push(parseInt(chapterId, 10));
      }
      if (level && level !== 'all') {
        query += ' AND level = ?';
        params.push(level);
      }

      query += ' ORDER BY RANDOM() LIMIT ?';
      params.push(limit);

      const stmt = env.DB.prepare(query).bind(...params);
      const { results } = await stmt.all();

      return new Response(JSON.stringify({ success: true, count: results.length, data: results }), {
        headers: { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' }
      });
    } catch (err) {
      return new Response(JSON.stringify({ success: false, error: err.message }), {
        status: 500,
        headers: { 'Content-Type': 'application/json' }
      });
    }
  }

  // Fallback response when DB binding is not active locally
  return new Response(JSON.stringify({
    success: true,
    message: 'Cloudflare D1 DB binding is ready. Queries run directly via client dataset or D1 when deployed.',
    filter: { courseId, chapterId, level, limit }
  }), {
    headers: { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' }
  });
}
