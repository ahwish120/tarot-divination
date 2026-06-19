// ==========================================
// 牌阵系统 - 渲染牌阵布局
// ==========================================

function renderSpreadCards(container, cards, spreadId) {
  const spread = SPREADS[spreadId];
  if (!spread) return;

  // 设置牌阵布局类
  container.className = 'spread-layout ' + spread.layout;

  cards.forEach((card, index) => {
    const pos = spread.positions[index];
    const cardEl = createResultCardElement(card, index, pos);
    container.appendChild(cardEl);
  });

  // 对于凯尔特十字，第2张牌（阻碍/交叉牌）需要横向放置
  if (spreadId === 'celtic' && cards.length >= 2) {
    const crossCard = container.querySelector('.pos-1 .tarot-card');
    if (crossCard) crossCard.classList.add('horizontal');
  }
}

function createResultCardElement(card, index, pos) {
  const wrapper = document.createElement('div');
  wrapper.className = `card-position-wrapper pos-${index}`;
  wrapper.style.position = 'relative';
  wrapper.style.display = 'inline-block';

  const cardEl = document.createElement('div');
  cardEl.className = `tarot-card result-card flipped ${card.isReversed ? 'reversed-card' : ''} ${card.arcana === 'major' ? 'major' : card.suit}`;
  cardEl.setAttribute('data-card-id', card.id);

  // 牌面
  const front = document.createElement('div');
  front.className = `card-front ${card.arcana === 'major' ? 'major' : card.suit}`;
  front.innerHTML = `
    <div class="card-number">${card.arcana === 'major' ? romanNumeral(card.number) : card.number}</div>
    <div class="card-orientation-marker">${card.isReversed ? '▼ 逆位' : '▲ 正位'}</div>
    <div class="card-symbol-area">
      ${getCardSymbol(card)}
    </div>
    <div class="card-name-label">${card.name}</div>
  `;

  // 牌背（虽然已翻开但仍保留结构）
  const back = document.createElement('div');
  back.className = 'card-back';
  back.innerHTML = `
    <div class="card-back-pattern">
      ${getCardBackSymbol()}
    </div>
  `;

  cardEl.appendChild(front);
  cardEl.appendChild(back);

  // 位置标签
  const label = document.createElement('div');
  label.className = 'card-position-label';
  label.textContent = pos.label;
  wrapper.appendChild(cardEl);
  wrapper.appendChild(label);

  return wrapper;
}

// 罗马数字转换（大阿尔卡纳）
function romanNumeral(num) {
  if (num === 0) return '0';
  const map = [
    [10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']
  ];
  let result = '';
  let n = num;
  for (const [val, sym] of map) {
    while (n >= val) {
      result += sym;
      n -= val;
    }
  }
  return result;
}

// 获取牌面 SVG 符号
function getCardSymbol(card) {
  // 使用简单的 SVG 符号代替复杂的牌面图案
  const suitSymbols = {
    wands:   { shape: 'rod', color: '#c0392b' },
    cups:    { shape: 'cup', color: '#2980b9' },
    swords:  { shape: 'sword', color: '#7d3c98' },
    pentacles: { shape: 'coin', color: '#1e8449' }
  };

  if (card.arcana === 'major') {
    return getMajorArcanaSVG(card.number);
  } else {
    return getMinorArcanaSVG(card);
  }
}

function getMajorArcanaSVG(number) {
  const symbols = {
    0: `<circle cx="50" cy="50" r="30" fill="none" stroke="#5a3a7e" stroke-width="2"/><circle cx="50" cy="35" r="8" fill="#5a3a7e"/><line x1="50" y1="20" x2="50" y2="5" stroke="#c9a96e" stroke-width="1.5"/><text x="50" y="75" text-anchor="middle" font-size="18" fill="#c9a96e">★</text>`,
    1: `<circle cx="50" cy="50" r="28" fill="none" stroke="#5a3a7e" stroke-width="2"/><text x="50" y="56" text-anchor="middle" font-size="28" fill="#5a3a7e">∞</text><rect x="42" y="72" width="16" height="3" fill="#c9a96e"/>`,
    2: `<path d="M50 15 L50 85" stroke="#5a3a7e" stroke-width="1"/><circle cx="50" cy="40" r="20" fill="none" stroke="#5a3a7e" stroke-width="2"/><text x="50" y="62" text-anchor="middle" font-size="24" fill="#c9a96e">☽</text>`,
    3: `<circle cx="50" cy="45" r="25" fill="none" stroke="#5a3a7e" stroke-width="2"/><text x="50" y="75" text-anchor="middle" font-size="20" fill="#c9a96e">♁</text><circle cx="50" cy="25" r="5" fill="#c9a96e"/>`,
    4: `<rect x="30" y="20" width="40" height="50" fill="none" stroke="#5a3a7e" stroke-width="2"/><text x="50" y="52" text-anchor="middle" font-size="28" fill="#c9a96e">♔</text>`,
    5: `<text x="50" y="48" text-anchor="middle" font-size="32" fill="#5a3a7e">✝</text><text x="50" y="75" text-anchor="middle" font-size="16" fill="#c9a96e">†</text>`,
    6: `<text x="50" y="48" text-anchor="middle" font-size="30" fill="#5a3a7e">⚤</text><line x1="30" y1="65" x2="70" y2="65" stroke="#c9a96e" stroke-width="1"/>`,
    7: `<rect x="30" y="30" width="40" height="30" fill="none" stroke="#5a3a7e" stroke-width="2"/><circle cx="40" cy="50" r="10" fill="none" stroke="#c9a96e" stroke-width="1.5"/><circle cx="60" cy="50" r="10" fill="none" stroke="#c9a96e" stroke-width="1.5"/>`,
    8: `<circle cx="50" cy="45" r="22" fill="none" stroke="#c9a96e" stroke-width="2"/><text x="50" y="72" text-anchor="middle" font-size="28" fill="#5a3a7e">♌</text>`,
    9: `<text x="50" y="42" text-anchor="middle" font-size="32" fill="#c9a96e">☽</text><line x1="50" y1="50" x2="50" y2="80" stroke="#5a3a7e" stroke-width="2"/><circle cx="50" cy="82" r="4" fill="#5a3a7e"/>`,
    10: `<circle cx="50" cy="45" r="28" fill="none" stroke="#5a3a7e" stroke-width="2"/><circle cx="50" cy="45" r="8" fill="#c9a96e"/><text x="30" y="48" font-size="12" fill="#5a3a7e">☿</text><text x="60" y="48" font-size="12" fill="#5a3a7e">♃</text><text x="45" y="30" font-size="12" fill="#5a3a7e">♀</text>`,
    11: `<line x1="50" y1="20" x2="50" y2="80" stroke="#5a3a7e" stroke-width="2"/><line x1="25" y1="50" x2="75" y2="50" stroke="#5a3a7e" stroke-width="2"/><circle cx="50" cy="50" r="15" fill="none" stroke="#c9a96e" stroke-width="2"/>`,
    12: `<line x1="50" y1="20" x2="50" y2="60" stroke="#5a3a7e" stroke-width="2.5"/><line x1="50" y1="40" x2="30" y2="65" stroke="#5a3a7e" stroke-width="1.5"/><circle cx="50" cy="85" r="5" fill="#c9a96e"/>`,
    13: `<text x="50" y="52" text-anchor="middle" font-size="36" fill="#5a3a7e">💀</text>`,
    14: `<circle cx="50" cy="42" r="20" fill="none" stroke="#c9a96e" stroke-width="2"/><text x="35" y="42" font-size="14" fill="#5a3a7e">△</text><text x="65" y="42" font-size="14" fill="#5a3a7e">▽</text><text x="50" y="72" text-anchor="middle" font-size="20" fill="#c9a96e">☀</text>`,
    15: `<text x="50" y="52" text-anchor="middle" font-size="36" fill="#5a3a7e">☆</text><circle cx="50" cy="75" r="6" fill="#c9a96e"/>`,
    16: `<line x1="50" y1="15" x2="50" y2="55" stroke="#c9a96e" stroke-width="2"/><rect x="30" y="55" width="40" height="30" fill="none" stroke="#5a3a7e" stroke-width="2"/><line x1="25" y1="70" x2="20" y2="85" stroke="#5a3a7e" stroke-width="1"/><line x1="70" y1="65" x2="78" y2="80" stroke="#5a3a7e" stroke-width="1"/>`,
    17: `<text x="50" y="48" text-anchor="middle" font-size="32" fill="#c9a96e">★</text><circle cx="50" cy="65" r="12" fill="none" stroke="#5a3a7e" stroke-width="1.5"/><text x="50" y="70" text-anchor="middle" font-size="10" fill="#5a3a7e">✦</text>`,
    18: `<circle cx="50" cy="45" r="25" fill="none" stroke="#5a3a7e" stroke-width="2"/><text x="50" y="52" text-anchor="middle" font-size="28" fill="#c9a96e">☽</text><circle cx="50" cy="72" r="4" fill="#5a3a7e"/>`,
    19: `<circle cx="50" cy="45" r="22" fill="none" stroke="#c9a96e" stroke-width="2"/><text x="50" y="52" text-anchor="middle" font-size="28" fill="#c9a96e">☀</text>`,
    20: `<text x="50" y="42" text-anchor="middle" font-size="28" fill="#c9a96e">♫</text><line x1="30" y1="55" x2="70" y2="55" stroke="#5a3a7e" stroke-width="1.5"/><text x="50" y="78" text-anchor="middle" font-size="14" fill="#5a3a7e">†</text>`,
    21: `<circle cx="50" cy="42" r="22" fill="none" stroke="#c9a96e" stroke-width="2.5"/><circle cx="50" cy="42" r="12" fill="none" stroke="#5a3a7e" stroke-width="1.5"/><text x="50" y="78" text-anchor="middle" font-size="16" fill="#c9a96e">✦</text>`
  };

  return symbols[number] || `<text x="50" y="50" text-anchor="middle" font-size="20" fill="#5a3a7e">?}</text>`;
}

function getMinorArcanaSVG(card) {
  const count = card.number;
  const shape = { wands:'▮', cups:'♡', swords:'⬑', pentacles:'⬢' }[card.suit] || '●';
  const color = { wands:'#c0392b', cups:'#2980b9', swords:'#7d3c98', pentacles:'#1e8449' }[card.suit];

  let svg = '';
  // 按数量排列符号
  if (count <= 10) {
    const positions = getSymbolPositions(count);
    positions.forEach(p => {
      svg += `<text x="${p.x}" y="${p.y}" text-anchor="middle" font-size="${14 - count * 0.3}" fill="${color}">${shape}</text>`;
    });
  } else {
    // 宫廷牌 - 居中显示大符号
    const courtSymbols = { 11:'♞', 12:'♞', 13:'♛', 14:'♚' };
    svg = `<text x="50" y="48" text-anchor="middle" font-size="28" fill="${color}">${shape}</text>`;
    svg += `<text x="50" y="72" text-anchor="middle" font-size="18" fill="#5a3a7e">${courtSymbols[count] || '♦'}</text>`;
  }

  svg = `<svg viewBox="0 0 100 120" xmlns="http://www.w3.org/2000/svg">${svg}</svg>`;
  return svg;
}

function getSymbolPositions(count) {
  const positions = {
    1: [{x:50, y:55}],
    2: [{x:50, y:35},{x:50, y:75}],
    3: [{x:50, y:30},{x:50, y:55},{x:50, y:80}],
    4: [{x:35, y:35},{x:65, y:35},{x:35, y:75},{x:65, y:75}],
    5: [{x:35, y:32},{x:65, y:32},{x:50, y:55},{x:35, y:78},{x:65, y:78}],
    6: [{x:35, y:30},{x:65, y:30},{x:35, y:55},{x:65, y:55},{x:35, y:80},{x:65, y:80}],
    7: [{x:35, y:28},{x:65, y:28},{x:25, y:48},{x:50, y:48},{x:75, y:48},{x:35, y:75},{x:65, y:75}],
    8: [{x:35, y:26},{x:65, y:26},{x:25, y:44},{x:75, y:44},{x:25, y:62},{x:75, y:62},{x:35, y:80},{x:65, y:80}],
    9: [{x:35, y:24},{x:65, y:24},{x:25, y:40},{x:50, y:40},{x:75, y:40},{x:25, y:60},{x:75, y:60},{x:35, y:78},{x:65, y:78}],
    10: [{x:35, y:22},{x:65, y:22},{x:25, y:36},{x:50, y:36},{x:75, y:36},{x:25, y:52},{x:75, y:52},{x:25, y:68},{x:75, y:68},{x:35, y:84},{x:65, y:84}]
  };
  return positions[count] || [{x:50, y:50}];
}

function getCardBackSymbol() {
  return `<svg viewBox="0 0 100 120" xmlns="http://www.w3.org/2000/svg">
    <circle cx="50" cy="55" r="30" fill="none" stroke="#c9a96e" stroke-width="1.5" opacity="0.6"/>
    <circle cx="50" cy="55" r="22" fill="none" stroke="#c9a96e" stroke-width="1" opacity="0.4"/>
    <circle cx="50" cy="55" r="14" fill="none" stroke="#c9a96e" stroke-width="0.8" opacity="0.3"/>
    <text x="50" y="52" text-anchor="middle" font-size="28" fill="#c9a96e" opacity="0.7">☽</text>
    <text x="50" y="78" text-anchor="middle" font-size="12" fill="#c9a96e" opacity="0.5">✦</text>
    <line x1="15" y1="20" x2="85" y2="100" stroke="#c9a96e" stroke-width="0.5" opacity="0.15"/>
    <line x1="85" y1="20" x2="15" y2="100" stroke="#c9a96e" stroke-width="0.5" opacity="0.15"/>
  </svg>`;
}
