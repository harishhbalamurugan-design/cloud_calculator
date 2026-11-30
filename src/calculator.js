
(function (root) {
  function assertNumbers(a, b) {
    if (typeof a !== 'number' || typeof b !== 'number' || Number.isNaN(a) || Number.isNaN(b)) {
      throw new TypeError('Both inputs must be valid numbers');
    }
  }
  // Rounds away floating-point noise such as 0.1 + 0.2 = 0.30000000000000004
  const clean = (n) => parseFloat(n.toPrecision(12));

  const Calculator = {
    add(a, b) { assertNumbers(a, b); return clean(a + b); },
    subtract(a, b) { assertNumbers(a, b); return clean(a - b); },
    multiply(a, b) { assertNumbers(a, b); return clean(a * b); },
    divide(a, b) {
      assertNumbers(a, b);
      if (b === 0) throw new RangeError('Cannot divide by zero');
      return clean(a / b);
    },
    calculate(op, a, b) {
      const fn = { '+': this.add, '-': this.subtract, '*': this.multiply, '/': this.divide }[op];
      if (!fn) throw new Error('Unknown operator: ' + op);
      return fn.call(this, a, b);
    },
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = Calculator;
  else root.Calculator = Calculator;
})(typeof window !== 'undefined' ? window : globalThis);