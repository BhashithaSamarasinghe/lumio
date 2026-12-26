import assert from 'node:assert/strict'
import { readdirSync, readFileSync } from 'node:fs'
import { test } from 'node:test'

const folder = new URL('../src/data/mis/written/', import.meta.url)
const files = readdirSync(folder).filter((name) => name.endsWith('.json'))

test('there are case study and essay files to check', () => {
  assert.ok(files.length > 0)
})

for (const file of files) {
  const paper = JSON.parse(readFileSync(new URL(file, folder), 'utf8'))

  for (const type of ['case', 'essay']) {
    test(`${file}: every ${type} question is complete`, () => {
      assert.ok(paper[type].length > 0)

      for (const { label, marks, title, text, parts } of paper[type]) {
        const total = parts.reduce((sum, part) => sum + part.marks, 0)
        assert.equal(total, marks, `${label}: the marks of the parts do not add up`)
        if (type === 'case') {
          assert.ok(title && text.length > 0, `${label}: the case study summary is missing`)
        }

        for (const { part, topic, lessons, question, answer } of parts) {
          const name = `${label} (${part})`
          assert.ok(question.length > 0, `${name}: question is missing`)
          assert.ok(answer.length > 0, `${name}: answer is missing`)
          assert.ok(topic, `${name}: topic is missing`)
          assert.ok(lessons.length > 0, `${name}: lesson is missing`)
          for (const { lesson, slides } of lessons) {
            assert.ok(lesson >= 1 && lesson <= 7, `${name}: lesson must be 1 to 7`)
            assert.ok(slides, `${name}: slides are missing`)
          }
          for (const { type: blockType, head, rows } of answer) {
            if (blockType !== 'table') continue
            assert.ok(rows.length > 0, `${name}: a table has no rows`)
            assert.ok(rows.every((row) => row.length === head.length), `${name}: a table row is uneven`)
          }
        }
      }
    })
  }
}
