const square = (x) => x ** 2;
class NumberValue {
  constructor(num) {
    this.num = num;
  }
  getValue() {
    return this.num;
  }
}

module.exports = { square, NumberValue };
