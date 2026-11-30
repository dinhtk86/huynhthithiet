// Cloudflare Pages Function: /api/admin/stats
export async function onRequestGet({ env }) {
  const stats = {
    totalQuestions: 1200,
    totalCourses: 4,
    totalChapters: 19,
    bloomDistribution: {
      'Nhận biết': 300,
      'Thông hiểu': 300,
      'Vận dụng': 300,
      'Vận dụng cao': 300
    },
    googleDriveStatus: 'Synchronized (5 master documents parsed)',
    privacyPolicy: 'Zero Public Leaderboard, 100% Private Student Data',
    lecturer: 'ThS. Huỳnh Thị Thiệt',
    projectManagerEmail: 'dinhtk@kthcm.edu.vn'
  };

  return new Response(JSON.stringify({ success: true, stats }), {
    headers: { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' }
  });
}
