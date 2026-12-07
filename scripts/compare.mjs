import { BASELINE_COM_QUESTIONS } from '../src/baseline-questions.mjs'
import { OPTIMIZED_FUN_QUESTIONS } from '../src/questions.mjs'

if (BASELINE_COM_QUESTIONS.length !== OPTIMIZED_FUN_QUESTIONS.length) {
  console.error(
    `题量不一致：原版 ${BASELINE_COM_QUESTIONS.length} 题 vs 优化版 ${OPTIMIZED_FUN_QUESTIONS.length} 题`
  )
  process.exit(1)
}

let changed = 0
let comChars = 0
let funChars = 0

for (let i = 0; i < OPTIMIZED_FUN_QUESTIONS.length; i += 1) {
  const rawText = BASELINE_COM_QUESTIONS[i]
  const optText = OPTIMIZED_FUN_QUESTIONS[i]
  comChars += rawText.length
  funChars += optText.length
  if (rawText !== optText) changed += 1
}

console.log('=== 原版直译题库 vs 16personalities.fun 优化版对比 ===')
console.log(`总题数: ${OPTIMIZED_FUN_QUESTIONS.length} 题`)
console.log(`表达优化题数: ${changed} 题（保持原样 ${OPTIMIZED_FUN_QUESTIONS.length - changed} 题）`)
console.log(
  `总字数: ${comChars} 字 -> ${funChars} 字（平均每题 ${(comChars / 60).toFixed(1)} 字 -> ${(funChars / 60).toFixed(1)} 字）`
)
console.log('\n--- 逐题文本差异 ---')

for (let i = 0; i < OPTIMIZED_FUN_QUESTIONS.length; i += 1) {
  const rawText = BASELINE_COM_QUESTIONS[i]
  const optText = OPTIMIZED_FUN_QUESTIONS[i]
  if (rawText !== optText) {
    console.log(`#${i + 1}`)
    console.log(`  原版: ${rawText}`)
    console.log(`  优化: ${optText}`)
  }
}

