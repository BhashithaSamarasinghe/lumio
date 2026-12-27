import assert from 'node:assert/strict'
import { readdirSync, readFileSync } from 'node:fs'
import { test } from 'node:test'
import {
  filterByLessons,
  lessonCounts,
  readLessons,
  writeLessons,
} from '../src/data/mis/lessonFilter.js'

const folder = new URL('../src/data/mis/past-papers/', import.meta.url)
const readPaper = (name) => JSON.parse(readFileSync(new URL(name, folder), 'utf8'))
const numbers = (questions) => questions.map(({ number }) => number)

for (const name of readdirSync(folder)) {
  const questions = readPaper(name)

  test(`${name}: each lesson shows only its own questions, and none are lost`, () => {
    let total = 0
    for (const { lesson, count } of lessonCounts(questions)) {
      const shown = filterByLessons(questions, [lesson])
      assert.equal(shown.length, count)
      assert.ok(shown.every((question) => question.lesson === lesson))
      total += count
    }
    assert.equal(total, questions.length)
  })

  test(`${name}: every scenario says which question it ends at`, () => {
    for (const { number, scenario } of questions) {
      if (scenario) assert.ok(scenario.lastQuestion >= number && scenario.lastQuestion <= questions.length)
    }
  })
}

test('several lessons can be chosen, and no lessons means all questions', () => {
  const questions = readPaper('2025-jan.json')
  const shown = filterByLessons(questions, [1, 2, 4])
  assert.deepEqual(
    numbers(shown),
    numbers(questions.filter(({ lesson }) => [1, 2, 4].includes(lesson))),
  )
  assert.equal(filterByLessons(questions, []), questions)
})

test('a scenario stays with its questions, and is shown once', () => {
  const questions = readPaper('2023-nov.json')
  const withScenario = (lessons) =>
    numbers(filterByLessons(questions, lessons).filter(({ scenario }) => scenario))
  assert.deepEqual(withScenario([1]), [1])
  assert.deepEqual(withScenario([2]), [2])
  assert.deepEqual(withScenario([7]), [3])
  assert.deepEqual(withScenario([2, 7]), [2])
  assert.deepEqual(withScenario([3]), [])
})

test('lessons in the page address are read safely', () => {
  const questions = readPaper('2022-nov.json')
  assert.deepEqual(readLessons('4,1,none,99,abc', questions), [1, 4, null])
  assert.deepEqual(readLessons(null, questions), [])
  assert.equal(writeLessons([1, 4, null]), '1,4,none')
})
