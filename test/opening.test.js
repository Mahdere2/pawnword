const test = require('node:test')
const assert = require('node:assert/strict')
const { line, position, play } = require('../src/opening.js')

test('standard position and public solution', () => {
  const start = position(0)
  const rows = Array.from('87654321', rank =>
    Array.from('abcdefgh', file => start[file + rank] || '.').join(''))
  assert.deepEqual(rows, ['rnbqkbnr','pppppppp','........','........',
    '........','........','PPPPPPPP','RNBQKBNR'])
  assert.equal(line.map(m => m[2]).join(' '), 'e4 e5 Nf3 Nc6 Bc4 Bc5')
})

test('each prefix accepts just one of the 4096 square pairs, completion accepts none', () => {
  const keys = Array.from('abcdefgh').flatMap(f => Array.from('12345678', r => f + r))
  const solution = ['e2e4','e7e5','g1f3','b8c6','f1c4','f8c5']
  for (let step = 0; step <= 6; step++) {
    for (const a of keys) for (const b of keys) {
      assert.equal(play(step, a, b), step + Number(a + b === solution[step]))
    }
  }
})

test('each step moves only its own piece and leaves earlier snapshots intact', () => {
  for (const [step, [from, to]] of line.entries()) {
    const before = position(step)
    const expected = {...before}
    assert.equal(before[from], 'PpNnBb'[step])
    assert.equal(before[to], undefined)
    expected[to] = before[from]
    delete expected[from]
    assert.deepEqual(position(step + 1), expected)
    assert.deepEqual(position(step), before)
  }
})

test('bad positions fail explicitly', () => {
  for (const index of [-1, 7, NaN, 1.5]) assert.throws(() => position(index), RangeError)
})
