import { PositiveNumber, NewPositiveNumber } from "./index.js";
import { describe, test, expect } from "vitest";

describe("PositiveNumber", () => {
  test("正の数でインスタンスを作成し、getXメソッドで値を取得できる", () => {
    const obj = new PositiveNumber(3);
    expect(obj.getX()).toBe(3);
  });

  test("インスタンス作成時に負の数は設定できない", () => {
    expect(() => {
      new PositiveNumber(-1);
    }).toThrow(Error);
  });

  test("setXメソッドで正の値を設定できる", () => {
    const obj = new PositiveNumber(3);
    obj.setX(2);
    expect(obj.getX()).toBe(2);
  });

  test("setXメソッドで負の値は設定できない", () => {
    const obj = new PositiveNumber(3);
    expect(() => {
      obj.setX(-2);
    }).toThrow(Error);
  });

  test("this.xに直接負の値を設定できてしまう", () => {
    const obj = new PositiveNumber(3);
    obj.x = -1;
    expect(obj.getX()).toBe(-1);
  });
});

describe("NewPositiveNumber", () => {
  test("正の数でインスタンスを作成し、getXメソッドで値を取得できる", () => {
    const obj = new NewPositiveNumber(3);
    expect(obj.getX()).toBe(3);
  });

  test("インスタンス作成時に負の数は設定できない", () => {
    expect(() => {
      new NewPositiveNumber(-1);
    }).toThrow(Error);
  });

  test("setXメソッドで正の値を設定できる", () => {
    const obj = new NewPositiveNumber(3);
    obj.setX(2);
    expect(obj.getX()).toBe(2);
  });

  test("setXメソッドで負の値は設定できない", () => {
    const obj = new NewPositiveNumber(3);
    expect(() => {
      obj.setX(-2);
    }).toThrow(Error);
  });

  test("フィールドxに値を直接設定できない", () => {
    const obj = new NewPositiveNumber(3);
    expect(obj.x).toBe(undefined); // クロージャによりインスタンスはプロパティ名xを持たない
    obj.x = -1;
    expect(obj.getX()).toBe(3); // メソッドで取得できる値は変わらない
  });
});
