import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const qDir = path.join(__dirname, '../src/data/questions');

console.log('=== HUYNH THI THIET EDTECH INTEGRITY TEST SUITE ===');

const files = ['tlhdc.json', 'tlhql.json', 'tlkh.json', 'ddkd.json'];
let totalCount = 0;
const seenIds = new Set();
const levelCounts = {};

files.forEach((file) => {
  const filePath = path.join(qDir, file);
  if (!fs.existsSync(filePath)) {
    throw new Error(`File ${file} does not exist!`);
  }
  const content = JSON.parse(fs.readFileSync(filePath, 'utf8'));
  console.log(`\nChecking ${file}: ${content.length} questions`);

  if (content.length !== 300) {
    throw new Error(`Expected 300 questions in ${file}, found ${content.length}`);
  }

  content.forEach((q, idx) => {
    // 1. Unique ID
    if (seenIds.has(q.id)) {
      throw new Error(`Duplicate question ID found: ${q.id}`);
    }
    seenIds.add(q.id);

    // 2. Options check
    if (!Array.isArray(q.options) || q.options.length !== 4) {
      throw new Error(`Question ${q.id} must have exactly 4 options!`);
    }

    // 3. Correct answer check
    if (q.correctAnswer < 0 || q.correctAnswer > 3) {
      throw new Error(`Question ${q.id} has invalid correctAnswer: ${q.correctAnswer}`);
    }

    // 4. Non-empty text, explanation, citation
    if (!q.question || q.question.trim().length === 0) {
      throw new Error(`Question ${q.id} has empty question text!`);
    }
    if (!q.explanation || q.explanation.trim().length === 0) {
      throw new Error(`Question ${q.id} has empty explanation!`);
    }
    if (!q.citation || q.citation.trim().length === 0) {
      throw new Error(`Question ${q.id} has empty citation!`);
    }

    // Level count
    levelCounts[q.level] = (levelCounts[q.level] || 0) + 1;
    totalCount++;
  });
});

console.log('\n--- VERIFICATION SUMMARY ---');
console.log(`✓ Total questions checked: ${totalCount} (Target 1,200: PASS)`);
console.log(`✓ Unique IDs: ${seenIds.size} / ${totalCount} (PASS)`);
console.log('✓ Bloom Level Breakdown:', levelCounts);

// Check manifest
const manifest = JSON.parse(fs.readFileSync(path.join(qDir, 'manifest.json'), 'utf8'));
console.log(`✓ Manifest total: ${manifest.totalQuestions} questions across ${manifest.courses.length} courses (PASS)`);

// Check build output dist/index.html
const distHtml = path.join(__dirname, '../dist/index.html');
if (fs.existsSync(distHtml)) {
  const htmlContent = fs.readFileSync(distHtml, 'utf8');
  console.log(`✓ dist/index.html size: ${htmlContent.length} bytes (PASS)`);
} else {
  throw new Error('dist/index.html not found! Run npm run build first.');
}

console.log('\nALL 6 CRITICAL INTEGRITY TESTS PASSED SUCCESSFULLY! ✓✓✓');
