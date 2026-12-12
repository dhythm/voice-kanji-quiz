import test from 'node:test'
import assert from 'node:assert/strict'
import Judge from './judge.js'

const entry = { kanji: '円', reading: 'えん', word: '百円', wordReading: 'ひゃくえん' }

test('カタカナと長音', () => assert.equal(Judge.normalize('コーヒー'), 'こーひー'))
test('空白と記号', () => assert.equal(Judge.normalize(' 「あ、　い。」★!'), 'あい'))

for (const input of ['ひゃくえん', 'ヒャクエン', ' 百円 ', 'ひゃく えん']) {
  test(input, () => assert.equal(Judge.isCorrect(input, entry), true))
}
for (const input of ['ごえん', 'えん', '百 円', '百円。']) {
  test(input, () => assert.equal(Judge.isCorrect(input, entry), false))
}
