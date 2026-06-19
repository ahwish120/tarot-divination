// ==========================================
// 塔罗占卜 - 应用入口
// ==========================================

// --- 应用状态 ---
const AppState = {
  currentPage: 'home',
  selectedSpread: null,
  drawnCards: [],
  currentReading: null,
  pickedCount: 0,
  isShuffling: false
};

// --- 全局回调（供 ui.js 调用） ---
window._onCardPicked = null;

// --- 初始化 ---
document.addEventListener('DOMContentLoaded', () => {
  initUI();
  initAudio();
  bindEvents();
  loadInitialPage();
});

// --- 音频初始化 ---
function initAudio() {
  // 任何用户交互时初始化音频上下文
  const initOnInteraction = () => {
    tarotAudio.init();
    if (!tarotAudio.muted) {
      tarotAudio.startBGM();
    }
    document.removeEventListener('click', initOnInteraction);
    document.removeEventListener('touchstart', initOnInteraction);
  };
  document.addEventListener('click', initOnInteraction, { once: false });
  document.addEventListener('touchstart', initOnInteraction, { once: false });

  // 音频控制按钮
  const bgmToggle = document.getElementById('bgm-toggle');
  const volumeSlider = document.getElementById('volume-slider');

  if (bgmToggle) {
    updateBGMButton();
    bgmToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      const muted = tarotAudio.toggleMute();
      updateBGMButton();
    });
  }

  if (volumeSlider) {
    volumeSlider.value = tarotAudio.volume * 100;
    volumeSlider.addEventListener('input', (e) => {
      tarotAudio.setVolume(e.target.value / 100);
    });
    volumeSlider.addEventListener('click', (e) => e.stopPropagation());
  }
}

function updateBGMButton() {
  const bgmToggle = document.getElementById('bgm-toggle');
  if (!bgmToggle) return;

  if (tarotAudio.muted) {
    bgmToggle.classList.add('muted');
    bgmToggle.querySelector('.icon').textContent = '🔇';
  } else {
    bgmToggle.classList.remove('muted');
    bgmToggle.querySelector('.icon').textContent = '🎵';
  }
}

// --- 页面加载 ---
function loadInitialPage() {
  switchPage('home');

  // 首页入场动画
  gsap.fromTo('.home-content > *',
    { opacity: 0, y: 30 },
    { opacity: 1, y: 0, duration: 0.6, stagger: 0.15, ease: 'power2.out' }
  );
}

// --- 事件绑定 ---
function bindEvents() {
  // 首页：开始占卜按钮
  document.getElementById('btn-start')?.addEventListener('click', () => {
    tarotAudio.playCardFlip();
    switchPage('spread-select');
    renderSpreadSelection();
  });

  // 首页：查看历史
  document.getElementById('btn-history-home')?.addEventListener('click', () => {
    tarotAudio.playCardFlip();
    switchPage('history');
    renderHistory();
  });

  // 牌阵选择页：返回首页
  document.getElementById('btn-back-home')?.addEventListener('click', () => {
    switchPage('home');
  });

  // 洗牌页：开始洗牌
  document.getElementById('btn-shuffle')?.addEventListener('click', () => {
    if (AppState.isShuffling) return;
    AppState.isShuffling = true;

    const btnShuffle = document.getElementById('btn-shuffle');
    const btnDraw = document.getElementById('btn-draw');
    const shuffleTitle = document.getElementById('shuffle-title');

    if (btnShuffle) btnShuffle.style.display = 'none';
    if (shuffleTitle) shuffleTitle.textContent = '命运正在流转...';

    // 执行洗牌
    deck.shuffle();

    // 播放洗牌动画
    animateShuffle(() => {
      AppState.isShuffling = false;
      if (shuffleTitle) {
        shuffleTitle.textContent = '在心中默念你的问题';
        gsap.fromTo(shuffleTitle, { opacity: 0 }, { opacity: 1, duration: 0.5 });
      }
      if (btnDraw) {
        btnDraw.style.display = 'inline-block';
        gsap.fromTo(btnDraw, { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.4 });
      }
    });
  });

  // 洗牌页：开始抽牌
  document.getElementById('btn-draw')?.addEventListener('click', () => {
    const btnDraw = document.getElementById('btn-draw');
    const btnReveal = document.getElementById('btn-reveal-all');
    const cardStack = document.getElementById('card-stack');

    if (btnDraw) btnDraw.style.display = 'none';
    if (cardStack) cardStack.style.display = 'none';

    // 隐藏洗牌区域，显示抽牌区域
    const shuffleArea = document.getElementById('shuffle-area');
    if (shuffleArea) {
      gsap.to(shuffleArea, {
        opacity: 0, y: -20, duration: 0.3,
        onComplete: () => {
          shuffleArea.style.display = 'none';
        }
      });
    }

    // 渲染可抽取的牌
    AppState.pickedCount = 0;
    renderDrawCards(AppState.selectedSpread.cardCount);

    // 设置抽牌回调
    window._onCardPicked = (index) => {
      AppState.pickedCount++;
      updateDrawCounter();

      // 当抽够所需张数时，显示揭晓按钮
      if (AppState.pickedCount >= AppState.selectedSpread.cardCount) {
        if (btnReveal) {
          btnReveal.style.display = 'inline-block';
          gsap.fromTo(btnReveal, { opacity: 0, scale: 0.8 }, { opacity: 1, scale: 1, duration: 0.4, ease: 'back.out(1.5)' });
        }

        // 禁用剩余牌的选择
        setTimeout(() => {
          document.querySelectorAll('.draw-cards-row .tarot-card:not(.picked)').forEach(el => {
            el.style.pointerEvents = 'none';
            el.style.opacity = '0.4';
            el.style.transition = 'opacity 0.5s';
          });
        }, 300);
      }
    };

    updateDrawCounter();
  });

  // 洗牌页：揭晓命运
  document.getElementById('btn-reveal-all')?.addEventListener('click', () => {
    revealReading();
  });

  // 重新选择牌阵（洗牌页返回）
  document.getElementById('btn-back-spread')?.addEventListener('click', () => {
    deck.reset();
    AppState.selectedSpread = null;
    AppState.drawnCards = [];
    AppState.pickedCount = 0;
    switchPage('spread-select');
    renderSpreadSelection();
    resetShufflePage();
  });

  // 解读页：重新占卜
  document.getElementById('btn-new-reading')?.addEventListener('click', () => {
    deck.reset();
    AppState.selectedSpread = null;
    AppState.drawnCards = [];
    AppState.currentReading = null;
    AppState.pickedCount = 0;
    switchPage('spread-select');
    renderSpreadSelection();
    resetShufflePage();
  });

  // 解读页：保存结果
  document.getElementById('btn-save-reading')?.addEventListener('click', () => {
    if (AppState.currentReading) {
      const saved = saveReadingToHistory(AppState.currentReading);
      if (saved) {
        showToast('✅ 占卜结果已保存到历史记录');
      }
    }
  });

  // 历史页：开始新占卜
  document.getElementById('btn-new-from-history')?.addEventListener('click', () => {
    switchPage('spread-select');
    renderSpreadSelection();
  });

  // AI Tab 事件
  bindAIEvents();

  // Tab 切换
  initTabs();
}

function bindAIEvents() {
  // 保存 API Key
  document.getElementById('btn-save-key')?.addEventListener('click', () => {
    const input = document.getElementById('api-key-input');
    if (input && input.value.trim()) {
      saveApiKey(input.value.trim());
      setupAITab();
      showToast('✅ API Key 已保存');
    }
  });

  // 生成 AI 解读
  document.getElementById('btn-generate-ai')?.addEventListener('click', async () => {
    if (!AppState.currentReading) {
      showToast('⚠️ 请先完成占卜');
      return;
    }

    const streamDiv = document.getElementById('ai-stream');
    const btn = document.getElementById('btn-generate-ai');

    if (!streamDiv || !btn) return;

    btn.disabled = true;
    btn.textContent = '⏳ AI正在连接命运之力...';
    streamDiv.innerHTML = '<p style="color: var(--gold);" class="streaming-cursor">正在为你解读...</p>';

    try {
      await generateAIReading(AppState.currentReading, (chunk, fullText) => {
        const formatted = formatAIResponse(fullText);
        streamDiv.innerHTML = formatted + '<span class="streaming-cursor"></span>';
        // 自动滚动
        streamDiv.scrollTop = streamDiv.scrollHeight;
      });

      // 去掉闪烁光标
      const cursor = streamDiv.querySelector('.streaming-cursor');
      if (cursor) cursor.remove();

      btn.textContent = '🔄 重新生成 AI 解读';
      btn.disabled = false;
      tarotAudio.playReveal();

    } catch (error) {
      streamDiv.innerHTML = `<p style="color:#e57373;">😔 ${error.message}</p>`;
      btn.textContent = '🤖 重试 AI 解读';
      btn.disabled = false;
    }
  });
}

// --- 牌阵选择回调 ---
function onSpreadSelected(spreadId) {
  const spread = SPREADS[spreadId];
  if (!spread) return;

  AppState.selectedSpread = spread;
  deck.reset();
  AppState.drawnCards = [];
  AppState.pickedCount = 0;

  // 切换到洗牌页
  switchPage('shuffle');

  // 设置牌阵信息
  const spreadNameEl = document.getElementById('shuffle-spread-name');
  if (spreadNameEl) {
    spreadNameEl.textContent = `${spread.name} · ${spread.cardCount} 张牌 · ${spread.description}`;
  }

  // 重置洗牌页UI
  resetShufflePage();

  // GSAP 动画
  gsap.fromTo('#shuffle-area', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.5, delay: 0.3 });
}

function resetShufflePage() {
  // 显示洗牌区域，隐藏抽牌区域
  const shuffleArea = document.getElementById('shuffle-area');
  const drawArea = document.getElementById('draw-area');
  const btnShuffle = document.getElementById('btn-shuffle');
  const btnDraw = document.getElementById('btn-draw');
  const btnReveal = document.getElementById('btn-reveal-all');
  const shuffleTitle = document.getElementById('shuffle-title');
  const cardStack = document.getElementById('card-stack');

  if (shuffleArea) { shuffleArea.style.display = 'flex'; shuffleArea.style.opacity = '1'; }
  if (drawArea) drawArea.style.display = 'none';
  if (btnShuffle) btnShuffle.style.display = 'inline-block';
  if (btnDraw) btnDraw.style.display = 'none';
  if (btnReveal) btnReveal.style.display = 'none';
  if (shuffleTitle) shuffleTitle.textContent = '在心中默念你的问题';

  if (cardStack) {
    cardStack.innerHTML = `
      <div class="stack-card" style="position:absolute;width:var(--card-width);height:var(--card-height);background:linear-gradient(135deg,#1a0a2e,#2d1b4e);border:2px solid rgba(201,169,110,0.6);border-radius:10px;">
        <div class="card-back-pattern">${getCardBackSymbol()}</div>
      </div>
      <div class="stack-card" style="position:absolute;width:var(--card-width);height:var(--card-height);background:linear-gradient(135deg,#1a0a2e,#2d1b4e);border:2px solid rgba(201,169,110,0.5);border-radius:10px;transform:translate(3px,-2px) rotate(2deg);">
        <div class="card-back-pattern">${getCardBackSymbol()}</div>
      </div>
      <div class="stack-card" style="position:absolute;width:var(--card-width);height:var(--card-height);background:linear-gradient(135deg,#1a0a2e,#2d1b4e);border:2px solid rgba(201,169,110,0.4);border-radius:10px;transform:translate(-2px,3px) rotate(-3deg);">
        <div class="card-back-pattern">${getCardBackSymbol()}</div>
      </div>
    `;
  }
}

// --- 更新抽牌计数 ---
function updateDrawCounter() {
  let counter = document.querySelector('.draw-counter');
  if (!counter) {
    const drawArea = document.getElementById('draw-area');
    if (!drawArea) return;
    counter = document.createElement('div');
    counter.className = 'draw-counter';
    drawArea.insertBefore(counter, drawArea.firstChild);
  }

  const spread = AppState.selectedSpread;
  counter.innerHTML = `已选择 <span>${AppState.pickedCount}</span> / ${spread.cardCount} 张牌`;
}

// --- 揭晓解读 ---
function revealReading() {
  const spread = AppState.selectedSpread;
  if (!spread) return;

  // 从牌组中实际抽取
  AppState.drawnCards = deck.draw(spread.cardCount);
  console.log('🎴 抽牌结果:', AppState.drawnCards.map(c =>
    `${c.name}（${c.isReversed ? '逆位' : '正位'}）`));

  // 生成解读
  AppState.currentReading = generateReading(AppState.drawnCards, spread.id);

  // 切换到解读页
  switchPage('reading');

  // 渲染解读结果（延迟一点让页面先切换）
  setTimeout(() => {
    renderReadingPage(AppState.currentReading);

    // 滚动到顶部
    document.getElementById('page-reading')?.scrollTo({ top: 0, behavior: 'smooth' });
  }, 200);

  // 播放揭示音效
  tarotAudio.playReveal();
}

// --- 导出到全局（方便调试） ---
window.AppState = AppState;
window.deck = deck;
window.TAROT_CARDS = TAROT_CARDS;
window.SPREADS = SPREADS;
