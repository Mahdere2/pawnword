// Public demo line. The player moves both sides. Every accepted prefix is scripted.
(function (root) {
  const line = [
    ['e2', 'e4', 'e4'], ['e7', 'e5', 'e5'],
    ['g1', 'f3', 'Nf3'], ['b8', 'c6', 'Nc6'],
    ['f1', 'c4', 'Bc4'], ['f8', 'c5', 'Bc5']
  ].map(Object.freeze)
  Object.freeze(line)

  function position(step) {
    if (!Number.isInteger(step) || step < 0 || step > line.length) {
      throw new RangeError('Invalid opening step')
    }
    const squares = {}
    for (const [i, file] of Array.from('abcdefgh').entries()) {
      squares[file + '1'] = 'RNBQKBNR'[i]
      squares[file + '2'] = 'P'
      squares[file + '7'] = 'p'
      squares[file + '8'] = 'rnbqkbnr'[i]
    }
    for (const [from, to] of line.slice(0, step)) {
      squares[to] = squares[from]
      delete squares[from]
    }
    return squares
  }

  function play(step, from, to) {
    const move = line[step]
    if (move && move[0] === from && move[1] === to) return step + 1
    return step
  }

  const api = Object.freeze({ line, position, play })
  if (typeof module === 'object') module.exports = api
  else root.Opening = api
})(globalThis)
