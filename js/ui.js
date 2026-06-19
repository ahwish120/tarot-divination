// ==========================================
// UI 渲染与 GSAP 动画
// ==========================================

// --- 星空背景 ---
function initStarCanvas() {
  const canvas = document.getElementById('stars-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const stars = [];
  const STAR_COUNT = 200;

  for (let i = 0; i < STAR_COUNT; i++) {
    stars.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 1.5 + 0.3,
      alpha: Math.random(),
      twinkleSpeed: Math.random() * 0.02 + 0.005,
      twinklePhase: Math.random() * Math.PI * 2
    });
  }

  function drawStars() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    stars.forEach(star => {
      star.alpha += star.twinkleSpeed;
      star.twinklePhase += star.twinkleSpeed;
      const alpha = 0.3 + Math.sin(star.twinklePhase) * 0.4;

      ctx.beginPath();
      ctx.arc(star.x, star.y, star.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(201, 169, 110, ${alpha})`;
      ctx.fill();

      // 较亮星星的发光效果
      if (star.r > 0.8 && Math.sin(star.twinklePhase) > 0.7) {
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.r * 2.5, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(201, 169, 110, ${alpha * 0.15})`;
        ctx.fill();
      }
    });

    requestAnimationFrame(drawStars);
  }

  drawStars();

  window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    stars.forEach(star => {
      star.x = Math.random() * canvas.width;
      star.y = Math.random() * canvas.height;
    });
  });
}

// --- 页面切换 ---
function switchPage(pageId) {
  // 检查是否已在目标页面
  const currentPage = document.querySelector('.page.active');
  const targetPage = document.getElementById('page-' + pageId);
  if (currentPage === targetPage) return;

  // 离开当前页
  if (currentPage) {
    gsap.to(currentPage, {
      opacity: 0,
      y: -20,
      scale: 0.97,
      duration: 0.4,
      ease: 'power2.in',
      onComplete: () => {
        currentPage.classList.remove('active');
        currentPage.style.opacity = '';
        currentPage.style.transform = '';
      }
    });
  }

  // 进入新页
  if (targetPage) {
    targetPage.classList.add('active');
    targetPage.scrollTop = 0;
    gsap.fromTo(targetPage,
      { opacity: 0, y: 30, scale: 0.98 },
      { opacity: 1, y: 0, scale: 1, duration: 0.6, ease: 'power2.out' }
    );
  }
}

// --- 渲染牌阵选择卡片 ---
function renderSpreadSelection() {
  const grid = document.getElementById('spread-grid');
  if (!grid) return;

  const spreadIcons = {
    single: '🔮',
    three: '⏳',
    celtic: '✝️',
    love: '💕',
    career: '💼'
  };

  grid.innerHTML = '';

  Object.values(SPREADS).forEach((spread, index) => {
    const card = document.createElement('div');
    card.className = 'spread-card';
    card.setAttribute('data-spread-id', spread.id);
    card.innerHTML = `
      <div class="spread-card-icon">${spreadIcons[spread.id] || '🃏'}</div>
      <div class="spread-card-name">${spread.name}</div>
      <div class="spread-card-count">${spread.cardCount} 张牌</div>
      <div class="spread-card-desc">${spread.description}</div>
    `;

    card.addEventListener('click', () => {
      tarotAudio.playCardFlip();
      onSpreadSelected(spread.id);
    });

    grid.appendChild(card);

    // GSAP 延迟入场动画
    gsap.fromTo(card,
      { opacity: 0, y: 40 },
      {
        opacity: 1,
        y: 0,
        duration: 0.5,
        delay: 0.1 + index * 0.1,
        ease: 'power2.out'
      }
    );
  });
}

// --- 洗牌动画 ---
function animateShuffle(onComplete) {
  const stack = document.getElementById('card-stack');
  const shuffleArea = document.getElementById('shuffle-area');
  if (!stack || !shuffleArea) return;

  // 创建多层牌堆叠效果
  stack.innerHTML = '';
  const layers = 8;
  for (let i = 0; i < layers; i++) {
    const cardEl = document.createElement('div');
    cardEl.className = 'stack-card';
    cardEl.style.cssText = `
      background: linear-gradient(135deg, #1a0a2e, #2d1b4e);
      border: 2px solid rgba(201,169,110,0.6);
      border-radius: 10px;
      box-shadow: 0 ${4 + i*1.5}px ${12 + i*2}px rgba(0,0,0,0.5);
    `;
    cardEl.innerHTML = `
      <div class="card-back-pattern">
        ${getCardBackSymbol()}
      </div>
    `;
    stack.appendChild(cardEl);
  }

  // GSAP 洗牌动画序列
  const tl = gsap.timeline({ onComplete });

  // 第一阶段：牌堆微动
  tl.to('.stack-card', {
    x: 'random(-10, 10)',
    y: 'random(-8, 8)',
    rotation: 'random(-5, 5)',
    duration: 0.3,
    stagger: 0.03,
    ease: 'power2.inOut'
  });

  // 第二阶段：牌堆散开
  tl.to('.stack-card', {
    x: (i) => (i - 3.5) * 45,
    y: 'random(-15, 15)',
    rotation: (i) => (i - 3.5) * 8,
    duration: 0.5,
    stagger: 0.02,
    ease: 'power2.inOut'
  });

  // 第三阶段：切牌效果（牌堆交换位置）
  tl.to('.stack-card', {
    x: (i) => (i < 4 ? (i - 1.5) * 50 + 80 : (i - 6.5) * 50 - 80),
    duration: 0.4,
    stagger: 0.02,
    ease: 'power2.inOut'
  });

  // 第四阶段：收拢
  tl.to('.stack-card', {
    x: 0,
    y: 0,
    rotation: 0,
    duration: 0.5,
    stagger: 0.03,
    ease: 'power2.in'
  });

  // 同时播放粒子效果
  createShuffleParticles(shuffleArea);

  // 播放洗牌音效
  tarotAudio.playShuffle();

  return tl;
}

// 洗牌粒子效果
function createShuffleParticles(container) {
  const particlesContainer = document.createElement('div');
  particlesContainer.className = 'shuffle-particles';
  particlesContainer.style.cssText = 'position:absolute;top:0;left:0;width:100%;height:100%;pointer-events:none;z-index:10;';

  const particleCount = 20;
  for (let i = 0; i < particleCount; i++) {
    const particle = document.createElement('div');
    particle.className = 'shuffle-particle';
    particle.style.cssText = `
      position: absolute;
      width: ${Math.random() * 3 + 1}px;
      height: ${Math.random() * 3 + 1}px;
      background: var(--gold);
      border-radius: 50%;
      opacity: 0;
      left: ${40 + Math.random() * 20}%;
      top: ${30 + Math.random() * 40}%;
    `;
    particlesContainer.appendChild(particle);

    gsap.to(particle, {
      x: 'random(-60, 60)',
      y: 'random(-80, 80)',
      opacity: 0,
      duration: 0.6 + Math.random() * 0.4,
      delay: Math.random() * 0.5,
      ease: 'power2.out'
    });
  }

  container.appendChild(particlesContainer);

  // 动画结束后清理
  setTimeout(() => {
    if (particlesContainer.parentNode) {
      particlesContainer.parentNode.removeChild(particlesContainer);
    }
  }, 1500);
}

// --- 渲染可抽取的牌 ---
function renderDrawCards(spreadCardCount) {
  const drawArea = document.getElementById('draw-area');
  const drawRow = document.getElementById('draw-cards-row');
  if (!drawArea || !drawRow) return;

  drawArea.style.display = 'block';
  drawRow.innerHTML = '';

  // 展示可选择的范围（牌阵所需张数的牌背）
  const displayCards = deck.peek(spreadCardCount * 3); // 展示3倍数量供选择

  const actualCount = Math.max(spreadCardCount, Math.min(spreadCardCount * 3, displayCards.length));

  for (let i = 0; i < actualCount; i++) {
    const cardEl = createPickableCard(i, spreadCardCount);
    drawRow.appendChild(cardEl);
  }

  // GSAP 入场动画
  gsap.fromTo(drawArea,
    { opacity: 0, y: 30 },
    { opacity: 1, y: 0, duration: 0.5, ease: 'power2.out' }
  );

  gsap.fromTo('.draw-cards-row .tarot-card',
    { opacity: 0, y: 50, scale: 0.5, rotation: 'random(-15, 15)' },
    {
      opacity: 1,
      y: 0,
      scale: 1,
      rotation: 0,
      duration: 0.6,
      stagger: 0.05,
      ease: 'back.out(1.4)'
    }
  );
}

function createPickableCard(index, maxPicks) {
  const cardEl = document.createElement('div');
  cardEl.className = 'tarot-card pickable';
  cardEl.setAttribute('data-index', index);

  // 背面
  const back = document.createElement('div');
  back.className = 'card-back';
  back.innerHTML = `
    <div class="card-back-pattern">
      ${getCardBackSymbol()}
    </div>
    <div class="light-sweep"></div>
  `;

  cardEl.appendChild(back);

  // 点击选择
  cardEl.addEventListener('click', () => {
    if (cardEl.classList.contains('picked')) return;

    tarotAudio.playCardFlip();
    cardEl.classList.add('picked');

    // 抽取动画
    gsap.to(cardEl, {
      y: -30,
      scale: 1.08,
      boxShadow: '0 0 30px rgba(201,169,110,0.6)',
      duration: 0.4,
      ease: 'power2.out',
      onComplete: () => {
        gsap.to(cardEl, {
          y: 0,
          scale: 1,
          duration: 0.3,
          ease: 'power2.in'
        });
      }
    });

    // 触发回调
    if (window._onCardPicked) {
      window._onCardPicked(index);
    }
  });

  return cardEl;
}

// --- 渲染结果页 ---
function renderReadingPage(reading) {
  const layout = document.getElementById('reading-layout');
  const summaryDiv = document.getElementById('reading-summary');
  const detailsDiv = document.getElementById('card-details-list');
  const spreadNameEl = document.getElementById('reading-spread-name');

  if (!layout || !summaryDiv || !detailsDiv) return;

  // 清空
  layout.innerHTML = '';
  summaryDiv.innerHTML = '';
  detailsDiv.innerHTML = '';

  // 设置牌阵名称
  if (spreadNameEl) spreadNameEl.textContent = reading.spreadName + ' · ' + new Date(reading.timestamp).toLocaleString('zh-CN');

  // 渲染牌阵
  renderSpreadCards(layout, reading.cards, reading.spreadId);

  // 渲染综合解读
  summaryDiv.innerHTML = renderOfflineReading(reading);

  // 渲染每张牌详情
  detailsDiv.innerHTML = renderCardDetails(reading);

  // GSAP 入场动画
  gsap.fromTo('.result-card',
    { opacity: 0, scale: 0.3, rotation: 'random(-30, 30)' },
    {
      opacity: 1,
      scale: 1,
      rotation: 0,
      duration: 0.8,
      stagger: 0.1,
      ease: 'back.out(1.7)',
      onStart: function() {
        // 每张牌翻牌时播放音效
        tarotAudio.playReveal();
      }
    }
  );

  // 重置 Tab 状态
  document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
  document.querySelector('[data-tab="summary"]')?.classList.add('active');
  document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
  document.getElementById('tab-summary')?.classList.add('active');

  // 更新 AI Tab 状态
  setupAITab();
}

// --- AI Tab 设置 ---
function setupAITab() {
  const aiSetup = document.getElementById('ai-setup');
  const aiResult = document.getElementById('ai-result');
  if (!aiSetup || !aiResult) return;

  if (hasApiKey()) {
    aiSetup.style.display = 'none';
    aiResult.style.display = 'block';
  } else {
    aiSetup.style.display = 'block';
    aiResult.style.display = 'none';
  }
}

// --- Tab 切换 ---
function initTabs() {
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const tabName = btn.getAttribute('data-tab');

      // 更新按钮状态
      btn.parentElement.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      // 更新内容
      btn.parentElement.parentElement.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
      document.getElementById('tab-' + tabName)?.classList.add('active');
    });
  });
}

// --- 历史记录渲染 ---
function renderHistory() {
  const list = document.getElementById('history-list');
  const empty = document.getElementById('history-empty');
  if (!list || !empty) return;

  const history = getHistory();

  if (history.length === 0) {
    list.style.display = 'none';
    empty.style.display = 'block';
    return;
  }

  list.style.display = 'flex';
  empty.style.display = 'none';
  list.innerHTML = '';

  history.forEach((entry, index) => {
    const item = document.createElement('div');
    item.className = 'history-item';
    item.innerHTML = `
      <div class="hi-info">
        <h3>${entry.spreadName}</h3>
        <div class="hi-date">${new Date(entry.timestamp).toLocaleString('zh-CN')}</div>
      </div>
      <div class="hi-arrow">→</div>
    `;

    item.addEventListener('click', () => {
      // 加载历史记录并跳转到解读页
      window._currentReading = entry;
      if (typeof AppState !== 'undefined') AppState.currentReading = entry;
      switchPage('reading');
      renderReadingPage(entry);
    });

    list.appendChild(item);

    gsap.fromTo(item,
      { opacity: 0, x: -30 },
      { opacity: 1, x: 0, duration: 0.4, delay: index * 0.05, ease: 'power2.out' }
    );
  });
}

// --- 历史记录存储 ---
function saveReadingToHistory(reading) {
  try {
    const history = getHistory();
    history.unshift({
      ...reading,
      savedAt: new Date().toISOString()
    });
    // 最多保留 50 条
    if (history.length > 50) history.length = 50;
    localStorage.setItem('tarot-history', JSON.stringify(history));
    return true;
  } catch(e) {
    return false;
  }
}

function getHistory() {
  try {
    return JSON.parse(localStorage.getItem('tarot-history') || '[]');
  } catch(e) {
    return [];
  }
}

// --- 设置面板 ---
function initSettingsPanel() {
  const panel = document.getElementById('settings-panel');
  const openBtn = document.getElementById('settings-btn');
  const closeBtn = document.getElementById('btn-close-settings');
  const apiKeyInput = document.getElementById('settings-api-key');
  const saveBtn = document.getElementById('btn-save-settings-key');

  if (openBtn) {
    openBtn.addEventListener('click', () => {
      if (apiKeyInput) apiKeyInput.value = getApiKey();
      if (panel) {
        panel.style.display = 'block';
        gsap.fromTo(panel, { opacity: 0, scale: 0.9 }, { opacity: 1, scale: 1, duration: 0.3 });
      }
    });
  }

  if (closeBtn) {
    closeBtn.addEventListener('click', () => {
      gsap.to(panel, {
        opacity: 0, scale: 0.9, duration: 0.2,
        onComplete: () => { if (panel) panel.style.display = 'none'; }
      });
    });
  }

  if (saveBtn && apiKeyInput) {
    saveBtn.addEventListener('click', () => {
      saveApiKey(apiKeyInput.value);
      setupAITab();
      showToast('✅ API Key 已保存');
    });
  }
}

// --- Toast 消息 ---
function showToast(message) {
  const toast = document.createElement('div');
  toast.className = 'save-success show';
  toast.textContent = message;
  document.body.appendChild(toast);

  setTimeout(() => {
    if (toast.parentNode) toast.parentNode.removeChild(toast);
  }, 2000);
}

// --- 按钮涟漪效果 ---
function addRippleEffect(button) {
  button.addEventListener('click', function(e) {
    const ripple = document.createElement('span');
    ripple.className = 'btn-ripple';
    const rect = this.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    ripple.style.width = ripple.style.height = size + 'px';
    ripple.style.left = (e.clientX - rect.left - size / 2) + 'px';
    ripple.style.top = (e.clientY - rect.top - size / 2) + 'px';
    this.appendChild(ripple);
    setTimeout(() => ripple.remove(), 800);
  });
}

// --- 初始化所有 UI ---
function initUI() {
  initStarCanvas();
  initTabs();
  initSettingsPanel();

  // 为所有主要按钮添加涟漪效果
  document.querySelectorAll('.btn-primary').forEach(addRippleEffect);

  // 初始化牌阵选择界面
  renderSpreadSelection();

  // TS 全局回调占位
  window._onCardPicked = null;
  window._currentReading = null;
}
