import assert from 'node:assert/strict'
import { readdirSync, readFileSync } from 'node:fs'
import { test } from 'node:test'

const dataFolder = new URL('../src/data/mis/', import.meta.url)
const files = ['past-papers', 'practice-quizzes'].flatMap((folder) => {
  const names = readdirSync(new URL(`${folder}/`, dataFolder)).filter((name) => name.endsWith('.json'))

  test(`${folder}: there are question files to check`, () => {
    assert.ok(names.length > 0)
  })

  return names.map((name) => `${folder}/${name}`)
})

for (const file of files) {
  const questions = JSON.parse(readFileSync(new URL(file, dataFolder), 'utf8'))

  test(`${file}: questions are numbered in order from 1`, () => {
    assert.ok(questions.length > 0)
    assert.deepEqual(
      questions.map(({ number }) => number),
      questions.map((_, index) => index + 1),
    )
  })

  test(`${file}: every question is complete`, () => {
    for (const { number, text, options, answer, lesson, slide, reason } of questions) {
      const label = `question ${number}`
      assert.ok(text.length > 0 && text.every((line) => line.trim()), `${label}: text is missing`)
      assert.equal(options.length, 4, `${label}: must have 4 options`)
      assert.ok(options.every((option) => option.trim()), `${label}: an option is empty`)
      assert.equal(new Set(options).size, 4, `${label}: two options are the same`)
      assert.ok([0, 1, 2, 3].includes(answer), `${label}: answer must be 0 to 3`)
      assert.ok(reason.trim(), `${label}: reason is missing`)
      // A question that is not in the lecture notes has no lesson and no slide.
      if (lesson === null) {
        assert.equal(slide, null, `${label}: has a slide but no lesson`)
      } else {
        assert.ok(lesson >= 1 && lesson <= 7, `${label}: lesson must be 1 to 7`)
        assert.ok(Number.isInteger(slide) && slide > 0, `${label}: slide is missing`)
      }
    }
  })
}
