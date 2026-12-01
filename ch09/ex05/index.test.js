import { instanceOf } from "./index.js";
import { test, expect } from "vitest";

// 継承関係にあるクラス(Base → A → B)
class Base {
  constructor(num) {
    this.num = num;
  }
  getValue() {
    return this.num;
  }
}

class A extends Base {
  constructor(num) {
    super(num);
  }
  getValue() {
    return super.getValue() + 1;
  }
}

class B extends A {
  constructor(num) {
    super(num);
  }
  getValue() {
    return super.getValue() + 1; // BaseでのgetValue+2
  }
}

// 継承関係にないクラスC
class C {
  constructor(num) {
    this.num = num;
  }
  getValue() {
    return this.num + 2;
  }
}

test("インスタンスとそれが直接継承したクラスの場合、trueを返す", () => {
  const a = new A(1);
  const b = new B(1);
  expect(instanceOf(a, Base)).toBe(true);
  expect(instanceOf(b, A)).toBe(true);
});
test("多段に継承したクラスのインスタンスも、基底クラスに対してtrueを返す", () => {
  const b = new B(1);
  expect(instanceOf(b, Base)).toBe(true);
});
test("継承関係にないインスタンスとクラスの場合、falseを返す", () => {
  const c = new C(1);
  expect(instanceOf(c, Base)).toBe(false);
  expect(instanceOf(c, A)).toBe(false);
  expect(instanceOf(c, B)).toBe(false);
});
