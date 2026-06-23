// ==========================================
// AI 解读 - Claude API 集成
// ==========================================

const AI_CONFIG = {
  apiUrl: 'https://api.anthropic.com/v1/messages',
  model: 'claude-sonnet-4-6',
  maxTokens: 2048
};

function getApiKey() {
  try {
    return localStorage.getItem('tarot-api-key') || '';
  } catch(e) {
    return '';
  }
}

function saveApiKey(key) {
  try {
    localStorage.setItem('tarot-api-key', key.trim());
    return true;
  } catch(e) {
    return false;
  }
}

function hasApiKey() {
  return getApiKey().length >= 10;
}

function buildAIPrompt(reading) {
  const { spreadName, cards } = reading;

  let prompt = `你是一位资深的塔罗牌占卜师，拥有神秘学、心理学和哲学背景。请根据以下塔罗牌阵对用户的情况进行深度、温暖且富有洞察力的解读。

牌阵类型：${spreadName}

抽牌结果：
`;

  cards.forEach((card, i) => {
    const orientation = card.isReversed ? '逆位' : '正位';
    const keywords = card.isReversed ? card.keywords_reversed.join('、') : card.keywords_upright.join('、');
    prompt += `${i + 1}. 【${card.position}】${card.name}（${orientation}）
   - 牌组：${card.arcana === 'major' ? '大阿尔卡纳' : '小阿尔卡纳·' + (card.suitName || '')}
   - 关键词：${keywords}
   - 传统解读：${card.isReversed ? card.meaning_reversed : card.meaning_upright}
`;
  });

  prompt += `
请提供以下内容的解读（用中文回复，语言温暖而有灵性）：

1. **整体能量分析**：结合所有牌的能量，分析这次占卜的整体主题和氛围。注意正逆位的能量分布。

2. **各位置深度解读**：逐一分析每张牌在当前位置的含义，以及它们之间的相互关联和故事线。

3. **关键启示**：提炼3-5个核心启示和建议。

4. **行动指南**：给出具体、实用的建议，帮助用户在现实生活中应用这些洞见。

请使用富有诗意的语言，但保持真诚和实用。不要太商业化或机械化——像一个真正的占卜师在与来访者对话。`;

  return prompt;
}

async function generateAIReading(reading, onChunk) {
  const apiKey = getApiKey();
  if (!apiKey) {
    throw new Error('请先设置 API Key');
  }

  const prompt = buildAIPrompt(reading);

  const response = await fetch(AI_CONFIG.apiUrl, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': apiKey,
      'anthropic-version': '2023-06-01',
      'anthropic-beta': 'messages-2023-12-15'
    },
    body: JSON.stringify({
      model: AI_CONFIG.model,
      max_tokens: AI_CONFIG.maxTokens,
      messages: [
        {
          role: 'user',
          content: prompt
        }
      ],
      stream: true
    })
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    const errorMsg = errorData.error?.message || `API 请求失败 (${response.status})`;
    throw new Error(errorMsg);
  }

  // 处理流式响应
  const reader = response.body.getReader();
  const decoder = new TextDecoder();
  let fullText = '';

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;

    const chunk = decoder.decode(value, { stream: true });
    const lines = chunk.split('\n').filter(line => line.startsWith('data: '));

    for (const line of lines) {
      const data = line.slice(6);
      if (data === '[DONE]') continue;

      try {
        const parsed = JSON.parse(data);
        if (parsed.type === 'content_block_delta' && parsed.delta?.text) {
          fullText += parsed.delta.text;
          if (onChunk) {
            onChunk(parsed.delta.text, fullText);
          }
        }
      } catch(e) {
        // 跳过解析错误
      }
    }
  }

  return fullText;
}

// 非流式版本（备用）
async function generateAIReadingNonStream(reading) {
  const apiKey = getApiKey();
  if (!apiKey) {
    throw new Error('请先设置 API Key');
  }

  const prompt = buildAIPrompt(reading);

  const response = await fetch(AI_CONFIG.apiUrl, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': apiKey,
      'anthropic-version': '2023-06-01'
    },
    body: JSON.stringify({
      model: AI_CONFIG.model,
      max_tokens: AI_CONFIG.maxTokens,
      messages: [
        {
          role: 'user',
          content: prompt
        }
      ]
    })
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    const errorMsg = errorData.error?.message || `API 请求失败 (${response.status})`;
    throw new Error(errorMsg);
  }

  const data = await response.json();
  return data.content[0].text;
}

// 格式化 AI 输出为 Markdown 风格的 HTML
function formatAIResponse(text) {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/\*\*(.*?)\*\*/g, '<strong style="color:var(--gold)">$1</strong>')
    .replace(/\*(.*?)\*/g, '<em>$1</em>')
    .replace(/^### (.*$)/gm, '<h4 style="color:var(--gold-light);margin:16px 0 8px;">$1</h4>')
    .replace(/^## (.*$)/gm, '<h3 style="color:var(--gold);margin:18px 0 10px;">$1</h3>')
    .replace(/^# (.*$)/gm, '<h2 style="color:var(--gold);margin:20px 0 12px;">$1</h2>')
    .replace(/^\- (.*$)/gm, '<li style="margin-left:20px;color:var(--text-secondary);">$1</li>')
    .replace(/(\d+)\. (.*$)/gm, '<div style="margin:4px 0 4px 20px;color:var(--text-secondary);"><strong>$1.</strong> $2</div>')
    .replace(/\n\n/g, '</p><p style="margin-bottom:10px;">')
    .replace(/\n/g, '<br>');
}
