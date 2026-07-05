function sum(...numbers) {
  for (const n of numbers) {
    if (typeof n !== 'number' || Number.isNaN(n)) {
      throw new TypeError(`sum() expects numbers, got: ${n}`);
    }
  }
  return numbers.reduce((total, n) => total + n, 0);
}

module.exports = { sum };
