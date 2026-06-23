// ==========================================
// 牌意解读 - 综合解读与每张牌详解
// ==========================================

function generateReading(cards, spreadId) {
  const spread = SPREADS[spreadId];
  if (!spread) return null;

  const reading = {
    spreadId,
    spreadName: spread.name,
    cards: cards.map((card, i) => ({
      ...card,
      position: spread.positions[i].label,
      positionMeaning: spread.positions[i].meaning
    })),
    timestamp: new Date().toISOString(),
    summary: generateSummary(cards, spread),
    cardDetails: cards.map((card, i) => generateCardDetail(card, spread.positions[i]))
  };

  return reading;
}

function generateSummary(cards, spread) {
  // 统计正逆位
  const uprightCount = cards.filter(c => !c.isReversed).length;
  const reversedCount = cards.filter(c => c.isReversed).length;

  // 统计大阿尔卡纳数量
  const majorCount = cards.filter(c => c.arcana === 'major').length;

  // 统计元素
  const elements = {};
  cards.forEach(c => {
    const el = c.element || '未知';
    elements[el] = (elements[el] || 0) + 1;
  });

  // 生成各位置解读
  const positionReadings = cards.map((card, i) => {
    const pos = spread.positions[i];
    return {
      label: pos.label,
      cardName: card.name,
      isReversed: card.isReversed,
      meaning: card.isReversed ? card.meaning_reversed : card.meaning_upright,
      keywords: card.isReversed ? card.keywords_reversed : card.keywords_upright
    };
  });

  // 生成整体摘要
  let overallTheme = '';
  let overallGuidance = '';

  if (majorCount >= cards.length * 0.5) {
    overallTheme = '这次占卜中大阿尔卡纳牌出现较多，意味着你正面临人生的重要转折点。当前的问题不仅仅是日常琐事，而是有着更深层的灵性意义。请认真对待这次占卜揭示的信息。';
  } else if (majorCount === 0) {
    overallTheme = '这次占卜全部为小阿尔卡纳牌，说明你关注的问题聚焦在日常生活的实际层面。这些问题虽然看似平凡，但它们共同构成了你生活的基础。';
  } else {
    overallTheme = '这次占卜中大阿尔卡纳与小阿尔卡纳并存，显示当前问题既有现实层面的考量，也蕴含着更深层次的人生课题。';
  }

  if (reversedCount > uprightCount) {
    overallGuidance = '逆位牌较多，提示当前可能存在一些内在或外在的阻碍。你可能需要更多的内省和调整，来应对眼前的挑战。逆位不是坏事——它提供了一个从不同角度审视问题的机会。';
  } else if (reversedCount === 0) {
    overallGuidance = '所有牌均为正位，能量流动顺畅。你正处在一个积极的周期中，宇宙在支持你的每一步。请保持信心，顺势而为。';
  } else {
    overallGuidance = '正逆位牌各有分布，反映了生活中光明与阴影的平衡。这是一个自然的周期——接纳挑战，珍惜机遇，保持平衡。';
  }

  // 根据元素生成洞察
  const dominantElement = Object.entries(elements).sort((a, b) => b[1] - a[1])[0];
  let elementInsight = '';
  if (dominantElement) {
    switch (dominantElement[0]) {
      case '火': elementInsight = '火元素占据主导，提示你当前充满行动力和激情。注意不要过于冲动，将能量引导到积极的行动上。'; break;
      case '水': elementInsight = '水元素占据主导，情感和直觉在当前阶段尤为重要。倾听内心的声音，但也要避免被情绪淹没。'; break;
      case '风': elementInsight = '风元素占据主导，思维和沟通是当前的核心课题。理性分析很重要，但不要忘记内心的感受。'; break;
      case '土': elementInsight = '土元素占据主导，物质世界和实际问题需要你的关注。脚踏实地，一步一个脚印地前进。'; break;
      default: elementInsight = '';
    }
  }

  return {
    overallTheme,
    overallGuidance,
    elementInsight,
    uprightCount,
    reversedCount,
    majorCount,
    elements,
    positionReadings
  };
}

function generateCardDetail(card, position) {
  const orientation = card.isReversed ? 'reversed' : 'upright';
  const keywords = card.isReversed ? card.keywords_reversed : card.keywords_upright;
  const meaning = card.isReversed ? card.meaning_reversed : card.meaning_upright;

  return {
    cardName: card.name,
    cardNameEn: card.nameEn,
    arcana: card.arcana === 'major' ? '大阿尔卡纳' : '小阿尔卡纳',
    suitName: card.suitName || '',
    number: card.number,
    element: card.element || '',
    planet: card.planet || '',
    orientation,
    isReversed: card.isReversed,
    position: position.label,
    positionMeaning: position.meaning,
    keywords,
    meaning
  };
}

// 生成离线基础解读 HTML（非 AI 模式下使用）
function renderOfflineReading(reading) {
  const s = reading.summary;
  let html = '';

  html += `<h3>🔮 整体概述</h3>`;
  html += `<p style="margin-bottom:12px;">${s.overallTheme}</p>`;
  html += `<p style="margin-bottom:12px;">${s.overallGuidance}</p>`;
  if (s.elementInsight) {
    html += `<p style="margin-bottom:12px;">${s.elementInsight}</p>`;
  }

  html += `<p style="color: var(--gold-dim); font-size:0.9rem;">`;
  html += `正位 ${s.uprightCount} 张 · 逆位 ${s.reversedCount} 张 · 大牌 ${s.majorCount} 张`;
  html += `</p>`;

  html += `<h3 style="margin-top:20px;">📋 各位置解读</h3>`;

  s.positionReadings.forEach(pr => {
    const oriClass = pr.isReversed ? 'reversed' : 'upright';
    const oriText = pr.isReversed ? '逆位' : '正位';
    html += `
      <div class="position-item">
        <span class="pos-label">${pr.label}：</span>
        <span class="pos-card-name">${pr.cardName}</span>
        <span class="orientation ${oriClass}">${oriText}</span>
        <div class="pos-meaning">${pr.meaning.substring(0, 80)}...</div>
      </div>`;
  });

  return html;
}

// 渲染每张牌的详细信息
function renderCardDetails(reading) {
  let html = '';
  reading.cardDetails.forEach(detail => {
    const oriClass = detail.isReversed ? 'reversed' : 'upright';
    const oriText = detail.isReversed ? '逆位' : '正位';
    const suitColor = getSuitColor(detail);

    html += `
      <div class="card-detail-item">
        <div class="card-detail-mini" style="background:${suitColor.bg};color:${suitColor.text};">
          ${detail.arcana === '大阿尔卡纳' ? romanNumeral(detail.number) : detail.number}
        </div>
        <div class="card-detail-info">
          <h3>${detail.cardName} <small style="color:var(--text-muted);font-weight:normal;">${detail.cardNameEn}</small></h3>
          <span class="position-badge">${detail.position}：${detail.positionMeaning}</span>
          <span class="orientation ${oriClass}">${oriText}</span>
          <div class="keywords">关键词：${detail.keywords.join(' · ')}</div>
          <div class="meaning">${detail.meaning}</div>
          ${detail.element ? `<div style="color:var(--text-muted);font-size:0.8rem;margin-top:4px;">元素：${detail.element}${detail.planet ? ' · 行星：' + detail.planet : ''}</div>` : ''}
        </div>
      </div>`;
  });
  return html;
}

function getSuitColor(detail) {
  if (detail.arcana === '大阿尔卡纳') return { bg: 'linear-gradient(135deg, #f5f0e8, #e8d5a0)', text: '#5a3a7e' };
  if (detail.suitName === '权杖') return { bg: 'linear-gradient(135deg, #fff5f0, #ffd8c0)', text: '#c0392b' };
  if (detail.suitName === '圣杯') return { bg: 'linear-gradient(135deg, #f0f5ff, #c0d8f8)', text: '#2980b9' };
  if (detail.suitName === '宝剑') return { bg: 'linear-gradient(135deg, #f8f8ff, #d8d8f0)', text: '#7d3c98' };
  if (detail.suitName === '钱币') return { bg: 'linear-gradient(135deg, #f5fff0, #c8e8c0)', text: '#1e8449' };
  return { bg: '#f0f0f0', text: '#333' };
}
