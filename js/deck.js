// ==========================================
// 牌组管理 - 洗牌、抽牌、正逆位判定
// ==========================================

class TarotDeck {
  constructor() {
    this.cards = [...TAROT_CARDS];
    this.remaining = [];
    this.drawn = [];
    this.shuffled = false;
  }

  // Fisher-Yates 洗牌算法
  shuffle() {
    this.remaining = [...this.cards];
    for (let i = this.remaining.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [this.remaining[i], this.remaining[j]] = [this.remaining[j], this.remaining[i]];
    }
    this.drawn = [];
    this.shuffled = true;
    return this.remaining;
  }

  // 抽指定数量的牌
  draw(count) {
    if (!this.shuffled) this.shuffle();
    if (count > this.remaining.length) {
      throw new Error(`牌不够了！剩余 ${this.remaining.length} 张，需要 ${count} 张`);
    }
    const drawn = [];
    for (let i = 0; i < count; i++) {
      const card = this.remaining.pop();
      // 50% 概率正位/逆位
      const isReversed = Math.random() < 0.5;
      drawn.push({
        ...card,
        isReversed,
        orientation: isReversed ? 'reversed' : 'upright'
      });
    }
    this.drawn.push(...drawn);
    return drawn;
  }

  // 重置牌组
  reset() {
    this.remaining = [];
    this.drawn = [];
    this.shuffled = false;
  }

  // 获取洗牌后的前N张（用于展示可选择范围，不实际抽取）
  peek(count) {
    if (!this.shuffled) this.shuffle();
    return this.remaining.slice(-count);
  }
}

// 全局牌组实例
const deck = new TarotDeck();
