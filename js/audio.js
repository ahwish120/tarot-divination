// ==========================================
// 音效系统 - Web Audio API 生成音效
// ==========================================

class TarotAudio {
  constructor() {
    this.ctx = null;
    this.bgmNode = null;
    this.bgmGain = null;
    this.bgmPlaying = false;
    this.muted = false;
    this.volume = 0.3;
    this.bgmInterval = null;

    // 从 localStorage 恢复设置
    this.loadSettings();
  }

  loadSettings() {
    try {
      const saved = JSON.parse(localStorage.getItem('tarot-audio-settings') || '{}');
      this.muted = saved.muted || false;
      this.volume = saved.volume !== undefined ? saved.volume : 0.3;
    } catch(e) {
      // 默认值
    }
  }

  saveSettings() {
    try {
      localStorage.setItem('tarot-audio-settings', JSON.stringify({
        muted: this.muted,
        volume: this.volume
      }));
    } catch(e) {}
  }

  // 初始化音频上下文（需要用户交互后调用）
  init() {
    if (this.ctx) return;
    try {
      this.ctx = new (window.AudioContext || window.webkitAudioContext)();
      this.bgmGain = this.ctx.createGain();
      this.bgmGain.gain.value = this.muted ? 0 : this.volume;
      this.bgmGain.connect(this.ctx.destination);
    } catch(e) {
      console.warn('Web Audio API 不可用');
    }
  }

  // 播放洗牌音效（白噪声模拟）
  playShuffle() {
    if (!this.ctx || this.muted) return;
    this.init();

    const duration = 0.8;
    const bufferSize = this.ctx.sampleRate * duration;
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);

    for (let i = 0; i < bufferSize; i++) {
      // 衰减的白噪声
      const t = i / bufferSize;
      data[i] = (Math.random() * 2 - 1) * (1 - t) * 0.3;
    }

    const source = this.ctx.createBufferSource();
    source.buffer = buffer;

    // 带通滤波器模拟纸张摩擦声
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = 2000;
    filter.Q.value = 0.5;

    const gain = this.ctx.createGain();
    gain.gain.value = this.volume * 0.6;
    gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + duration);

    source.connect(filter);
    filter.connect(gain);
    gain.connect(this.ctx.destination);
    source.start();
  }

  // 播放翻牌音效（短促敲击声）
  playCardFlip() {
    if (!this.ctx || this.muted) return;
    this.init();

    const duration = 0.15;
    const bufferSize = this.ctx.sampleRate * duration;
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);

    for (let i = 0; i < bufferSize; i++) {
      const t = i / bufferSize;
      // 短促的正弦波 + 快速衰减
      data[i] = Math.sin(2 * Math.PI * 800 * t) * Math.exp(-t * 25) * 0.4;
    }

    const source = this.ctx.createBufferSource();
    source.buffer = buffer;

    const gain = this.ctx.createGain();
    gain.gain.value = this.volume * 0.4;

    source.connect(gain);
    gain.connect(this.ctx.destination);
    source.start();
  }

  // 播放揭示音效（较长的魔法音）
  playReveal() {
    if (!this.ctx || this.muted) return;
    this.init();

    const duration = 1.2;
    const bufferSize = this.ctx.sampleRate * duration;
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);

    for (let i = 0; i < bufferSize; i++) {
      const t = i / bufferSize;
      // 风铃般的声音：高频 + 谐波 + 长时间衰减
      const freq = 1200 + 400 * Math.sin(t * 12);
      data[i] = (
        Math.sin(2 * Math.PI * freq * t) * 0.15 +
        Math.sin(2 * Math.PI * freq * 1.5 * t) * 0.1 +
        Math.sin(2 * Math.PI * freq * 2 * t) * 0.05
      ) * Math.exp(-t * 2.5) * (1 - Math.exp(-t * 10));
    }

    const source = this.ctx.createBufferSource();
    source.buffer = buffer;

    const gain = this.ctx.createGain();
    gain.gain.value = this.volume * 0.5;

    source.connect(gain);
    gain.connect(this.ctx.destination);
    source.start();
  }

  // 播放氛围背景音（低频持续音）
  startBGM() {
    if (!this.ctx || this.bgmPlaying) return;
    this.init();

    this.bgmPlaying = true;

    const playAmbient = () => {
      if (!this.bgmPlaying || this.muted) return;

      const duration = 4;
      const bufferSize = this.ctx.sampleRate * duration;
      const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
      const data = buffer.getChannelData(0);

      // 低频垫音 + 随机高频星星闪烁声
      for (let i = 0; i < bufferSize; i++) {
        const t = i / bufferSize;
        // 低频氛围
        const bass = Math.sin(2 * Math.PI * 55 * t) * 0.04;
        const pad = Math.sin(2 * Math.PI * 110 * t) * 0.02;
        const pad2 = Math.sin(2 * Math.PI * 165 * t + 0.5) * 0.015;

        // 随机星星闪烁音
        const starFreq = 2000 + Math.random() * 3000;
        const star = Math.sin(2 * Math.PI * starFreq * t) * 0.005 *
          (Math.random() > 0.995 ? 1 : 0);

        data[i] = bass + pad + pad2 + star;
      }

      const source = this.ctx.createBufferSource();
      source.buffer = buffer;
      source.loop = true;

      const filter = this.ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.value = 400;

      source.connect(filter);
      filter.connect(this.bgmGain);
      source.start();
    };

    playAmbient();
    // 保持连续播放
    this.bgmInterval = setInterval(() => {
      if (!this.bgmPlaying) {
        clearInterval(this.bgmInterval);
        this.bgmInterval = null;
      }
    }, 3500);
  }

  stopBGM() {
    this.bgmPlaying = false;
    if (this.bgmInterval) {
      clearInterval(this.bgmInterval);
      this.bgmInterval = null;
    }
  }

  toggleMute() {
    this.muted = !this.muted;
    if (this.bgmGain) {
      this.bgmGain.gain.value = this.muted ? 0 : this.volume;
    }
    if (!this.muted) {
      this.startBGM();
    }
    this.saveSettings();
    return this.muted;
  }

  setVolume(val) {
    this.volume = Math.max(0, Math.min(1, val));
    if (this.bgmGain && !this.muted) {
      this.bgmGain.gain.value = this.volume;
    }
    this.saveSettings();
  }
}

// 全局音频实例
const tarotAudio = new TarotAudio();
