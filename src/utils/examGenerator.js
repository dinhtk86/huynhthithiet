// Tiện ích sinh đề ngẫu nhiên chuẩn hóa, lọc câu đã duyệt và chấm điểm thang 100

export const EXAM_MODES = {
  chapter: {
    id: 'chapter',
    label: 'Ôn tập theo chương',
    questionCount: 20,
    durationMinutes: 45,
    pointsPerQuestion: 5,
    description: '20 câu ngẫu nhiên trong chương đã chọn, thời gian 45 phút, 5 điểm mỗi câu (thang 100).'
  },
  mock: {
    id: 'mock',
    label: 'Thi thử môn học',
    questionCount: 40,
    durationMinutes: 60,
    pointsPerQuestion: 2.5,
    description: '40 câu ngẫu nhiên phân bổ theo các chương và mức độ nhận thức, thời gian 60 phút, 2,5 điểm mỗi câu (thang 100).'
  }
};

export const BLOOM_LEVELS = ['Nhận biết', 'Thông hiểu', 'Vận dụng', 'Vận dụng cao'];

export function isApprovedQuestion(q) {
  if (!q || typeof q !== 'object') return false;
  const statusOk = q.status === 'approved' || q.status === 'published';
  const hasQuestion = typeof q.question === 'string' && q.question.trim().length > 5;
  const hasFourOptions =
    Array.isArray(q.options) &&
    q.options.length === 4 &&
    q.options.every((o) => typeof o === 'string' && o.trim().length > 0);
  const validAnswer =
    typeof q.correctAnswer === 'number' &&
    Number.isInteger(q.correctAnswer) &&
    q.correctAnswer >= 0 &&
    q.correctAnswer <= 3;

  return statusOk && hasQuestion && hasFourOptions && validAnswer;
}

export function deduplicateQuestions(list) {
  const seenIds = new Set();
  const seenTexts = new Set();
  const unique = [];

  for (const q of list || []) {
    if (!isApprovedQuestion(q)) continue;
    const normText = q.question.trim().toLowerCase();
    if (seenIds.has(q.id) || seenTexts.has(normText)) continue;
    seenIds.add(q.id);
    seenTexts.add(normText);
    unique.push(q);
  }
  return unique;
}

export function fisherYatesShuffle(items) {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export function getApprovedChapterCount(courseQuestions, chapterId) {
  const uniqueApproved = deduplicateQuestions(courseQuestions);
  return uniqueApproved.filter((q) => String(q.chapterId) === String(chapterId)).length;
}

export function getApprovedCourseCount(courseQuestions) {
  return deduplicateQuestions(courseQuestions).length;
}

/**
 * Ôn tập theo chương: đúng 20 câu ngẫu nhiên thuộc chương đã chọn, 45 phút.
 * Nếu chưa đủ 20 câu được duyệt trong chương -> báo thiếu, tuyệt đối không lấy câu ngoài chương.
 */
export function generateChapterReview(courseQuestions, chapterId) {
  const required = EXAM_MODES.chapter.questionCount;
  const uniqueApproved = deduplicateQuestions(courseQuestions);
  const chapterPool = uniqueApproved.filter((q) => String(q.chapterId) === String(chapterId));

  if (chapterPool.length < required) {
    return {
      ok: false,
      available: chapterPool.length,
      required,
      error: `Chương ${chapterId} hiện chỉ có ${chapterPool.length}/${required} câu hỏi được duyệt. Hệ thống không lấy câu ngoài chương để đảm bảo đúng phạm vi ôn tập.`
    };
  }

  // Phân bổ hài hòa theo mức độ trong chương trước khi xáo trộn
  const picked = sampleBalancedByLevel(chapterPool, required);
  return {
    ok: true,
    questions: fisherYatesShuffle(picked),
    mode: 'chapter',
    durationMinutes: EXAM_MODES.chapter.durationMinutes,
    pointsPerQuestion: EXAM_MODES.chapter.pointsPerQuestion
  };
}

/**
 * Thi thử môn học: đúng 40 câu ngẫu nhiên từ ngân hàng câu hỏi đã duyệt của môn học,
 * phân bổ hợp lý theo các chương và 4 mức độ nhận thức, thời gian 60 phút.
 */
export function generateMockExam(courseQuestions, chaptersList = []) {
  const required = EXAM_MODES.mock.questionCount;
  const uniqueApproved = deduplicateQuestions(courseQuestions);

  if (uniqueApproved.length < required) {
    return {
      ok: false,
      available: uniqueApproved.length,
      required,
      error: `Môn học hiện chỉ có ${uniqueApproved.length}/${required} câu hỏi được duyệt, chưa đủ điều kiện tạo đề thi thử 40 câu.`
    };
  }

  // Nhóm câu hỏi theo chương
  const chapterIds = chaptersList.length > 0
    ? chaptersList.map((c) => String(c.id))
    : Array.from(new Set(uniqueApproved.map((q) => String(q.chapterId)))).sort((a, b) => Number(a) - Number(b));

  const poolsByChapter = {};
  for (const cid of chapterIds) {
    poolsByChapter[cid] = uniqueApproved.filter((q) => String(q.chapterId) === cid);
  }

  const activeChapterIds = chapterIds.filter((cid) => poolsByChapter[cid].length > 0);
  const baseQuota = Math.floor(required / activeChapterIds.length);
  let remainder = required % activeChapterIds.length;

  // Phân bổ phần dư ngẫu nhiên cho các chương
  const shuffledOrder = fisherYatesShuffle(activeChapterIds);
  const quotas = {};
  for (const cid of activeChapterIds) {
    quotas[cid] = baseQuota;
  }
  for (const cid of shuffledOrder) {
    if (remainder <= 0) break;
    quotas[cid] += 1;
    remainder -= 1;
  }

  const selected = [];
  const selectedIds = new Set();

  for (const cid of activeChapterIds) {
    const target = Math.min(quotas[cid], poolsByChapter[cid].length);
    const chosen = sampleBalancedByLevel(poolsByChapter[cid], target);
    for (const q of chosen) {
      selected.push(q);
      selectedIds.add(q.id);
    }
  }

  // Bù phần thiếu nếu một chương nào đó có ít câu hơn định mức
  if (selected.length < required) {
    const remainingPool = fisherYatesShuffle(
      uniqueApproved.filter((q) => !selectedIds.has(q.id))
    );
    const needed = required - selected.length;
    selected.push(...remainingPool.slice(0, needed));
  }

  return {
    ok: true,
    questions: fisherYatesShuffle(selected.slice(0, required)),
    mode: 'mock',
    durationMinutes: EXAM_MODES.mock.durationMinutes,
    pointsPerQuestion: EXAM_MODES.mock.pointsPerQuestion
  };
}

function sampleBalancedByLevel(pool, count) {
  const byLevel = {};
  for (const lvl of BLOOM_LEVELS) {
    byLevel[lvl] = fisherYatesShuffle(pool.filter((q) => q.level === lvl));
  }
  const otherPool = fisherYatesShuffle(pool.filter((q) => !BLOOM_LEVELS.includes(q.level)));

  const chosen = [];
  const chosenIds = new Set();
  const basePerLevel = Math.floor(count / BLOOM_LEVELS.length);
  let extra = count % BLOOM_LEVELS.length;
  const levelOrder = fisherYatesShuffle(BLOOM_LEVELS);

  for (const lvl of levelOrder) {
    const want = basePerLevel + (extra > 0 ? 1 : 0);
    if (extra > 0) extra--;
    const take = byLevel[lvl].slice(0, want);
    for (const q of take) {
      chosen.push(q);
      chosenIds.add(q.id);
    }
  }

  if (chosen.length < count) {
    const leftovers = fisherYatesShuffle([
      ...pool.filter((q) => !chosenIds.has(q.id)),
      ...otherPool.filter((q) => !chosenIds.has(q.id))
    ]);
    for (const q of leftovers) {
      if (chosen.length >= count) break;
      if (!chosenIds.has(q.id)) {
        chosen.push(q);
        chosenIds.add(q.id);
      }
    }
  }

  return chosen.slice(0, count);
}

/**
 * Chấm điểm thang 100 với trọng số đều nhau:
 * - Ôn tập 20 câu: 5 điểm mỗi câu
 * - Thi thử 40 câu: 2,5 điểm mỗi câu
 */
export function gradeExam(questions, userAnswers, mode = 'chapter') {
  const totalQuestions = questions.length;
  const pointsPerQuestion = mode === 'chapter' ? 5 : mode === 'mock' ? 2.5 : Number((100 / Math.max(1, totalQuestions)).toFixed(2));

  let correctCount = 0;
  let wrongCount = 0;
  let unansweredCount = 0;

  const bloomStats = {
    'Nhận biết': { total: 0, correct: 0 },
    'Thông hiểu': { total: 0, correct: 0 },
    'Vận dụng': { total: 0, correct: 0 },
    'Vận dụng cao': { total: 0, correct: 0 }
  };

  for (const q of questions) {
    if (bloomStats[q.level]) {
      bloomStats[q.level].total += 1;
    }
    const ans = userAnswers[q.id];
    if (ans === undefined || ans === null) {
      unansweredCount += 1;
    } else if (ans === q.correctAnswer) {
      correctCount += 1;
      if (bloomStats[q.level]) {
        bloomStats[q.level].correct += 1;
      }
    } else {
      wrongCount += 1;
    }
  }

  const rawScore = correctCount * pointsPerQuestion;
  const score100 = Math.min(100, Number(rawScore.toFixed(1)));
  const scorePercent = totalQuestions > 0 ? Math.round((correctCount / totalQuestions) * 100) : 0;

  return {
    totalQuestions,
    pointsPerQuestion,
    correctCount,
    wrongCount,
    unansweredCount,
    score100,
    scorePercent,
    bloomStats
  };
}

export function formatScoreVi(value) {
  const num = Number(value || 0);
  if (Number.isInteger(num)) return String(num);
  return num.toFixed(1).replace('.', ',');
}
