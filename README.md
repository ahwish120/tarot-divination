# 塔罗牌占卜网页

## 项目简介
功能完整的塔罗牌占卜网页应用，支持多种经典牌阵、牌意解读和 AI 深度解读。

## 功能
- 🔀 洗牌 & 抽牌 — 模拟洗牌动画，点击抽牌
- ↕️ 正逆位 — 每张牌随机正位或逆位，含义不同
- 📊 牌阵系统 — 单张牌、三张牌、凯尔特十字、爱情牌阵、事业牌阵
- 🃏 牌意解读 — 每张牌正逆位关键词 + 详细解释
- 🤖 AI 解读 — 接入 Claude API 生成个性化深度解读
- 🎵 音效 & 氛围 — 背景音乐、翻牌音效、星空粒子背景
- 📜 占卜历史 — localStorage 存储历史记录

## 技术栈
- 纯前端 (HTML/CSS/JS)，无需构建工具
- CSS 3D Transforms 翻牌动画
- GSAP 高级动效
- Web Audio API 音效合成
- Claude API 流式解读

## 使用方式
直接在浏览器中打开 `index.html` 即可

如需 AI 解读，点击左上角 ⚙️ 设置 Anthropic API Key（仅保存在浏览器本地）

## 项目结构
```
tarot-app/
├── index.html              # 主页面
├── css/
│   ├── style.css           # 暗黑主题全局样式
│   ├── cards.css           # 卡牌 CSS/SVG 手绘
│   └── animations.css      # 3D翻牌、GSAP动效
├── js/
│   ├── data.js             # 78张塔罗牌完整数据
│   ├── deck.js             # 洗牌/抽牌/正逆位
│   ├── audio.js            # Web Audio API 音效
│   ├── spreads.js          # 牌阵定义与渲染
│   ├── reading.js          # 牌意解读引擎
│   ├── ai.js               # Claude API 集成
│   ├── ui.js               # UI渲染、GSAP动画
│   └── app.js              # 应用入口
```

## License
MIT
