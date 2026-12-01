import fs from 'fs';
import path from 'path';
import {
  generateChapterReview,
  generateMockExam,
  gradeExam,
  isApprovedQuestion
} from '../src/utils/examGenerator.js';

const manifest = JSON.parse(fs.readFileSync('src/data/questions/manifest.json', 'utf8'));
const questionsByCourse = {
  tlhdc: JSON.parse(fs.readFileSync('src/data/questions/tlhdc.json', 'utf8')),
  tlhql: JSON.parse(fs.readFileSync('src/data/questions/tlhql.json', 'utf8')),
  tlkh: JSON.parse(fs.readFileSync('src/data/questions/tlkh.json', 'utf8')),
  ddkd: JSON.parse(fs.readFileSync('src/data/questions/ddkd.json', 'utf8'))
};
const allQuestions = [
  ...questionsByCourse.tlhdc,
  ...questionsByCourse.tlhql,
  ...questionsByCourse.tlkh,
  ...questionsByCourse.ddkd
];

const errors = [];

console.log('=== HUYNH THI THIET INTEGRITY & COMPLIANCE AUDIT ===');
console.log('Total questions:', allQuestions.length);

// 1. Validate all questions: unique IDs, unique stems, approved status, 4 options, balanced answers, zero &
const seenIds = new Set();
const seenStems = new Set();
const ansDist = { 0: 0, 1: 0, 2: 0, 3: 0 };
const bloomDist = {};

for (const q of allQuestions) {
  if (!isApprovedQuestion(q)) errors.push(`Invalid or unapproved question: ${q.id}`);
  if (q.status !== 'approved') errors.push(`Status not 'approved': ${q.id}`);
  if (seenIds.has(q.id)) errors.push(`Duplicate ID: ${q.id}`);
  seenIds.add(q.id);

  const stem = q.question.trim().toLowerCase();
  if (seenStems.has(stem)) errors.push(`Duplicate stem: ${q.id}`);
  seenStems.add(stem);

  ansDist[q.correctAnswer] = (ansDist[q.correctAnswer] || 0) + 1;
  bloomDist[q.level] = (bloomDist[q.level] || 0) + 1;

  if (JSON.stringify(q).includes('&')) {
    errors.push(`Ampersand found in question: ${q.id}`);
  }
}

console.log('Unique IDs:', seenIds.size, '| Unique stems:', seenStems.size);
console.log('Answer distribution (A/B/C/D):', ansDist);
console.log('Bloom distribution:', bloomDist);

if (seenIds.size !== allQuestions.length || seenStems.size !== allQuestions.length) {
  errors.push('Question bank contains duplicate IDs or stems.');
}

// 2. Validate Chapter Review (20q/45m, strict chapter boundary, shortage rejection) & Mock Exam (40q/60m)
for (const c of manifest.courses) {
  const pool = questionsByCourse[c.id];
  if (pool.length !== c.questionCount) {
    errors.push(`Manifest mismatch for ${c.id}: expected ${c.questionCount}, got ${pool.length}`);
  }

  for (const ch of c.chapters) {
    const res = generateChapterReview(pool, ch.id);
    if (!res.ok || res.questions.length !== 20 || res.durationMinutes !== 45 || res.pointsPerQuestion !== 5) {
      errors.push(`Chapter review generation failed: ${c.id} ch ${ch.id}`);
      continue;
    }
    const leak = res.questions.filter((q) => String(q.chapterId) !== String(ch.id));
    if (leak.length > 0) errors.push(`Out-of-chapter question leaked in ${c.id} ch ${ch.id}`);
    if (new Set(res.questions.map((q) => q.id)).size !== 20) {
      errors.push(`Duplicate question in chapter review ${c.id} ch ${ch.id}`);
    }
  }

  // Shortage check (< 20 questions in chapter -> must return ok: false)
  const shortage = generateChapterReview(pool.filter((q) => q.chapterId === 1).slice(0, 12), 1);
  if (shortage.ok) {
    errors.push(`Shortage guard failed for ${c.id} ch 1`);
  }

  // Mock exam check (40q/60m across all chapters)
  const mock = generateMockExam(pool, c.chapters);
  if (!mock.ok || mock.questions.length !== 40 || mock.durationMinutes !== 60 || mock.pointsPerQuestion !== 2.5) {
    errors.push(`Mock exam generation failed for ${c.id}`);
    continue;
  }
  if (new Set(mock.questions.map((q) => q.id)).size !== 40) {
    errors.push(`Duplicate question in mock exam ${c.id}`);
  }
  const coveredChapters = new Set(mock.questions.map((q) => q.chapterId));
  if (coveredChapters.size !== c.chapters.length) {
    errors.push(`Mock exam missed chapters in ${c.id}`);
  }
  console.log(`Course ${c.id}: ${pool.length} approved | Mock covers ${coveredChapters.size}/${c.chapters.length} chapters`);
}

// 3. Validate 100-point grading math
const s20 = generateChapterReview(questionsByCourse.tlhdc, 1).questions;
const a20 = {};
s20.slice(0, 17).forEach((q) => { a20[q.id] = q.correctAnswer; });
a20[s20[17].id] = (s20[17].correctAnswer + 1) % 4;
const g20 = gradeExam(s20, a20, 'chapter');
if (g20.score100 !== 85 || g20.correctCount !== 17 || g20.wrongCount !== 1 || g20.unansweredCount !== 2) {
  errors.push(`20q grading error: ${JSON.stringify(g20)}`);
}

const s40 = generateMockExam(questionsByCourse.tlhql, manifest.courses[1].chapters).questions;
const a40 = {};
s40.slice(0, 35).forEach((q) => { a40[q.id] = q.correctAnswer; });
s40.slice(35, 38).forEach((q) => { a40[q.id] = (q.correctAnswer + 1) % 4; });
const g40 = gradeExam(s40, a40, 'mock');
if (g40.score100 !== 87.5 || g40.correctCount !== 35 || g40.wrongCount !== 3 || g40.unansweredCount !== 2) {
  errors.push(`40q grading error: ${JSON.stringify(g40)}`);
}
console.log(`Grading verified -> 20q (17/20 = ${g20.score100}/100) | 40q (35/40 = ${g40.score100}/100)`);

// 4. Scan all UI files, index.html, and textbooks for standalone & and old email
function walk(dir) {
  let out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, entry.name);
    if (entry.isDirectory()) out = out.concat(walk(p));
    else out.push(p);
  }
  return out;
}

const filesToCheck = ['index.html', ...walk('src')];
for (const file of filesToCheck) {
  const txt = fs.readFileSync(file, 'utf8');
  if (txt.includes('dinhtk@kthcm.edu.vn')) {
    errors.push(`Old email dinhtk@kthcm.edu.vn still present in ${file}`);
  }
  const lines = txt.split('\n');
  lines.forEach((line, idx) => {
    const cleaned = line
      .replace(/&&/g, '')
      .replace(/https?:\/\/[^\s'"`<>]+/g, '')
      .replace(/\[&_svg\]/g, '');
    if (cleaned.includes('&')) {
      errors.push(`Standalone '&' in ${file}:${idx + 1} -> ${line.trim().slice(0, 90)}`);
    }
  });
}

// 5. Verify contact email thietht@kthcm.edu.vn exists in Footer, HomePage, AdminPortal
for (const reqFile of ['src/components/Footer.jsx', 'src/pages/HomePage.jsx', 'src/pages/AdminPortal.jsx']) {
  const txt = fs.readFileSync(reqFile, 'utf8');
  if (!txt.includes('mailto:thietht@kthcm.edu.vn')) {
    errors.push(`Missing mailto:thietht@kthcm.edu.vn in ${reqFile}`);
  }
}

if (errors.length > 0) {
  console.error(`\nAUDIT FAILED (${errors.length} issues):`);
  errors.forEach((e) => console.error(' -', e));
  process.exit(1);
}

console.log('\nALL INTEGRITY, QUESTION BANK, GRADING, LANGUAGE & EMAIL AUDITS PASSED!');
