const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

console.log('Running generators for 4 subjects...');
execSync('node scripts/generate_tlhdc.js', { stdio: 'inherit' });
execSync('node scripts/generate_tlhql.js', { stdio: 'inherit' });
execSync('node scripts/generate_tlkh.js', { stdio: 'inherit' });
execSync('node scripts/generate_ddkd.js', { stdio: 'inherit' });

const qDir = path.join(__dirname, '../src/data/questions');
const tlhdc = JSON.parse(fs.readFileSync(path.join(qDir, 'tlhdc.json'), 'utf8'));
const tlhql = JSON.parse(fs.readFileSync(path.join(qDir, 'tlhql.json'), 'utf8'));
const tlkh = JSON.parse(fs.readFileSync(path.join(qDir, 'tlkh.json'), 'utf8'));
const ddkd = JSON.parse(fs.readFileSync(path.join(qDir, 'ddkd.json'), 'utf8'));

console.log('\n--- VERIFICATION OF QUESTION COUNTS ---');
console.log('1. Tâm lý học đại cương:', tlhdc.length, 'câu');
console.log('2. Tâm lý học quản lý:', tlhql.length, 'câu');
console.log('3. Tâm lý khách hàng:', tlkh.length, 'câu');
console.log('4. Đạo đức kinh doanh và VHDN:', ddkd.length, 'câu');
console.log('TOTAL:', tlhdc.length + tlhql.length + tlkh.length + ddkd.length, 'câu hỏi trắc nghiệm');

// Create Manifest
const manifest = {
  totalQuestions: tlhdc.length + tlhql.length + tlkh.length + ddkd.length,
  courses: [
    {
      id: 'tlhdc',
      name: 'Tâm lý học đại cương',
      code: 'MH-TLHDC',
      credits: 3,
      chaptersCount: 6,
      questionCount: tlhdc.length,
      chapters: [
        { id: 1, name: 'Chương 1: Những vấn đề chung về tâm lý học', questions: 50 },
        { id: 2, name: 'Chương 2: Cơ sở tự nhiên và cơ sở xã hội của tâm lý', questions: 50 },
        { id: 3, name: 'Chương 3: Sự hình thành và phát triển tâm lý, ý thức', questions: 50 },
        { id: 4, name: 'Chương 4: Hoạt động nhận thức', questions: 50 },
        { id: 5, name: 'Chương 5: Tình cảm và ý chí', questions: 50 },
        { id: 6, name: 'Chương 6: Nhân cách và sự hình thành nhân cách', questions: 50 }
      ]
    },
    {
      id: 'tlhql',
      name: 'Tâm lý học quản lý',
      code: 'MH-TLHQL',
      credits: 3,
      chaptersCount: 4,
      questionCount: tlhql.length,
      chapters: [
        { id: 1, name: 'Chương 1: Tổng quan về tâm lý học quản lý', questions: 75 },
        { id: 2, name: 'Chương 2: Những hiện tượng tâm lý cá nhân', questions: 75 },
        { id: 3, name: 'Chương 3: Những hiện tượng tâm lý tập thể', questions: 75 },
        { id: 4, name: 'Chương 4: Tâm lý của nhà lãnh đạo', questions: 75 }
      ]
    },
    {
      id: 'tlkh',
      name: 'Tâm lý khách hàng',
      code: 'MH-TLKH',
      credits: 2,
      chaptersCount: 5,
      questionCount: tlkh.length,
      chapters: [
        { id: 1, name: 'Chương 1: Tổng quan tâm lý học khách hàng', questions: 60 },
        { id: 2, name: 'Chương 2: Động cơ mua hàng', questions: 60 },
        { id: 3, name: 'Chương 3: Cá tính, cảm xúc và lối sống của khách hàng', questions: 60 },
        { id: 4, name: 'Chương 4: Nhận thức của khách hàng', questions: 60 },
        { id: 5, name: 'Chương 5: Thái độ và sự thay đổi thái độ', questions: 60 }
      ]
    },
    {
      id: 'ddkd',
      name: 'Đạo đức kinh doanh và văn hóa doanh nghiệp',
      code: 'MH-DDKD',
      credits: 2,
      chaptersCount: 4,
      questionCount: ddkd.length,
      chapters: [
        { id: 1, name: 'Chương 1: Tổng quan về đạo đức trong kinh doanh', questions: 75 },
        { id: 2, name: 'Chương 2: Xây dựng đạo đức trong kinh doanh', questions: 75 },
        { id: 3, name: 'Chương 3: Tổng quan về văn hóa doanh nghiệp', questions: 75 },
        { id: 4, name: 'Chương 4: Xây dựng và phát triển văn hóa doanh nghiệp', questions: 75 }
      ]
    }
  ]
};

fs.writeFileSync(path.join(qDir, 'manifest.json'), JSON.stringify(manifest, null, 2), 'utf8');

// Also write unified index file
const indexContent = `// Auto-generated question repository
import tlhdc from './tlhdc.json';
import tlhql from './tlhql.json';
import tlkh from './tlkh.json';
import ddkd from './ddkd.json';
import manifest from './manifest.json';

export const allQuestions = [...tlhdc, ...tlhql, ...tlkh, ...ddkd];
export const questionsByCourse = {
  tlhdc,
  tlhql,
  tlkh,
  ddkd
};
export { manifest };
`;

fs.writeFileSync(path.join(qDir, 'index.js'), indexContent, 'utf8');
console.log('Successfully written manifest.json and index.js!');
