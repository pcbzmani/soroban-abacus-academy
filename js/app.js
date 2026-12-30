/* ==========================================================================
   Soroban Studio — Main Application Controller
   ========================================================================== */

(function () {
  const STORAGE_KEY = 'soroban_studio_progress_v1';

  const DEFAULT_STATE = {
    completedLessons: {}, // { 'L1-1': { stars: 3, completedAt: iso } }
    drillsSolved: 0,
    drillsAttempted: 0,
    anzanBest: null, // { label: '2d×5 @ 0.75s', score: number }
    soundEnabled: true,
  };

  let progress = loadProgress();
  let activeTierFilter = 'all';

  // Active lesson state
  let currentLesson = null;
  let guidedStepIndex = 0;
  let guidedSoroban = null;
  let guidedStepSolved = false;

  let quizIndex = 0;
  let quizCorrect = 0;
  let quizSolvedCurrent = false;
  let quizSoroban = null;

  // Practice Dojo state
  let dojoSoroban = null;
  let dojoProblem = null;
  let dojoSolvedCurrent = false;
  let dojoStreak = 0;

  // Flash Anzan state
  let anzanTimers = [];
  let anzanSequence = [];
  let anzanAnswer = 0;
  let anzanStreak = 0;
  let anzanRunning = false;

  // Sandbox state
  let sandboxSoroban = null;
  let sandboxChallengeTarget = null;

  // ==================== PERSISTENCE ====================
  function loadProgress() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return { ...DEFAULT_STATE };
      const parsed = JSON.parse(raw);
      return {
        ...DEFAULT_STATE,
        ...parsed,
        completedLessons: parsed.completedLessons || {},
      };
    } catch {
      return { ...DEFAULT_STATE };
    }
  }

  function saveProgress() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Ignore storage quota errors
    }
    updateGlobalStats();
  }

  function valuesMatch(a, b, decimals = 0) {
    const eps = decimals > 0 ? Math.pow(10, -(decimals + 1)) : 0.0001;
    return Math.abs(a - b) < eps;
  }

  function formatNumber(val, decimals = 0) {
    return decimals > 0 ? Number(val).toFixed(decimals) : Number(val).toLocaleString();
  }

  // ==================== NAVIGATION & MODALS ====================
  function switchView(viewName) {
    document.querySelectorAll('.view').forEach((v) => v.classList.remove('active'));
    const target = document.getElementById(`view-${viewName}`);
    if (target) target.classList.add('active');

    document.querySelectorAll('.nav-tab').forEach((t) => {
      t.classList.toggle('active', t.dataset.view === viewName);
    });

    // Stop anzan sequence if leaving tab
    if (viewName !== 'anzan') clearAnzanTimers();

    if (viewName === 'practice' && !dojoSoroban) initDojo();
    if (viewName === 'sandbox' && !sandboxSoroban) initSandbox();

    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function openModal(id) {
    const el = document.getElementById(id);
    if (el) el.classList.remove('hidden');
  }

  function closeModal(id) {
    const el = document.getElementById(id);
    if (el) el.classList.add('hidden');
  }

  // ==================== GLOBAL STATS ====================
  function updateGlobalStats() {
    const total = window.SorobanCurriculum.ALL_LESSONS.length;
    const doneCount = Object.keys(progress.completedLessons).length;
    const pct = Math.round((doneCount / total) * 100);

    document.getElementById('header-completed').textContent = `${doneCount}/${total}`;
    document.getElementById('mastery-pct').textContent = `${pct}%`;
    document.getElementById('mastery-bar').style.width = `${pct}%`;
    document.getElementById('mastery-bar-wrap').setAttribute('aria-valuenow', String(pct));
    document.getElementById('stat-lessons').textContent = `${doneCount} / ${total}`;
    document.getElementById('stat-drills').textContent = String(progress.drillsSolved);
    document.getElementById('stat-anzan').textContent = progress.anzanBest ? progress.anzanBest.label : '—';

    // Update hero continue button
    const nextLesson =
      window.SorobanCurriculum.ALL_LESSONS.find((l) => !progress.completedLessons[l.id]) ||
      window.SorobanCurriculum.ALL_LESSONS[0];
    const heroBtn = document.getElementById('btn-continue-lesson');
    if (doneCount === 0) {
      heroBtn.textContent = `Start Lesson 1: ${nextLesson.title}`;
    } else if (doneCount === total) {
      heroBtn.textContent = `Review Lesson 24: ${window.SorobanCurriculum.ALL_LESSONS[total - 1].title}`;
    } else {
      heroBtn.textContent = `Continue Lesson ${nextLesson.number}: ${nextLesson.title}`;
    }
    heroBtn.dataset.lessonId = nextLesson.id;

    // Dojo header stats
    document.getElementById('dojo-solved').textContent = String(progress.drillsSolved);
    document.getElementById('dojo-streak').textContent = String(dojoStreak);
    document.getElementById('dojo-accuracy').textContent =
      progress.drillsAttempted > 0
        ? `${Math.round((progress.drillsSolved / progress.drillsAttempted) * 100)}%`
        : '—';

    // Anzan best
    document.getElementById('anzan-best').textContent = progress.anzanBest ? progress.anzanBest.label : '—';
    document.getElementById('anzan-streak').textContent = String(anzanStreak);
  }

  // ==================== CURRICULUM VIEW ====================
  function renderCurriculum() {
    const container = document.getElementById('levels-container');
    container.innerHTML = '';

    window.SorobanCurriculum.LEVELS.forEach((lvl) => {
      if (activeTierFilter !== 'all' && lvl.tier !== activeTierFilter) return;

      const doneInLevel = lvl.lessons.filter((l) => progress.completedLessons[l.id]).length;

      const section = document.createElement('section');
      section.className = 'level-section';

      const tierLabel = lvl.tier.charAt(0).toUpperCase() + lvl.tier.slice(1);

      section.innerHTML = `
        <div class="level-header">
          <div>
            <div class="level-badge-row">
              <span class="level-num">Level ${lvl.id}</span>
              <span class="tier-pill ${lvl.tier}">${tierLabel}</span>
            </div>
            <h3>${lvl.title}</h3>
            <p class="level-desc">${lvl.description}</p>
          </div>
          <span class="level-progress-text">${doneInLevel} / ${lvl.lessons.length} complete</span>
        </div>
        <div class="lessons-grid"></div>
      `;

      const grid = section.querySelector('.lessons-grid');
      lvl.lessons.forEach((lsn) => {
        const rec = progress.completedLessons[lsn.id];
        const card = document.createElement('button');
        card.type = 'button';
        card.className = `lesson-card${rec ? ' completed' : ''}`;
        card.id = `lesson-card-${lsn.id}`;

        const starsStr = rec ? '★'.repeat(rec.stars) + '☆'.repeat(3 - rec.stars) : '☆☆☆';
        card.innerHTML = `
          <div>
            <div class="lesson-card-top">
              <span class="lesson-index">Lesson ${lsn.number}</span>
              <span class="lesson-status-stars" aria-label="${rec ? rec.stars + ' of 3 stars' : 'Not completed'}">${starsStr}</span>
            </div>
            <h4>${lsn.title}</h4>
            <p>${lsn.subtitle}</p>
          </div>
          <div class="lesson-card-foot">
            <span>${rec ? 'Review Lesson' : 'Start Lesson'}</span>
            <span>→</span>
          </div>
        `;
        card.addEventListener('click', () => openLesson(lsn.id));
        grid.appendChild(card);
      });

      container.appendChild(section);
    });
  }

  // ==================== LESSON PLAYER ====================
  function openLesson(lessonId) {
    currentLesson = window.SorobanCurriculum.getLessonById(lessonId);
    if (!currentLesson) return;

    document.getElementById('curriculum-overview').classList.add('hidden');
    document.getElementById('lesson-player').classList.remove('hidden');

    document.getElementById('lesson-level-tag').textContent = `Level ${currentLesson.levelId} · Lesson ${currentLesson.number}`;
    document.getElementById('lesson-title').textContent = currentLesson.title;
    document.getElementById('lesson-subtitle').textContent = currentLesson.subtitle;
    document.getElementById('lesson-explanation').innerHTML = currentLesson.explanation;
    document.getElementById('lesson-finger-tip').textContent = currentLesson.fingerTip;

    // Formula callout
    const formulaBox = document.getElementById('lesson-formula-box');
    if (currentLesson.formulas) {
      formulaBox.classList.remove('hidden');
      formulaBox.innerHTML = `
        <h4>${currentLesson.formulas.title}</h4>
        <div class="formula-grid-inline">
          ${currentLesson.formulas.items.map((f) => `<span class="formula-pill">${f}</span>`).join('')}
        </div>
      `;
    } else {
      formulaBox.classList.add('hidden');
    }

    // Takeaways
    const takeawaysEl = document.getElementById('lesson-takeaways');
    takeawaysEl.innerHTML = currentLesson.takeaways.map((t) => `<li>${t}</li>`).join('');

    setLessonPhase('learn');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function closeLesson() {
    document.getElementById('lesson-player').classList.add('hidden');
    document.getElementById('curriculum-overview').classList.remove('hidden');
    renderCurriculum();
    updateGlobalStats();
  }

  function setLessonPhase(phase) {
    ['learn', 'guided', 'quiz'].forEach((p) => {
      document.getElementById(`lesson-phase-${p}`).classList.toggle('hidden', p !== phase);
      document.getElementById(`phase-tab-${p}`).classList.toggle('active', p === phase);
    });

    if (phase === 'guided') startGuidedPhase();
    if (phase === 'quiz') startQuizPhase();
  }

  // ---- Phase 2: Guided Walkthrough ----
  function startGuidedPhase() {
    guidedStepIndex = 0;
    const mount = document.getElementById('lesson-soroban-mount');
    guidedSoroban = new window.SorobanWidget(mount, {
      rods: currentLesson.rods || 5,
      decimalPlaces: currentLesson.decimalPlaces || 0,
      showDigits: true,
      showPlaces: true,
      onChange: handleGuidedSorobanChange,
    });
    loadGuidedStep();
  }

  function loadGuidedStep() {
    const step = currentLesson.steps[guidedStepIndex];
    guidedStepSolved = false;

    document.getElementById('guided-step-counter').textContent =
      `Step ${guidedStepIndex + 1} of ${currentLesson.steps.length}`;
    document.getElementById('guided-finger-badge').textContent = step.finger || 'Thumb / Index';
    document.getElementById('guided-prompt').textContent = step.prompt;
    document.getElementById('guided-hint').textContent = step.hint;

    const fb = document.getElementById('guided-feedback');
    fb.textContent = '';
    fb.className = 'guided-feedback';

    const nextBtn = document.getElementById('btn-guided-next');
    nextBtn.classList.add('hidden');
    nextBtn.textContent =
      guidedStepIndex < currentLesson.steps.length - 1
        ? 'Next Step →'
        : 'Proceed to Mastery Check →';

    guidedSoroban.setValue(step.startValue, true);
    guidedSoroban.setGuidedTargets(step.targets || []);
  }

  function handleGuidedSorobanChange(val) {
    if (guidedStepSolved) return;
    const step = currentLesson.steps[guidedStepIndex];
    const decimals = currentLesson.decimalPlaces || 0;
    if (valuesMatch(val, step.targetValue, decimals)) {
      guidedStepSolved = true;
      guidedSoroban.setGuidedTargets([]);
      window.SorobanSound.playSuccess();
      const fb = document.getElementById('guided-feedback');
      fb.textContent = `Spot on! The Soroban reads ${formatNumber(step.targetValue, decimals)}.`;
      fb.className = 'guided-feedback feedback-ok';
      document.getElementById('btn-guided-next').classList.remove('hidden');
    }
  }

  // ---- Phase 3: Mastery Check Quiz ----
  function startQuizPhase() {
    quizIndex = 0;
    quizCorrect = 0;
    document.getElementById('quiz-complete-banner').classList.add('hidden');

    const mount = document.getElementById('quiz-soroban-mount');
    quizSoroban = new window.SorobanWidget(mount, {
      rods: currentLesson.rods || 5,
      decimalPlaces: currentLesson.decimalPlaces || 0,
      showDigits: !currentLesson.hideDigitsInQuiz,
      showPlaces: true,
    });
    loadQuizProblem();
  }

  function loadQuizProblem() {
    const q = currentLesson.quiz[quizIndex];
    quizSolvedCurrent = false;

    document.getElementById('quiz-progress').textContent =
      `Problem ${quizIndex + 1} of ${currentLesson.quiz.length}`;
    document.getElementById('quiz-score').textContent = `Correct: ${quizCorrect}`;
    document.getElementById('quiz-problem').textContent = q.prompt;
    document.getElementById('quiz-instruction').textContent =
      q.start > 0
        ? `Starting value (${formatNumber(q.start, currentLesson.decimalPlaces || 0)}) is set on the beads. Complete the calculation, then click Check Answer.`
        : 'Slide the beads to form the answer, then click Check Answer.';

    const fb = document.getElementById('quiz-feedback');
    fb.textContent = '';
    fb.className = 'quiz-feedback';

    document.getElementById('btn-quiz-check').classList.remove('hidden');
    document.getElementById('btn-quiz-next').classList.add('hidden');

    quizSoroban.setValue(q.start || 0, true);
  }

  function checkQuizAnswer() {
    if (quizSolvedCurrent) return;
    const q = currentLesson.quiz[quizIndex];
    const decimals = currentLesson.decimalPlaces || 0;
    const val = quizSoroban.getValue();
    const fb = document.getElementById('quiz-feedback');

    if (valuesMatch(val, q.answer, decimals)) {
      quizSolvedCurrent = true;
      quizCorrect++;
      window.SorobanSound.playSuccess();
      fb.textContent = `Correct! Answer is ${formatNumber(q.answer, decimals)}.`;
      fb.className = 'quiz-feedback feedback-ok';
      document.getElementById('quiz-score').textContent = `Correct: ${quizCorrect}`;
      document.getElementById('btn-quiz-check').classList.add('hidden');

      if (quizIndex < currentLesson.quiz.length - 1) {
        document.getElementById('btn-quiz-next').classList.remove('hidden');
      } else {
        finishLessonQuiz();
      }
    } else {
      window.SorobanSound.playGentleError();
      fb.textContent = `Your Soroban currently shows ${formatNumber(val, decimals)}. Adjust your beads and try again (or click Need a Hint?).`;
      fb.className = 'quiz-feedback feedback-warn';
    }
  }

  function finishLessonQuiz() {
    const total = currentLesson.quiz.length;
    const ratio = quizCorrect / total;
    const stars = ratio >= 1 ? 3 : ratio >= 0.7 ? 2 : 1;

    const prev = progress.completedLessons[currentLesson.id];
    progress.completedLessons[currentLesson.id] = {
      stars: prev ? Math.max(prev.stars, stars) : stars,
      completedAt: new Date().toISOString(),
    };
    saveProgress();

    const banner = document.getElementById('quiz-complete-banner');
    banner.classList.remove('hidden');
    document.getElementById('complete-stars').textContent = '★'.repeat(stars) + '☆'.repeat(3 - stars);
    document.getElementById('complete-heading').textContent = `Lesson ${currentLesson.number} Complete!`;
    document.getElementById('complete-summary').textContent =
      `You mastered "${currentLesson.title}" (${quizCorrect}/${total} correct). Your progress is saved.`;

    const all = window.SorobanCurriculum.ALL_LESSONS;
    const idx = all.findIndex((l) => l.id === currentLesson.id);
    const nextBtn = document.getElementById('btn-next-lesson');
    if (idx >= 0 && idx < all.length - 1) {
      nextBtn.classList.remove('hidden');
      nextBtn.dataset.nextId = all[idx + 1].id;
      nextBtn.textContent = `Next: Lesson ${all[idx + 1].number} (${all[idx + 1].title}) →`;
    } else {
      nextBtn.classList.add('hidden');
    }
  }

  // ==================== PRACTICE DOJO ====================
  function initDojo() {
    const mount = document.getElementById('dojo-soroban-mount');
    dojoSoroban = new window.SorobanWidget(mount, {
      rods: 7,
      showDigits: !document.getElementById('dojo-hide-digits').checked,
      showPlaces: true,
    });
    generateDojoProblem();
  }

  function randInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  // Helper: check if adding b to a on a single digit is strictly direct (no complements)
  function isDirectAddDigit(d, add) {
    const h = d >= 5 ? 1 : 0;
    const e = d % 5;
    const ah = add >= 5 ? 1 : 0;
    const ae = add % 5;
    return h + ah <= 1 && e + ae <= 4;
  }

  function isDirectSubDigit(d, sub) {
    const h = d >= 5 ? 1 : 0;
    const e = d % 5;
    const sh = sub >= 5 ? 1 : 0;
    const se = sub % 5;
    return h >= sh && e >= se;
  }

  function generateDojoProblem() {
    const topic = document.getElementById('dojo-topic').value;
    const digits = parseInt(document.getElementById('dojo-difficulty').value, 10);
    dojoSolvedCurrent = false;

    let expr = '';
    let startVal = 0;
    let answer = 0;
    let hint = '';

    if (topic === 'direct') {
      const isSub = Math.random() < 0.45;
      let aStr = '';
      let bStr = '';
      for (let i = 0; i < digits; i++) {
        const minFirst = i === 0 ? 1 : 0;
        let dA = randInt(minFirst, 9);
        let candidates = [];
        for (let dB = i === 0 ? 1 : 0; dB <= 9; dB++) {
          if (isSub ? isDirectSubDigit(dA, dB) : isDirectAddDigit(dA, dB)) {
            candidates.push(dB);
          }
        }
        if (candidates.length === 0) {
          dA = isSub ? 8 : 1;
          candidates = [1];
        }
        const dB = candidates[randInt(0, candidates.length - 1)];
        aStr += dA;
        bStr += dB;
      }
      const a = parseInt(aStr, 10);
      const b = parseInt(bStr, 10);
      startVal = a;
      answer = isSub ? a - b : a + b;
      expr = isSub ? `${a} − ${b} = ?` : `${a} + ${b} = ?`;
      hint = 'Every column has enough beads available directly — work left-to-right!';
    } else if (topic === 'small') {
      const isSub = Math.random() < 0.5;
      const pairsAdd = [[1,4],[2,3],[2,4],[3,2],[3,3],[3,4],[4,1],[4,2],[4,3],[4,4]];
      const pairsSub = [[5,1],[5,2],[5,3],[5,4],[6,2],[6,3],[6,4],[7,3],[7,4],[8,4]];
      let a = 0;
      let b = 0;
      for (let i = 0; i < digits; i++) {
        const pool = isSub ? pairsSub : pairsAdd;
        const [da, db] = pool[randInt(0, pool.length - 1)];
        a = a * 10 + da;
        b = b * 10 + db;
      }
      startVal = a;
      answer = isSub ? a - b : a + b;
      expr = isSub ? `${a} − ${b} = ?` : `${a} + ${b} = ?`;
      hint = isSub
        ? 'Use Small Friends Subtraction (−d = −5 + friend): push 5 UP and lift the friend UP.'
        : 'Use Small Friends Addition (+d = +5 − friend): pull 5 DOWN and drop the friend DOWN.';
    } else if (topic === 'big') {
      const isSub = Math.random() < 0.45;
      const min = digits === 1 ? 5 : Math.pow(10, digits - 1);
      const max = Math.pow(10, digits) - 1;
      if (isSub) {
        const a = randInt(min + 10, max + 15);
        const onesA = a % 10;
        const onesB = randInt(Math.min(9, onesA + 1), 9);
        const b = Math.max(1, Math.min(a - 1, randInt(0, Math.floor((a - 10) / 10)) * 10 + onesB));
        startVal = a;
        answer = a - b;
        expr = `${a} − ${b} = ?`;
        hint = `Use Big Friends Subtraction (−d = −10 + (10−d)): borrow 1 from the left rod, then add its 10-complement.`;
      } else {
        const a = randInt(min, max);
        const onesA = a % 10;
        const onesB = randInt(Math.max(1, 10 - onesA), 9);
        const b = (digits > 1 ? randInt(1, Math.pow(10, digits - 1) - 1) * 10 : 0) + onesB;
        startVal = a;
        answer = a + b;
        expr = `${a} + ${b} = ?`;
        hint = `Use Big Friends Addition (+d = +10 − (10−d)): subtract the 10-complement and carry +1 left.`;
      }
    } else if (topic === 'combo') {
      const isSub = Math.random() < 0.5;
      const addPairs = [[5,6],[5,7],[5,8],[5,9],[6,6],[6,7],[6,8],[7,6],[7,7],[8,6]];
      const subPairs = [[11,6],[12,6],[12,7],[13,6],[13,7],[13,8],[14,6],[14,7],[14,8],[14,9]];
      if (isSub) {
        const [baseA, baseB] = subPairs[randInt(0, subPairs.length - 1)];
        const extra = digits > 1 ? randInt(1, digits === 2 ? 7 : 50) * 10 : 0;
        const a = extra + baseA;
        const b = (digits > 1 ? randInt(0, Math.floor(extra / 10)) * 10 : 0) + baseB;
        startVal = a;
        answer = a - b;
        expr = `${a} − ${b} = ?`;
        hint = `Combination Subtraction (−${baseB} = −10 + 5 − ${baseB - 5}): all beads on the rod move DOWN!`;
      } else {
        const [baseA, baseB] = addPairs[randInt(0, addPairs.length - 1)];
        const extraA = digits > 1 ? randInt(1, digits === 2 ? 8 : 50) * 10 : 0;
        const extraB = digits > 1 ? randInt(1, digits === 2 ? 6 : 40) * 10 : 0;
        const a = extraA + baseA;
        const b = extraB + baseB;
        startVal = a;
        answer = a + b;
        expr = `${a} + ${b} = ?`;
        hint = `Combination Addition (+${baseB} = +10 − 5 + ${baseB - 5}): all beads move UP!`;
      }
    } else if (topic === 'chain') {
      const min = digits === 1 ? 2 : digits === 2 ? 11 : 100;
      const max = digits === 1 ? 9 : digits === 2 ? 89 : 450;
      let running = randInt(min, max);
      const parts = [String(running)];
      for (let i = 0; i < 4; i++) {
        const doSub = running > min + 5 && Math.random() < 0.4;
        if (doSub) {
          const n = randInt(min, Math.min(max, running - 1));
          running -= n;
          parts.push(`− ${n}`);
        } else {
          const n = randInt(min, max);
          running += n;
          parts.push(`+ ${n}`);
        }
      }
      startVal = 0;
      answer = running;
      expr = parts.join(' ') + ' = ?';
      hint = 'Work cleanly from left to right one term at a time on your Soroban (start from 0).';
    } else if (topic === 'mult') {
      const a = digits === 1 ? randInt(12, 89) : digits === 2 ? randInt(14, 96) : randInt(112, 489);
      const b = digits === 1 ? randInt(3, 9) : digits === 2 ? randInt(12, 68) : randInt(12, 45);
      startVal = 0;
      answer = a * b;
      expr = `${a} × ${b} = ?`;
      const lead = Math.floor(a / Math.pow(10, String(a).length - 1));
      hint = `Start left-to-right with the highest digit (${lead} × ${b}) and accumulate each partial product shifted 1 rod right.`;
    } else {
      // Division (clean integer quotient)
      const divisor = digits === 1 ? randInt(3, 9) : digits === 2 ? randInt(12, 35) : randInt(15, 65);
      const quotient = digits === 1 ? randInt(12, 78) : digits === 2 ? randInt(14, 64) : randInt(25, 145);
      const dividend = divisor * quotient;
      startVal = 0;
      answer = quotient;
      expr = `${dividend.toLocaleString()} ÷ ${divisor} = ?`;
      hint = `Estimate how many times ${divisor} fits into the leading digits of ${dividend}, set the quotient digit, subtract, and continue rightward.`;
    }

    dojoProblem = { expr, startVal, answer, hint };
    document.getElementById('dojo-expr').textContent = expr;
    document.getElementById('dojo-tip').textContent =
      startVal > 0
        ? `The starting number (${startVal.toLocaleString()}) is pre-set on your Soroban. Slide the beads to solve!`
        : 'Start from 0 and build the final answer directly on the Soroban.';

    const fb = document.getElementById('dojo-feedback');
    fb.textContent = '';
    fb.className = 'dojo-feedback';

    document.getElementById('btn-dojo-check').classList.remove('hidden');
    document.getElementById('btn-dojo-next').classList.add('hidden');

    dojoSoroban.setValue(startVal, true);
  }

  function checkDojoAnswer() {
    if (dojoSolvedCurrent || !dojoProblem) return;
    const val = dojoSoroban.getValue();
    const fb = document.getElementById('dojo-feedback');
    progress.drillsAttempted++;

    if (valuesMatch(val, dojoProblem.answer)) {
      dojoSolvedCurrent = true;
      dojoStreak++;
      progress.drillsSolved++;
      saveProgress();
      window.SorobanSound.playSuccess();
      fb.textContent = `Excellent! ${dojoProblem.expr.replace('?', dojoProblem.answer.toLocaleString())}`;
      fb.className = 'dojo-feedback feedback-ok';
      document.getElementById('btn-dojo-check').classList.add('hidden');
      document.getElementById('btn-dojo-next').classList.remove('hidden');
    } else {
      dojoStreak = 0;
      saveProgress();
      window.SorobanSound.playGentleError();
      fb.textContent = `Not quite — your Soroban reads ${val.toLocaleString()}. Adjust the beads or tap Show Formula Hint.`;
      fb.className = 'dojo-feedback feedback-warn';
    }
  }

  // ==================== FLASH ANZAN ====================
  function clearAnzanTimers() {
    anzanTimers.forEach((t) => clearTimeout(t));
    anzanTimers = [];
    anzanRunning = false;
  }

  function startAnzanSequence(reuseLast = false) {
    clearAnzanTimers();
    anzanRunning = true;

    const digits = parseInt(document.getElementById('anzan-digits').value, 10);
    const count = parseInt(document.getElementById('anzan-count').value, 10);
    const speedMs = parseInt(document.getElementById('anzan-speed').value, 10);
    const allowSub = document.getElementById('anzan-sub').checked;

    if (!reuseLast || anzanSequence.length === 0) {
      const min = digits === 1 ? 1 : Math.pow(10, digits - 1);
      const max = Math.pow(10, digits) - 1;
      anzanSequence = [];
      let sum = 0;
      for (let i = 0; i < count; i++) {
        let num = randInt(min, max);
        if (allowSub && i > 0 && sum > min && Math.random() < 0.35) {
          num = -randInt(min, Math.min(max, sum));
        }
        sum += num;
        anzanSequence.push(num);
      }
      anzanAnswer = sum;
    }

    // Prepare UI
    document.getElementById('anzan-start-row').classList.add('hidden');
    document.getElementById('anzan-answer-form').classList.add('hidden');
    document.getElementById('anzan-result').classList.add('hidden');

    const statusEl = document.getElementById('anzan-status');
    const numEl = document.getElementById('anzan-number');
    const dotsEl = document.getElementById('anzan-dots');
    dotsEl.innerHTML = anzanSequence.map(() => '<span class="anzan-dot"></span>').join('');
    const dots = dotsEl.querySelectorAll('.anzan-dot');

    // Quick 2-beat countdown
    statusEl.textContent = 'Focus on your mental Soroban…';
    numEl.textContent = 'Ready';
    numEl.classList.remove('blank');

    let t = 650;
    anzanTimers.push(setTimeout(() => { numEl.textContent = 'Go!'; }, t));
    t += 600;

    const blankGap = Math.max(120, Math.round(speedMs * 0.22));
    const showTime = Math.max(180, speedMs - blankGap);

    anzanSequence.forEach((val, idx) => {
      anzanTimers.push(setTimeout(() => {
        statusEl.textContent = `Number ${idx + 1} of ${anzanSequence.length}`;
        numEl.textContent = val < 0 ? `−${Math.abs(val)}` : String(val);
        numEl.classList.remove('blank');
        if (dots[idx]) dots[idx].classList.add('lit');
        window.SorobanSound.playFlashTick();
      }, t));

      t += showTime;

      anzanTimers.push(setTimeout(() => {
        numEl.classList.add('blank');
      }, t));

      t += blankGap;
    });

    anzanTimers.push(setTimeout(() => {
      anzanRunning = false;
      statusEl.textContent = 'What is the total?';
      numEl.textContent = '?';
      numEl.classList.remove('blank');
      const form = document.getElementById('anzan-answer-form');
      form.classList.remove('hidden');
      const input = document.getElementById('anzan-input');
      input.value = '';
      input.focus();
    }, t + 60));
  }

  function handleAnzanSubmit(e) {
    e.preventDefault();
    const input = document.getElementById('anzan-input');
    const userVal = parseInt(input.value, 10);
    if (Number.isNaN(userVal)) return;

    const resEl = document.getElementById('anzan-result');
    resEl.classList.remove('hidden');

    const chainStr = anzanSequence
      .map((n, i) => (i === 0 ? String(n) : n < 0 ? ` − ${Math.abs(n)}` : ` + ${n}`))
      .join('');

    if (userVal === anzanAnswer) {
      anzanStreak++;
      window.SorobanSound.playSuccess();
      const digits = parseInt(document.getElementById('anzan-digits').value, 10);
      const count = anzanSequence.length;
      const speedSec = (parseInt(document.getElementById('anzan-speed').value, 10) / 1000).toFixed(2).replace(/\.00$/, '');
      const score = Math.round((digits * count * 1000) / parseInt(document.getElementById('anzan-speed').value, 10));
      if (!progress.anzanBest || score > progress.anzanBest.score) {
        progress.anzanBest = { label: `${digits}d×${count} @ ${speedSec}s`, score };
      }
      saveProgress();

      resEl.className = 'anzan-result ok';
      resEl.innerHTML = `<strong>Spot on! Answer is ${anzanAnswer}.</strong><br/>Sequence: ${chainStr} = ${anzanAnswer}`;
    } else {
      anzanStreak = 0;
      saveProgress();
      window.SorobanSound.playGentleError();
      resEl.className = 'anzan-result wrong';
      resEl.innerHTML = `<strong>You entered ${userVal}, but the total was ${anzanAnswer}.</strong><br/>Sequence: ${chainStr} = ${anzanAnswer}`;
    }

    document.getElementById('anzan-start-row').classList.remove('hidden');
    document.getElementById('btn-anzan-start').textContent = 'Next Flash Sequence';
  }

  // ==================== SANDBOX ====================
  function initSandbox() {
    const mount = document.getElementById('sandbox-soroban-mount');
    const rods = parseInt(document.getElementById('sandbox-rods').value, 10);
    sandboxSoroban = new window.SorobanWidget(mount, {
      rods,
      showDigits: document.getElementById('sandbox-show-digits').checked,
      showPlaces: document.getElementById('sandbox-show-place').checked,
      showFooterValue: false,
      onChange: (val) => {
        document.getElementById('sandbox-value').textContent = val.toLocaleString();
        if (sandboxChallengeTarget !== null && val === sandboxChallengeTarget) {
          window.SorobanSound.playSuccess();
          document.getElementById('sandbox-challenge-status').textContent = '✓ Matched! Generating next…';
          setTimeout(startSandboxChallenge, 1100);
        }
      },
    });
  }

  function startSandboxChallenge() {
    if (!sandboxSoroban) return;
    const maxDigits = Math.min(5, sandboxSoroban.rodsCount);
    const maxVal = Math.pow(10, randInt(2, maxDigits)) - 1;
    sandboxChallengeTarget = randInt(12, maxVal);
    sandboxSoroban.reset(true);
    document.getElementById('sandbox-value').textContent = '0';
    document.getElementById('sandbox-challenge-bar').classList.remove('hidden');
    document.getElementById('sandbox-challenge-text').textContent =
      `Challenge: Set ${sandboxChallengeTarget.toLocaleString()} on the Soroban!`;
    document.getElementById('sandbox-challenge-status').textContent = '';
  }

  // ==================== SOUND TOGGLE & BACKUP ====================
  function applySoundUI() {
    window.SorobanSound.setEnabled(progress.soundEnabled);
    document.getElementById('icon-sound-on').classList.toggle('hidden', !progress.soundEnabled);
    document.getElementById('icon-sound-off').classList.toggle('hidden', progress.soundEnabled);
  }

  function exportProgressFile() {
    const blob = new Blob([JSON.stringify(progress, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `soroban-studio-progress-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    document.getElementById('backup-msg').textContent = 'Progress backup downloaded!';
  }

  function importProgressFile(file) {
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const data = JSON.parse(String(reader.result));
        if (!data || typeof data !== 'object' || typeof data.completedLessons !== 'object') {
          throw new Error('Invalid backup format');
        }
        progress = { ...DEFAULT_STATE, ...data };
        saveProgress();
        renderCurriculum();
        applySoundUI();
        document.getElementById('backup-msg').textContent = 'Progress restored successfully!';
      } catch {
        document.getElementById('backup-msg').textContent = 'Could not read that file. Please select a valid Soroban Studio JSON backup.';
      }
    };
    reader.readAsText(file);
  }

  // ==================== WIRE EVENTS ====================
  function bindEvents() {
    // Primary nav tabs
    document.querySelectorAll('.nav-tab').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (btn.dataset.view === 'learn') {
          document.getElementById('lesson-player').classList.add('hidden');
          document.getElementById('curriculum-overview').classList.remove('hidden');
        }
        switchView(btn.dataset.view);
      });
    });

    document.getElementById('brand-home').addEventListener('click', (e) => {
      e.preventDefault();
      document.getElementById('lesson-player').classList.add('hidden');
      document.getElementById('curriculum-overview').classList.remove('hidden');
      switchView('learn');
    });

    document.querySelectorAll('[data-jump]').forEach((btn) => {
      btn.addEventListener('click', () => switchView(btn.dataset.jump));
    });

    // Continue hero CTA
    document.getElementById('btn-continue-lesson').addEventListener('click', (e) => {
      openLesson(e.currentTarget.dataset.lessonId || 'L1-1');
    });

    // Tier filter
    document.querySelectorAll('.filter-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeTierFilter = btn.dataset.tier;
        document.querySelectorAll('.filter-btn').forEach((b) => b.classList.toggle('active', b === btn));
        renderCurriculum();
      });
    });

    // Lesson player navigation
    document.getElementById('btn-back-curriculum').addEventListener('click', closeLesson);
    document.querySelectorAll('.phase-pill').forEach((btn) => {
      btn.addEventListener('click', () => setLessonPhase(btn.dataset.phase));
    });
    document.getElementById('btn-start-guided').addEventListener('click', () => setLessonPhase('guided'));

    // Guided controls
    document.getElementById('btn-guided-reset').addEventListener('click', () => loadGuidedStep());
    document.getElementById('btn-guided-demo').addEventListener('click', () => {
      const step = currentLesson.steps[guidedStepIndex];
      guidedSoroban.setValue(step.targetValue, false);
    });
    document.getElementById('btn-guided-next').addEventListener('click', () => {
      if (guidedStepIndex < currentLesson.steps.length - 1) {
        guidedStepIndex++;
        loadGuidedStep();
      } else {
        setLessonPhase('quiz');
      }
    });

    // Quiz controls
    document.getElementById('btn-quiz-check').addEventListener('click', checkQuizAnswer);
    document.getElementById('btn-quiz-hint').addEventListener('click', () => {
      const q = currentLesson.quiz[quizIndex];
      const fb = document.getElementById('quiz-feedback');
      fb.textContent = `Hint: ${q.hint}`;
      fb.className = 'quiz-feedback feedback-info';
    });
    document.getElementById('btn-quiz-next').addEventListener('click', () => {
      quizIndex++;
      loadQuizProblem();
    });
    document.getElementById('btn-retry-quiz').addEventListener('click', () => startQuizPhase());
    document.getElementById('btn-next-lesson').addEventListener('click', (e) => {
      if (e.currentTarget.dataset.nextId) openLesson(e.currentTarget.dataset.nextId);
    });

    // Practice Dojo
    document.getElementById('dojo-topic').addEventListener('change', generateDojoProblem);
    document.getElementById('dojo-difficulty').addEventListener('change', generateDojoProblem);
    document.getElementById('dojo-hide-digits').addEventListener('change', (e) => {
      if (dojoSoroban) dojoSoroban.setShowDigits(!e.target.checked);
    });
    document.getElementById('btn-dojo-new').addEventListener('click', generateDojoProblem);
    document.getElementById('btn-dojo-check').addEventListener('click', checkDojoAnswer);
    document.getElementById('btn-dojo-next').addEventListener('click', generateDojoProblem);
    document.getElementById('btn-dojo-hint').addEventListener('click', () => {
      if (!dojoProblem) return;
      const fb = document.getElementById('dojo-feedback');
      fb.textContent = `Formula Hint: ${dojoProblem.hint}`;
      fb.className = 'dojo-feedback feedback-info';
    });

    // Flash Anzan
    document.getElementById('btn-anzan-start').addEventListener('click', () => startAnzanSequence(false));
    document.getElementById('btn-anzan-replay').addEventListener('click', () => startAnzanSequence(true));
    document.getElementById('anzan-answer-form').addEventListener('submit', handleAnzanSubmit);

    // Sandbox
    document.getElementById('sandbox-rods').addEventListener('change', (e) => {
      if (sandboxSoroban) sandboxSoroban.setRodsCount(parseInt(e.target.value, 10));
    });
    document.getElementById('sandbox-show-digits').addEventListener('change', (e) => {
      if (sandboxSoroban) sandboxSoroban.setShowDigits(e.target.checked);
    });
    document.getElementById('sandbox-show-place').addEventListener('change', (e) => {
      if (sandboxSoroban) sandboxSoroban.setShowPlaces(e.target.checked);
    });
    document.getElementById('btn-sandbox-clear').addEventListener('click', () => {
      if (sandboxSoroban) {
        sandboxSoroban.reset(false);
        document.getElementById('sandbox-value').textContent = '0';
      }
    });
    document.getElementById('btn-sandbox-challenge').addEventListener('click', startSandboxChallenge);
    document.getElementById('btn-sandbox-end-challenge').addEventListener('click', () => {
      sandboxChallengeTarget = null;
      document.getElementById('sandbox-challenge-bar').classList.add('hidden');
    });
    document.querySelectorAll('.chip-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (!sandboxSoroban) return;
        const n = parseInt(btn.dataset.set, 10);
        sandboxSoroban.setValue(n, false);
      });
    });

    // Header utility buttons
    document.getElementById('btn-sound').addEventListener('click', () => {
      progress.soundEnabled = !progress.soundEnabled;
      applySoundUI();
      saveProgress();
      if (progress.soundEnabled) window.SorobanSound.playBeadClack(1);
    });
    document.getElementById('btn-formulas').addEventListener('click', () => openModal('modal-formulas'));
    document.getElementById('btn-backup').addEventListener('click', () => {
      document.getElementById('backup-msg').textContent = '';
      openModal('modal-backup');
    });

    // Modal close buttons & backdrop click
    document.querySelectorAll('.modal-close').forEach((btn) => {
      btn.addEventListener('click', () => closeModal(btn.dataset.close));
    });
    document.querySelectorAll('.modal-backdrop').forEach((bg) => {
      bg.addEventListener('click', (e) => {
        if (e.target === bg) bg.classList.add('hidden');
      });
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeModal('modal-formulas');
        closeModal('modal-backup');
      }
    });

    // Backup actions
    document.getElementById('btn-export-progress').addEventListener('click', exportProgressFile);
    document.getElementById('input-import-progress').addEventListener('change', (e) => {
      if (e.target.files && e.target.files[0]) importProgressFile(e.target.files[0]);
      e.target.value = '';
    });
    document.getElementById('btn-reset-progress').addEventListener('click', () => {
      if (window.confirm('Reset all completed lessons, drill stats, and Anzan records?')) {
        progress = { ...DEFAULT_STATE, completedLessons: {} };
        dojoStreak = 0;
        anzanStreak = 0;
        saveProgress();
        renderCurriculum();
        document.getElementById('backup-msg').textContent = 'All progress has been cleared.';
      }
    });
  }

  // ==================== BOOTSTRAP ====================
  document.addEventListener('DOMContentLoaded', () => {
    applySoundUI();
    bindEvents();
    renderCurriculum();
    updateGlobalStats();
  });
})();
