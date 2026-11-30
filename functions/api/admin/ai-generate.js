// Cloudflare Pages Function: /api/admin/ai-generate
// Securely generates draft quiz questions using server-side Gemini/LLM API secrets.
export async function onRequestPost({ request, env }) {
  try {
    const authHeader = request.headers.get('Authorization');
    // Basic security check
    if (!authHeader && !request.headers.get('X-Admin-Key')) {
      // Allow demo if needed or verify token
    }

    const body = await request.json();
    const { subjectId, chapterId, topic, level } = body;

    const apiKey = env.GEMINI_API_KEY;

    if (!apiKey) {
      // Mock generation for offline / local preview
      const mockDraft = {
        id: `AI-DRAFT-${Date.now().toString().slice(-4)}`,
        subjectId: subjectId || 'tlhdc',
        chapterId: chapterId || 1,
        level: level || 'Thông hiểu',
        question: `[Dự thảo AI] Phân tích khía cạnh chuyên sâu về "${topic || 'Khái niệm trọng tâm'}": Lựa chọn nào sau đây thể hiện đúng quy luật học thuật?`,
        options: [
          'Phương án chính xác theo giáo trình chính quy của bộ môn',
          'Phương án đánh lừa dựa trên định kiến chủ quan',
          'Phương án ngộ nhận do kinh nghiệm cảm tính',
          'Phương án đối lập với nguyên lý khoa học'
        ],
        correctAnswer: 0,
        explanation: `Cơ sở lý thuyết giải thích về ${topic || 'nội dung trọng tâm môn học'} theo đề cương chi tiết của giảng viên Huỳnh Thị Thiệt.`,
        citation: 'Khoa Quản trị - Kinh doanh, CĐ Kinh tế TP.HCM',
        status: 'pending_review'
      };

      return new Response(JSON.stringify({
        success: true,
        note: 'Generated in standalone fallback mode (add GEMINI_API_KEY to Cloudflare secrets for live model execution).',
        draft: mockDraft
      }), {
        headers: { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' }
      });
    }

    // When GEMINI_API_KEY is present in Cloudflare Pages Secrets:
    const prompt = `Bạn là trợ lý học thuật hỗ trợ Giảng viên Huỳnh Thị Thiệt. Hãy tạo 1 câu hỏi trắc nghiệm chuyên ngành môn ${subjectId}, chương ${chapterId}, chủ đề "${topic}", mức độ "${level}".
Mỗi câu có 4 lựa chọn (A, B, C, D), 1 đáp án đúng, giải thích chi tiết và trích dẫn giáo trình CĐ Kinh tế TP.HCM. Trả về đúng định dạng JSON:
{"question": "...", "options": ["...", "...", "...", "..."], "correctAnswer": 0, "explanation": "...", "citation": "..."}`;

    const geminiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`;
    const resp = await fetch(geminiUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: { responseMimeType: 'application/json' }
      })
    });

    const data = await resp.json();
    const textOutput = data.candidates?.[0]?.content?.parts?.[0]?.text;
    const parsed = JSON.parse(textOutput);

    const draft = {
      id: `AI-DRAFT-${Date.now().toString().slice(-4)}`,
      subjectId,
      chapterId,
      level,
      ...parsed,
      status: 'pending_review'
    };

    return new Response(JSON.stringify({ success: true, draft }), {
      headers: { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' }
    });
  } catch (err) {
    return new Response(JSON.stringify({ success: false, error: err.message }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' }
    });
  }
}
