// 期末冲刺大作战 · 主交互与游戏引擎
(function () {
  const STORAGE_KEY = 'g5_up_qimo_sprint_v1';

  const RANKS = [
    { min: 0, name: '冲刺新星' },
    { min: 150, name: '计算能手' },
    { min: 400, name: '方程达人' },
    { min: 800, name: '几何大师' },
    { min: 1300, name: '期末学霸' },
    { min: 2000, name: '满分状元' }
  ];

  function defaultState() {
    const unitProgress = {};
    window.UNITS.forEach(u => {
      unitProgress[u.id] = { stars: 0, bestAcc: 0, runs: 0 };
    });
    return {
      xp: 0,
      totalSolved: 0,
      totalCorrect: 0,
      bestStreak: 0,
      unitProgress,
      mockHistory: [],
      mistakes: [],
      soundOn: true
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      const parsed = JSON.parse(raw);
      const base = defaultState();
      return {
        ...base,
        ...parsed,
        unitProgress: { ...base.unitProgress, ...(parsed.unitProgress || {}) }
      };
    } catch {
      return defaultState();
    }
  }

  let state = loadState();
  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {}
  }

  // 当前答题会话
  let session = null;
  let mockMinutes = 15;
  let pendingModalUnitId = null;

  const $ = id => document.getElementById(id);

  function getUnit(unitId) {
    return window.UNITS.find(u => u.id === unitId) || window.UNITS[0];
  }

  function getRank(xp) {
    let cur = RANKS[0].name;
    for (const r of RANKS) {
      if (xp >= r.min) cur = r.name;
    }
    return cur;
  }

  function formatDuration(sec) {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  }

  function launchConfetti(count = 36) {
    const layer = $('confetti-layer');
    const colors = ['#4F46E5', '#F59E0B', '#10B981', '#EC4899', '#0EA5E9'];
    for (let i = 0; i < count; i++) {
      const el = document.createElement('div');
      el.className = 'confetti-piece';
      el.style.left = `${Math.random() * 100}%`;
      el.style.background = colors[i % colors.length];
      el.style.animationDelay = `${Math.random() * 0.4}s`;
      layer.appendChild(el);
      setTimeout(() => el.remove(), 2100);
    }
  }

  // ==========================================
  // 视图切换与顶部刷新
  // ==========================================
  function switchView(viewName) {
    document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
    const target = $(`view-${viewName}`);
    if (target) target.classList.add('active');

    const isQuizOrResult = viewName === 'quiz' || viewName === 'result';
    $('main-nav').classList.toggle('hidden', isQuizOrResult);

    document.querySelectorAll('.nav-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.view === viewName);
    });

    if (viewName === 'map') renderMap();
    if (viewName === 'mock') renderMockHistory();
    if (viewName === 'guide') renderGuide();
    if (viewName === 'mistakes') renderMistakes();
    updateTopbar();
  }

  function updateTopbar() {
    const totalStars = Object.values(state.unitProgress).reduce((s, p) => s + (p.stars || 0), 0);
    $('ui-rank').textContent = getRank(state.xp);
    $('ui-stars').textContent = totalStars;
    $('ui-xp').textContent = state.xp;
    $('btn-sound').textContent = state.soundOn ? '🔊' : '🔇';
    window.SoundFX.setEnabled(state.soundOn);

    const badge = $('ui-mistake-badge');
    if (state.mistakes.length > 0) {
      badge.textContent = state.mistakes.length;
      badge.classList.remove('hidden');
    } else {
      badge.classList.add('hidden');
    }

    $('stat-total-q').textContent = state.totalSolved;
    const acc = state.totalSolved ? Math.round((state.totalCorrect / state.totalSolved) * 100) : 0;
    $('stat-acc').textContent = `${acc}%`;
    $('stat-streak').textContent = state.bestStreak;
    const bestMock = state.mockHistory.length
      ? Math.max(...state.mockHistory.map(h => h.score)) + '分'
      : '--';
    $('stat-best-mock').textContent = bestMock;
  }

  // ==========================================
  // 渲染：七大单元地图
  // ==========================================
  function renderMap() {
    const grid = $('units-grid');
    grid.innerHTML = '';
    window.UNITS.forEach(u => {
      const prog = state.unitProgress[u.id] || { stars: 0, bestAcc: 0, runs: 0 };
      const starStr = '⭐'.repeat(prog.stars) + '☆'.repeat(3 - prog.stars);
      const card = document.createElement('div');
      card.className = 'unit-card';
      card.innerHTML = `
        <div class="unit-top">
          <div class="unit-id-wrap">
            <div class="unit-icon" style="background:${u.bg};color:${u.color}">${u.icon}</div>
            <div class="unit-title-group">
              <h4>第 ${u.num} 单元 · ${u.name}</h4>
              <span>期末权重约 ${u.weight}% · 已练 ${prog.runs} 次</span>
            </div>
          </div>
          <div class="unit-stars" title="已获 ${prog.stars}/3 星">${starStr}</div>
        </div>
        <p class="unit-desc">${u.desc}</p>
        <div class="unit-progress">
          <span>掌握度</span>
          <div class="bar-track">
            <div class="bar-fill" style="width:${prog.bestAcc}%;background:${u.color}"></div>
          </div>
          <strong>${prog.bestAcc}%</strong>
        </div>
        <div class="unit-actions">
          <button class="btn btn-ghost btn-sm" data-action="cheatsheet" data-unit="${u.id}">📖 知识点</button>
          <button class="btn btn-primary btn-sm" data-action="play" data-unit="${u.id}">🚀 开始闯关</button>
        </div>
      `;
      grid.appendChild(card);
    });
  }

  // ==========================================
  // 渲染：考前宝典 & 单元速记弹窗
  // ==========================================
  function buildUnitKnowledgeHTML(u) {
    const kpHtml = u.keyPoints.map(k => `<li>${k}</li>`).join('');
    const trapHtml = u.traps.map(t => `<div>⚠️ ${t}</div>`).join('');
    return `
      <ul class="guide-ul">${kpHtml}</ul>
      <div class="guide-traps"><strong>期末避坑提醒：</strong>${trapHtml}</div>
    `;
  }

  function renderGuide() {
    const box = $('guide-list');
    box.innerHTML = '';
    window.UNITS.forEach(u => {
      const card = document.createElement('div');
      card.className = 'guide-card';
      card.innerHTML = `
        <div class="guide-head">
          <h4><span>${u.icon}</span> 第 ${u.num} 单元：${u.name}</h4>
          <button class="btn btn-outline btn-xs" data-guide-play="${u.id}">去刷题 →</button>
        </div>
        ${buildUnitKnowledgeHTML(u)}
      `;
      box.appendChild(card);
    });
  }

  function openKnowledgeModal(unitId) {
    const u = getUnit(unitId);
    pendingModalUnitId = unitId;
    $('mk-title').textContent = `${u.icon} 第 ${u.num} 单元：${u.name} · 考前速记卡`;
    $('mk-body').innerHTML = buildUnitKnowledgeHTML(u);
    $('modal-knowledge').classList.remove('hidden');
  }

  function closeKnowledgeModal() {
    $('modal-knowledge').classList.add('hidden');
    pendingModalUnitId = null;
  }

  // ==========================================
  // 渲染：模拟考历史 & 错题本
  // ==========================================
  function renderMockHistory() {
    const list = $('mock-history-list');
    if (!state.mockHistory.length) {
      list.innerHTML = '暂无模考记录，快来完成你的第一套期末模拟卷吧！';
      return;
    }
    list.innerHTML = state.mockHistory.slice(0, 6).map(h => `
      <div class="history-row">
        <span>📅 ${h.date}</span>
        <span>答对 ${h.correct}/${h.total} 题 · 用时 ${formatDuration(h.elapsed)}</span>
        <strong style="color:${h.score >= 90 ? '#10B981' : h.score >= 75 ? '#4F46E5' : '#EF4444'}">${h.score} 分</strong>
      </div>
    `).join('');
  }

  function renderMistakes() {
    const box = $('mistakes-container');
    $('btn-retry-mistakes').disabled = state.mistakes.length === 0;
    if (!state.mistakes.length) {
      box.innerHTML = `
        <div class="empty-state">
          <div style="font-size:40px;margin-bottom:8px">🎉</div>
          <strong>太棒了！错题本目前空空如也！</strong>
          <p>做错的题目会自动收集到这里，方便期末考前集中消灭。</p>
        </div>
      `;
      return;
    }
    box.innerHTML = state.mistakes.map((m, idx) => {
      const u = getUnit(m.unitId);
      return `
        <div class="mistake-item">
          <div class="mistake-meta">
            <span class="q-unit-badge">${u.icon} ${u.shortName}</span>
            <span class="q-tag-badge">${m.tag}</span>
            <button class="btn btn-ghost btn-xs" style="margin-left:auto" data-del-mistake="${idx}">移出</button>
          </div>
          <div class="mistake-q">${m.prompt}</div>
          <div class="mistake-ans">
            <span class="ans-wrong">我的误答：${m.userAnswer}</span>
            <span class="ans-right">正确答案：${m.answerText}</span>
          </div>
          <div class="mistake-exp">💡 名师解析：${m.explanation}</div>
        </div>
      `;
    }).join('');
  }

  // ==========================================
  // 答题核心引擎
  // ==========================================
  function stopTimer() {
    if (session && session.timerId) {
      clearInterval(session.timerId);
      session.timerId = null;
    }
  }

  function startSession(mode, opts = {}) {
    stopTimer();
    let questions = [];
    let title = '';

    if (mode === 'unit') {
      const u = getUnit(opts.unitId);
      title = `第 ${u.num} 单元：${u.name}`;
      questions = window.QuestionBank.generateUnitQuiz(u.id, 8);
    } else if (mode === 'traps') {
      title = '🎯 期末高频易错狙击战';
      questions = window.QuestionBank.generateTrapQuiz(10);
    } else if (mode === 'mock') {
      title = '🏆 五年级上册 · 期末全真模拟考';
      questions = window.QuestionBank.generateMockExam();
    } else if (mode === 'mistakes') {
      title = '📕 错题消灭战';
      questions = state.mistakes.map(m => ({ ...m, _isMistakeRetry: true }));
      if (!questions.length) return;
    }

    session = {
      mode,
      unitId: opts.unitId || null,
      title,
      questions,
      index: 0,
      correctCount: 0,
      scorePoints: 0,
      earnedXp: 0,
      streak: 0,
      answered: false,
      startTime: Date.now(),
      remainingSec: mode === 'mock' && mockMinutes > 0 ? mockMinutes * 60 : null,
      timerId: null,
      unitBreakdown: {} // unitId -> { total, correct }
    };

    $('quiz-mode-name').textContent = title;
    const timerChip = $('quiz-timer');
    if (session.remainingSec !== null) {
      timerChip.classList.remove('hidden');
      timerChip.textContent = formatDuration(session.remainingSec);
      session.timerId = setInterval(() => {
        session.remainingSec--;
        timerChip.textContent = formatDuration(Math.max(0, session.remainingSec));
        if (session.remainingSec <= 0) {
          stopTimer();
          finishSession(true);
        }
      }, 1000);
    } else {
      timerChip.classList.add('hidden');
    }

    clearScratchpad();
    switchView('quiz');
    renderCurrentQuestion();
  }

  function renderCurrentQuestion() {
    const q = session.questions[session.index];
    const total = session.questions.length;
    session.answered = false;

    $('quiz-counter').textContent = `${session.index + 1} / ${total}`;
    $('quiz-progress-fill').style.width = `${(session.index / total) * 100}%`;

    const comboEl = $('quiz-combo');
    if (session.streak >= 2) {
      comboEl.textContent = `🔥 连对 x${session.streak}`;
      comboEl.classList.remove('hidden');
    } else {
      comboEl.classList.add('hidden');
    }

    const u = getUnit(q.unitId);
    $('q-unit-badge').textContent = `${u.icon} ${u.shortName}`;
    $('q-tag-badge').textContent = q.tag || '综合考点';
    $('q-trap-badge').classList.toggle('hidden', !q.isTrap);

    const ptsEl = $('q-pts-badge');
    if (session.mode === 'mock' && q.points) {
      ptsEl.textContent = `本题 ${q.points} 分`;
      ptsEl.classList.remove('hidden');
    } else {
      ptsEl.classList.add('hidden');
    }

    $('q-prompt').textContent = q.prompt;

    const vis = $('q-visual');
    if (q.visual) {
      vis.innerHTML = q.visual;
      vis.classList.remove('hidden');
    } else {
      vis.innerHTML = '';
      vis.classList.add('hidden');
    }

    $('q-feedback').classList.add('hidden');

    const optBox = $('q-options');
    const inpBox = $('q-input-box');
    const letters = ['A', 'B', 'C', 'D'];

    if (q.type === 'input') {
      optBox.classList.add('hidden');
      inpBox.classList.remove('hidden');
      $('q-input-label').textContent = q.inputLabel || '答案 = ';
      const field = $('q-input-field');
      field.value = '';
      field.disabled = false;
      $('btn-submit-input').disabled = false;
      setTimeout(() => field.focus(), 50);
    } else {
      inpBox.classList.add('hidden');
      optBox.classList.remove('hidden');
      optBox.innerHTML = '';
      q.options.forEach((optText, idx) => {
        const btn = document.createElement('button');
        btn.className = 'opt-btn';
        btn.dataset.idx = idx;
        btn.innerHTML = `<span class="opt-key">${letters[idx]}</span><span>${optText}</span>`;
        btn.addEventListener('click', () => handleChoiceAnswer(idx));
        optBox.appendChild(btn);
      });
    }
  }

  function handleChoiceAnswer(selectedIdx) {
    if (session.answered) return;
    const q = session.questions[session.index];
    const isCorrect = selectedIdx === q.answerIndex;
    const userAnswer = q.options[selectedIdx];

    document.querySelectorAll('.opt-btn').forEach((btn, idx) => {
      btn.disabled = true;
      if (idx === q.answerIndex) btn.classList.add('correct');
      else if (idx === selectedIdx && !isCorrect) btn.classList.add('wrong');
    });

    recordAnswer(q, isCorrect, userAnswer);
  }

  function handleInputAnswer() {
    if (session.answered) return;
    const field = $('q-input-field');
    const raw = field.value.trim();
    if (!raw) {
      field.focus();
      return;
    }
    const q = session.questions[session.index];
    const numUser = parseFloat(raw);
    const numAns = parseFloat(q.answerText);
    const isCorrect = (!isNaN(numUser) && !isNaN(numAns) && Math.abs(numUser - numAns) < 1e-6) || raw === q.answerText;

    field.disabled = true;
    $('btn-submit-input').disabled = true;
    recordAnswer(q, isCorrect, raw);
  }

  function recordAnswer(q, isCorrect, userAnswer) {
    session.answered = true;
    state.totalSolved++;

    if (!session.unitBreakdown[q.unitId]) {
      session.unitBreakdown[q.unitId] = { total: 0, correct: 0 };
    }
    session.unitBreakdown[q.unitId].total++;

    let gainedXp = 0;
    if (isCorrect) {
      session.correctCount++;
      session.streak++;
      state.totalCorrect++;
      if (session.streak > state.bestStreak) state.bestStreak = session.streak;
      session.unitBreakdown[q.unitId].correct++;
      if (q.points) session.scorePoints += q.points;

      gainedXp = 10 + Math.min(session.streak - 1, 5) * 3;
      session.earnedXp += gainedXp;
      state.xp += gainedXp;
      window.SoundFX.correct(session.streak);

      // 如果是在错题本重练做对了，将其从错题本消灭
      if (q._isMistakeRetry) {
        const mIdx = state.mistakes.findIndex(m => m.prompt === q.prompt);
        if (mIdx !== -1) state.mistakes.splice(mIdx, 1);
      }
    } else {
      session.streak = 0;
      window.SoundFX.wrong();
      // 记录到错题本（去重）
      const exists = state.mistakes.some(m => m.prompt === q.prompt);
      if (!exists) {
        state.mistakes.unshift({
          unitId: q.unitId,
          tag: q.tag,
          type: q.type,
          prompt: q.prompt,
          visual: q.visual || '',
          options: q.options || null,
          answerIndex: q.answerIndex,
          answerText: q.answerText,
          inputLabel: q.inputLabel || '',
          explanation: q.explanation,
          userAnswer
        });
        if (state.mistakes.length > 50) state.mistakes.pop();
      }
    }

    saveState();
    updateTopbar();

    // 展示反馈区
    const fb = $('q-feedback');
    fb.className = `feedback-box ${isCorrect ? 'ok' : 'bad'}`;
    fb.classList.remove('hidden');
    $('fb-title').textContent = isCorrect
      ? (session.streak >= 3 ? `🔥 太棒了！连对 ${session.streak} 题！` : '✅ 回答正确！')
      : `❌ 差一点！正确答案是：${q.answerText}`;
    $('fb-xp').textContent = isCorrect ? `+${gainedXp} 积分` : '已收入错题本';
    $('fb-explain').textContent = `💡 解析：${q.explanation}`;
    $('btn-next-q').textContent =
      session.index === session.questions.length - 1 ? '查看冲刺成绩单 🏆' : '下一题 →';
  }

  function nextQuestion() {
    if (!session || !session.answered) return;
    window.SoundFX.click();
    if (session.index < session.questions.length - 1) {
      session.index++;
      clearScratchpad();
      renderCurrentQuestion();
    } else {
      finishSession(false);
    }
  }

  function finishSession(timeOut = false) {
    stopTimer();
    const elapsed = Math.max(1, Math.round((Date.now() - session.startTime) / 1000));
    const total = session.questions.length;
    const acc = Math.round((session.correctCount / total) * 100);

    let stars = 0;
    if (acc === 100) stars = 3;
    else if (acc >= 75) stars = 2;
    else if (acc >= 50) stars = 1;

    // 单元进度更新
    if (session.mode === 'unit' && session.unitId) {
      const p = state.unitProgress[session.unitId];
      p.runs = (p.runs || 0) + 1;
      if (stars > p.stars) p.stars = stars;
      if (acc > p.bestAcc) p.bestAcc = acc;
    }

    // 模拟考记录
    if (session.mode === 'mock') {
      const now = new Date();
      const dateStr = `${now.getMonth() + 1}月${now.getDate()}日 ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
      state.mockHistory.unshift({
        date: dateStr,
        score: session.scorePoints,
        correct: session.correctCount,
        total,
        elapsed
      });
      if (state.mockHistory.length > 15) state.mockHistory.pop();
    }

    saveState();
    updateTopbar();

    // 填充结算界面
    $('res-stars').textContent = stars > 0 ? '⭐'.repeat(stars) + '☆'.repeat(3 - stars) : '💪';
    if (session.mode === 'mock') {
      const s = session.scorePoints;
      $('res-title').textContent = timeOut
        ? `考试时间到！模拟考成绩：${s} 分`
        : s >= 90 ? `太厉害了！期末模考 ${s} 分（优秀）！`
        : s >= 75 ? `表现不错！期末模考 ${s} 分（良好）`
        : `模考 ${s} 分，抓住薄弱单元再冲一波！`;
      $('res-subtitle').textContent = '下面是你在七大单元中的真实表现诊断：';
      $('res-score').textContent = `${s}分`;
      $('res-score-lbl').textContent = '模考总分';
    } else {
      $('res-title').textContent = acc === 100
        ? '完美通关！满分冲刺！🎉'
        : acc >= 75 ? '闯关成功！继续保持！'
        : '已完成本轮练习，去看看错题解析吧！';
      $('res-subtitle').textContent = session.title;
      $('res-score').textContent = `${acc}%`;
      $('res-score-lbl').textContent = '本轮正确率';
    }

    $('res-correct').textContent = `${session.correctCount}/${total}`;
    $('res-xp').textContent = `+${session.earnedXp}`;
    $('res-time').textContent = formatDuration(elapsed);

    // 薄弱单元诊断（多单元模式展示）
    const unitIds = Object.keys(session.unitBreakdown);
    const diagBox = $('res-diagnosis');
    const weakBtn = $('btn-res-weak');
    if (unitIds.length > 1) {
      diagBox.classList.remove('hidden');
      let weakestId = null;
      let weakestRate = 101;
      $('res-unit-bars').innerHTML = unitIds.map(uid => {
        const u = getUnit(uid);
        const stat = session.unitBreakdown[uid];
        const rate = Math.round((stat.correct / stat.total) * 100);
        if (rate < weakestRate) {
          weakestRate = rate;
          weakestId = uid;
        }
        const color = rate >= 80 ? '#10B981' : rate >= 50 ? '#F59E0B' : '#EF4444';
        return `
          <div class="diag-row">
            <span>${u.icon} ${u.shortName}</span>
            <div class="bar-track"><div class="bar-fill" style="width:${rate}%;background:${color}"></div></div>
            <span style="text-align:right;color:${color}">${stat.correct}/${stat.total}</span>
          </div>
        `;
      }).join('');

      if (weakestId && weakestRate < 100) {
        const wu = getUnit(weakestId);
        weakBtn.textContent = `🎯 强化薄弱项：${wu.shortName}`;
        weakBtn.dataset.weakUnit = weakestId;
        weakBtn.classList.remove('hidden');
      } else {
        weakBtn.classList.add('hidden');
      }
    } else {
      diagBox.classList.add('hidden');
      weakBtn.classList.add('hidden');
    }

    if (stars >= 2 || (session.mode === 'mock' && session.scorePoints >= 85)) {
      window.SoundFX.victory();
      launchConfetti(45);
    }

    switchView('result');
  }

  // ==========================================
  // 演草纸 Canvas 实现
  // ==========================================
  let scratchColor = '#1E293B';
  let drawing = false;
  let scratchCtx = null;

  function initScratchpad() {
    const canvas = $('scratch-canvas');
    scratchCtx = canvas.getContext('2d');
    scratchCtx.lineCap = 'round';
    scratchCtx.lineJoin = 'round';
    scratchCtx.lineWidth = 2.6;

    function getPos(e) {
      const rect = canvas.getBoundingClientRect();
      const scaleX = canvas.width / rect.width;
      const scaleY = canvas.height / rect.height;
      const clientX = e.touches ? e.touches[0].clientX : e.clientX;
      const clientY = e.touches ? e.touches[0].clientY : e.clientY;
      return {
        x: (clientX - rect.left) * scaleX,
        y: (clientY - rect.top) * scaleY
      };
    }

    function startDraw(e) {
      e.preventDefault();
      drawing = true;
      const pos = getPos(e);
      scratchCtx.strokeStyle = scratchColor;
      scratchCtx.beginPath();
      scratchCtx.moveTo(pos.x, pos.y);
    }

    function moveDraw(e) {
      if (!drawing) return;
      e.preventDefault();
      const pos = getPos(e);
      scratchCtx.lineTo(pos.x, pos.y);
      scratchCtx.stroke();
    }

    function endDraw() {
      drawing = false;
    }

    canvas.addEventListener('mousedown', startDraw);
    canvas.addEventListener('mousemove', moveDraw);
    window.addEventListener('mouseup', endDraw);
    canvas.addEventListener('touchstart', startDraw, { passive: false });
    canvas.addEventListener('touchmove', moveDraw, { passive: false });
    window.addEventListener('touchend', endDraw);

    document.querySelectorAll('.color-dot').forEach(dot => {
      dot.addEventListener('click', () => {
        document.querySelectorAll('.color-dot').forEach(d => d.classList.remove('active'));
        dot.classList.add('active');
        scratchColor = dot.dataset.color;
      });
    });

    $('btn-clear-scratch').addEventListener('click', clearScratchpad);
  }

  function clearScratchpad() {
    const canvas = $('scratch-canvas');
    if (scratchCtx && canvas) {
      scratchCtx.clearRect(0, 0, canvas.width, canvas.height);
    }
  }

  // ==========================================
  // 事件绑定
  // ==========================================
  function bindEvents() {
    $('btn-home').addEventListener('click', () => {
      stopTimer();
      switchView('map');
    });

    $('btn-sound').addEventListener('click', () => {
      state.soundOn = window.SoundFX.toggle();
      saveState();
      updateTopbar();
    });

    document.querySelectorAll('.nav-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        window.SoundFX.click();
        switchView(btn.dataset.view);
      });
    });

    // 单元地图卡片按钮事件委托
    $('units-grid').addEventListener('click', e => {
      const btn = e.target.closest('button[data-action]');
      if (!btn) return;
      window.SoundFX.click();
      const unitId = btn.dataset.unit;
      if (btn.dataset.action === 'cheatsheet') {
        openKnowledgeModal(unitId);
      } else if (btn.dataset.action === 'play') {
        startSession('unit', { unitId });
      }
    });

    // 考前宝典去刷题
    $('guide-list').addEventListener('click', e => {
      const btn = e.target.closest('button[data-guide-play]');
      if (!btn) return;
      window.SoundFX.click();
      startSession('unit', { unitId: btn.dataset.guidePlay });
    });

    // Hero 快捷按钮
    $('btn-continue').addEventListener('click', () => {
      window.SoundFX.click();
      const nextUnit = window.UNITS.find(u => (state.unitProgress[u.id]?.stars || 0) < 3) || window.UNITS[0];
      startSession('unit', { unitId: nextUnit.id });
    });

    $('btn-quick-mock').addEventListener('click', () => {
      window.SoundFX.click();
      switchView('mock');
    });

    // 易错狙击
    $('btn-start-traps').addEventListener('click', () => {
      window.SoundFX.click();
      startSession('traps');
    });

    // 模拟考时间选择 & 开考
    $('mock-time-group').addEventListener('click', e => {
      const btn = e.target.closest('.seg-btn');
      if (!btn) return;
      window.SoundFX.click();
      document.querySelectorAll('#mock-time-group .seg-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      mockMinutes = Number(btn.dataset.min);
    });

    $('btn-start-mock').addEventListener('click', () => {
      window.SoundFX.click();
      startSession('mock');
    });

    // 错题本操作
    $('btn-retry-mistakes').addEventListener('click', () => {
      if (!state.mistakes.length) return;
      window.SoundFX.click();
      startSession('mistakes');
    });

    $('btn-clear-mistakes').addEventListener('click', () => {
      if (!state.mistakes.length) return;
      if (confirm('确定要清空所有错题吗？建议先重练消灭它们哦！')) {
        state.mistakes = [];
        saveState();
        renderMistakes();
        updateTopbar();
      }
    });

    $('mistakes-container').addEventListener('click', e => {
      const btn = e.target.closest('button[data-del-mistake]');
      if (!btn) return;
      const idx = Number(btn.dataset.delMistake);
      state.mistakes.splice(idx, 1);
      saveState();
      renderMistakes();
      updateTopbar();
    });

    // 答题区按钮
    $('btn-quit-quiz').addEventListener('click', () => {
      if (confirm('确定要退出当前答题吗？')) {
        stopTimer();
        switchView('map');
      }
    });

    $('btn-toggle-scratch').addEventListener('click', () => {
      window.SoundFX.click();
      const panel = $('scratch-panel');
      const ws = $('quiz-workspace');
      const willShow = panel.classList.contains('hidden');
      panel.classList.toggle('hidden', !willShow);
      ws.classList.toggle('with-scratch', willShow);
    });

    $('btn-submit-input').addEventListener('click', handleInputAnswer);
    $('q-input-field').addEventListener('keydown', e => {
      if (e.key === 'Enter') handleInputAnswer();
    });
    $('btn-next-q').addEventListener('click', nextQuestion);

    // 键盘快捷键（1-4选答案，Enter下一题）
    window.addEventListener('keydown', e => {
      if (!$('view-quiz').classList.contains('active') || !session) return;
      if (document.activeElement === $('q-input-field')) return;
      if (!session.answered && ['1', '2', '3', '4'].includes(e.key)) {
        const idx = Number(e.key) - 1;
        const btns = document.querySelectorAll('.opt-btn');
        if (btns[idx]) handleChoiceAnswer(idx);
      } else if (session.answered && e.key === 'Enter') {
        nextQuestion();
      }
    });

    // 结算页按钮
    $('btn-res-retry').addEventListener('click', () => {
      window.SoundFX.click();
      if (!session) return switchView('map');
      startSession(session.mode, { unitId: session.unitId });
    });

    $('btn-res-weak').addEventListener('click', e => {
      const uid = e.currentTarget.dataset.weakUnit;
      if (uid) {
        window.SoundFX.click();
        startSession('unit', { unitId: uid });
      }
    });

    $('btn-res-home').addEventListener('click', () => {
      window.SoundFX.click();
      switchView('map');
    });

    // 知识点弹窗
    $('mk-close').addEventListener('click', closeKnowledgeModal);
    $('mk-cancel').addEventListener('click', closeKnowledgeModal);
    $('mk-start').addEventListener('click', () => {
      const uid = pendingModalUnitId;
      closeKnowledgeModal();
      if (uid) startSession('unit', { unitId: uid });
    });
    $('modal-knowledge').addEventListener('click', e => {
      if (e.target === $('modal-knowledge')) closeKnowledgeModal();
    });

    // 重置全部记录
    $('btn-reset-all').addEventListener('click', () => {
      if (confirm('确定要重置所有星级、积分、模考记录和错题本吗？')) {
        state = defaultState();
        saveState();
        switchView('map');
      }
    });
  }

  // 安卓物理返回键桥接（供 Android WebView MainActivity 调用）
  window.handleAndroidBack = function () {
    if (!$('modal-knowledge').classList.contains('hidden')) {
      closeKnowledgeModal();
      return true;
    }
    if ($('view-quiz').classList.contains('active')) {
      if (confirm('确定要退出当前答题吗？')) {
        stopTimer();
        switchView('map');
      }
      return true;
    }
    if ($('view-result').classList.contains('active')) {
      switchView('map');
      return true;
    }
    if (!$('view-map').classList.contains('active')) {
      switchView('map');
      return true;
    }
    return false;
  };

  // 注册离线 Service Worker（PWA 模式支持断网使用）
  if ('serviceWorker' in navigator && /^https?:/.test(location.protocol)) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    });
  }

  // 初始化
  initScratchpad();
  bindEvents();
  switchView('map');
})();
