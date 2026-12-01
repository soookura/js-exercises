export class PositiveNumber {
  constructor(x) {
    if (x <= 0) {
      throw new Error("require : x > 0");
    }
    this.x = x;
  }

  getX() {
    return this.x;
  }

  setX(x) {
    if (x <= 0) {
      throw new Error("require : x > 0");
    }
    this.x = x;
  }
}

export class NewPositiveNumber {
  constructor(x) {
    if (x <= 0) {
      throw new Error("require : x > 0");
    }

    this.getX = function () {
      return x;
    };

    this.setX = function (newNumber) {
      if (newNumber <= 0) {
        throw new Error("require : x > 0");
      }
      // 更新時の参照先は、常にコンストラクタ関数の引数になる
      x = newNumber;
    };
  }
}
