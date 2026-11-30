// Cloudflare Pages Function: /api/courses
export async function onRequestGet({ env }) {
  const courses = [
    {
      id: 'tlhdc',
      name: 'Tâm lý học đại cương',
      code: '010100120601',
      credits: 3,
      chaptersCount: 6,
      questionCount: 300,
      department: 'Khoa Quản trị - Kinh doanh'
    },
    {
      id: 'tlhql',
      name: 'Tâm lý học quản lý',
      code: '0101000776',
      credits: 3,
      chaptersCount: 4,
      questionCount: 300,
      department: 'Khoa Quản trị - Kinh doanh'
    },
    {
      id: 'tlkh',
      name: 'Tâm lý khách hàng',
      code: 'MH12',
      credits: 2,
      chaptersCount: 5,
      questionCount: 300,
      department: 'Khoa Quản trị - Kinh doanh'
    },
    {
      id: 'ddkd',
      name: 'Đạo đức kinh doanh và văn hóa doanh nghiệp',
      code: 'MH27',
      credits: 2,
      chaptersCount: 4,
      questionCount: 300,
      department: 'Khoa Quản trị - Kinh doanh'
    }
  ];

  return new Response(JSON.stringify({ success: true, courses }), {
    headers: {
      'Content-Type': 'application/json',
      'Access-Control-Allow-Origin': '*'
    }
  });
}
