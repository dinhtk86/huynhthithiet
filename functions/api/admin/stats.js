// Cloudflare Pages Function: /api/admin/stats
export async function onRequestGet({ env }) {
  let completedSessions = 0;
  if (env && env.DB) {
    try {
      const row = await env.DB.prepare('SELECT COUNT(*) as total FROM anonymous_stats').first();
      completedSessions = row?.total || 0;
    } catch {
      completedSessions = 0;
    }
  }

  const stats = {
    totalQuestions: 475,
    totalCourses: 4,
    totalChapters: 19,
    completedSessions,
    bloomDistribution: {
      'Nhận biết': 133,
      'Thông hiểu': 114,
      'Vận dụng': 114,
      'Vận dụng cao': 114
    },
    googleDriveStatus: 'Đã đồng bộ 5 tài liệu gốc từ Google Drive',
    privacyPolicy: 'Không bảng xếp hạng công khai, bảo mật dữ liệu học tập cá nhân',
    lecturer: 'ThS. Huỳnh Thị Thiệt',
    contactEmail: 'thietht@kthcm.edu.vn'
  };

  return new Response(JSON.stringify({ success: true, stats }), {
    headers: { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' }
  });
}
