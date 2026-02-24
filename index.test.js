const { solve } = require('./index');

describe('solve', () => {
  test('должен возвращать строку', () => {
    const result = solve();
    expect(result).toBe('Hello, World!');
  });
});
