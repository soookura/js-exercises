import { TypeMap } from "./index.js";
import { test, expect } from "vitest";

const func = () => {
  return 1;
};
class Foo {
  constructor() {
    this.name = "so";
  }
}
// 正常系
test.each([
  [String, "string"],
  [Number, 123],
  [Boolean, true],
  [Symbol, Symbol("string")],
  [BigInt, 123n],
  [Object, { a: 1 }],
  [Function, func],
  [Array, [1, 2, 3]],
  [Foo, new Foo()],
  [Date, new Date()],
])("key: %p, value: %p", (key, value) => {
  const typeMap = new TypeMap();
  expect(() => typeMap.set(key, value)).not.toThrow(); // 実際にset関数も動作する
  expect(typeMap.get(key)).toBe(value);
});

// 異常系（代表的なものだけ）
test.each([
  [String, 123], // プリミティブ
  [Date, 123], // 既存クラス
  [Foo, 123], // 自作クラス
  [Object, null], // null, undefinedには対応するコンストラクタ関数がない
  [Object, undefined],
  ["string", 123], // keyにコンストラクタ関数を与えない場合
])("key: %p, value: %p", (key, value) => {
  const typeMap = new TypeMap();
  expect(() => typeMap.set(key, value)).toThrow(TypeError);
});

// 以下AI指摘で追加
test("map作成時に、不正な型定義のentriesを指定してもエラー", () => {
  expect(() => new TypeMap([[Date, "not a date"]])).toThrow(TypeError);
});
