import { TypedMap } from "./index.js";
import { test, expect } from "vitest";

test("entriesを指定しない場合は、空のマップを作成できる", () => {
  const newMap = new TypedMap("string", "number");
  expect(newMap.size).toBe(0);
});
test("インスタンス作成時にentriesを指定し、型が正しい場合はマップを作成できる", () => {
  const entries = [
    ["taro", 20],
    ["hanako", 23],
  ];
  const newMap = new TypedMap("string", "number", entries);
  expect(newMap.size).toBe(2);
  expect(newMap.has("taro")).toBe(true);
  expect(newMap.has("hanako")).toBe(true);
  expect(newMap.get("taro")).toBe(20);
  expect(newMap.get("hanako")).toBe(23);
});
test("作成したマップに、set()でエントリを追加できる", () => {
  const entries = [
    ["taro", 20],
    ["hanako", 23],
  ];
  const newMap = new TypedMap("string", "number", entries);
  newMap.set("ichiro", 30);
  expect(newMap.size).toBe(3);
  expect(newMap.has("ichiro")).toBe(true);
  expect(newMap.get("ichiro")).toBe(30);
});
test("インスタンス作成時、keyが指定された型でないとエラー", () => {
  const entries = [
    [1, 20],
    ["hanako", 23],
  ];
  expect(() => {
    new TypedMap("string", "number", entries);
  }).toThrow(TypeError);
});
test("インスタンス作成時、valueが指定された型でないとエラー", () => {
  const entries = [
    ["taro", "20"],
    ["hanako", 23],
  ];
  expect(() => {
    new TypedMap("string", "number", entries);
  }).toThrow(TypeError);
});
test("set()でマップに追加する際、keyが指定された型でないとエラー", () => {
  const entries = [
    ["taro", 20],
    ["hanako", 23],
  ];
  const newMap = new TypedMap("string", "number", entries);
  expect(() => {
    newMap.set(1, 30);
  }).toThrow(TypeError);
});
test("set()でマップに追加する際、valueが指定された型でないとエラー", () => {
  const entries = [
    ["taro", 20],
    ["hanako", 23],
  ];
  const newMap = new TypedMap("string", "number", entries);
  expect(() => {
    newMap.set("ichiro", "30");
  }).toThrow(TypeError);
});

// 以下はAIのアドバイスで以下のテスト追加
test("直接インスタンスのmapプロパティに書き込みはできない", () => {
  const newMap = new TypedMap("string", "number");
  expect(newMap.map).toBe(undefined);
});
test("set()のメソッドチェーンを使用しても型エラーは守られる", () => {
  const newMap = new TypedMap("string", "number");
  expect(() => {
    newMap.set("ichiro", 30).set("mako", "24");
  }).toThrow(Error);
});
