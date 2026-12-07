import test from 'node:test'
import assert from 'node:assert/strict'
import { BASELINE_COM_QUESTIONS } from '../src/baseline-questions.mjs'
import { OPTIMIZED_FUN_QUESTIONS } from '../src/questions.mjs'

test('原版与优化版题库均包含 60 道非空且不重复的题目', () => {
  assert.equal(BASELINE_COM_QUESTIONS.length, 60)
  assert.equal(OPTIMIZED_FUN_QUESTIONS.length, 60)

  for (const text of BASELINE_COM_QUESTIONS) {
    assert.equal(typeof text, 'string')
    assert.ok(text.trim().length > 0)
  }

  for (const text of OPTIMIZED_FUN_QUESTIONS) {
    assert.equal(typeof text, 'string')
    assert.ok(text.trim().length > 0)
  }

  assert.equal(new Set(BASELINE_COM_QUESTIONS).size, 60)
  assert.equal(new Set(OPTIMIZED_FUN_QUESTIONS).size, 60)
})

