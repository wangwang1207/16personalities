# 中文版 MBTI 16 型人格 60 题本土化优化题库（与原版对照）

一套面向中文阅读习惯深度打磨的 **MBTI 十六型人格 60 题测评题库** 及原版直译对照文本，整理自 [16Personalities 中文版（16personalities.fun）](https://www.16personalities.fun) 的本地化实践。

> 🌐 **在线免费体验**：[16Personalities 免费 MBTI 人格测试](https://www.16personalities.fun/free-personality-test)（无需注册，即时生成报告）
> 🏠 **项目官网**：[https://www.16personalities.fun](https://www.16personalities.fun)

---

## ✨ 为什么做这版题库优化？

仓库同时保留了两组对应的 60 道中文题目（纯题干文本，格式完全一致），方便心理学研究、产品设计与中文问卷本地化对照参考：

- **`src/baseline-questions.mjs`**：原始 60 题中文直译文本（来自 `16personalities.com/ch/人格测试`）
- **`src/questions.mjs`**：[16personalities.fun](https://www.16personalities.fun) 本土化表达优化后的 60 题题库

### 题库优化原则

本次题库润色严格遵循「**只改影响理解与阅读体验的表达，不改变原题语义**」的原则，具体采用以下 5 条规则：

1. **去翻译腔**：把生硬的英文直译句式改成符合中文日常说话习惯的表达（如「诉诸情感的论点」→「靠情绪打动人的论点」，「不堪重负」→「负担太重」，「令人畏惧的事情」→「让人害怕」）。
2. **去重复词**：删掉冗余的代词、数量词与套话（如「对关于创意作品不同解读的讨论」→「对讨论创意作品的不同解读」，「独自进行……而不是集体的」→「独自的……而不是集体活动」）。
3. **把长定语拆短**：将过长的「……的……的」前置定语拆开或改成短句，降低一次扫视的理解成本（如「在决定行动方案时，你更看重……」→「做决定时，你更看重……」）。
4. **删掉书面虚词**：精简「进行 / 所 / 能够 / 在……时 / ……的事情」等公文或书面连接词（如「进行探索」「所影响」「能够保持冷静」「在应对截止日期时」）。
5. **已经简短自然的就不动**：不做“为了改而改”的同义替换——原本就清晰顺口、符合口语习惯的 **18 道题**（如「你经常结交新朋友。」「你避免打电话。」「你喜欢辩论道德难题。」）全部原样保留。

### 核心对比数据

| 对比维度 | 原版（`src/baseline-questions.mjs`） | 优化版（`src/questions.mjs`） |
| :--- | :--- | :--- |
| **总题数** | 60 题 | **60 题** |
| **表达优化题数** | — | **42 题（70%）** 改写为自然中文口语；**18 题（30%）** 保持原样 |
| **总字数** | 1,248 字 | **1,137 字**（精简 111 字） |
| **平均句长** | 20.8 字 / 题 | **18.9 字 / 题**（阅读更轻快） |

### 典型表达优化对比

| 题号 | 原版直译（`src/baseline-questions.mjs`） | 本土化优化版（`src/questions.mjs`） |
| :---: | :--- | :--- |
| #3 | 你不容易被诉诸情感的论点所影响。 | **你不太容易被靠情绪打动人的论点说服** |
| #10 | 你经常感到不堪重负。 | **你经常觉得负担太重。** |
| #13 | 在决定行动方案时，你更看重事实，而不是人们的感受。 | **做决定时，你更看重事实，而不是别人的感受。** |
| #14 | 你经常让一天自然而然地展开，完全没有任何计划。 | **你经常顺其自然地过一天，完全不做计划。** |
| #16 | 你很自在地走到你觉得有趣的人面前，主动与他们交谈。 | **你很自在地主动和感兴趣的人交谈。** |
| #41 | 你觉得与陌生人建立关系或自我推销是一件非常令人畏惧的事情。 | **你觉得和陌生人建立关系或推销自己很让人害怕。** |

---

## 🚀 快速开始

本仓库**零第三方依赖**，需要 **Node.js >= 18**：

```bash
# 1. 查看原版 vs 优化版 60 题逐题对比报告
npm run compare

# 2. 校验题库完整性（60 题非空、无重复）
npm test
```

### 在代码中使用题库

```js
import { OPTIMIZED_FUN_QUESTIONS } from './src/questions.mjs'
import { BASELINE_COM_QUESTIONS } from './src/baseline-questions.mjs'

console.log('优化版第 1 题：', OPTIMIZED_FUN_QUESTIONS[0])
console.log('原版第 1 题：', BASELINE_COM_QUESTIONS[0])
```

---

## 📁 目录结构

```text
.
├── README.md                     # 项目说明、优化原则与对照文档
├── package.json                  # npm 脚本与包导出配置（零依赖）
├── LICENSE                       # MIT 开源协议
├── src/
│   ├── questions.mjs             # 60 题优化版中文题库
│   ├── baseline-questions.mjs    # 60 题原版中文直译对照题库
│   └── index.d.ts                # TypeScript 类型声明
├── scripts/
│   └── compare.mjs               # 原版 vs 优化版逐题对比脚本
└── test/
    └── questions.test.mjs        # 题库完整性校验测试
```

---

## 🔗 相关资源（16personalities.fun）

- 🧪 **立即在线自测**：[免费 MBTI 十六型人格测试](https://www.16personalities.fun/free-personality-test)
- 📚 **16 型人格全览**：[全部 16 种人格类型入口](https://www.16personalities.fun/personality-types)
- 📖 **专题科普文章**：[MBTI 深度科普文章库](https://www.16personalities.fun/articles)
- 🏠 **网站主页**：[https://www.16personalities.fun](https://www.16personalities.fun)

---

## 📄 开源协议与说明

本项目采用 [MIT License](./LICENSE) 开源，仅供学习交流、中文问卷本地化研究与表达优化参考。如果你想直接体验完整的 16 型人格在线测试，欢迎访问 [16personalities.fun](https://www.16personalities.fun)。

