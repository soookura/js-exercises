import {
  Warrior_class,
  MagicWarrior_class,
  Warrior_prototype,
  MagicWarrior_prototype,
} from "./index.js";
import { describe, test, expect } from "vitest";

describe("classを使った記法", () => {
  test("戦士は攻撃力 atk フィールドを持つ", () => {
    const warrior = new Warrior_class(100);
    expect(warrior.atk).toBe(100);
  });
  test("戦士の attack メソッドは atk の2倍の値を返す", () => {
    const warrior = new Warrior_class(100);
    expect(warrior.attack()).toBe(200);
  });
  test("魔法戦士は戦士を継承する", () => {
    const magicWarrior = new MagicWarrior_class(100, 200);
    expect(magicWarrior instanceof Warrior_class).toBe(true);
  });
  test("魔法戦士は魔力 mgc フィールドを持つ", () => {
    const magicWarrior = new MagicWarrior_class(100, 200);
    expect(magicWarrior.mgc).toBe(200);
  });
  test("魔法戦士の attack は戦士としての attack の値にそのインスタンスの mgc の値を加算した値を返す", () => {
    const magicWarrior = new MagicWarrior_class(100, 200);
    expect(magicWarrior.attack()).toBe(400); // 100*2 + 200
  });
});

describe("prototypeを使った記法", () => {
  test("戦士は攻撃力 atk フィールドを持つ", () => {
    const warrior = new Warrior_prototype(100);
    expect(warrior.atk).toBe(100);
  });
  test("戦士の attack メソッドは atk の2倍の値を返す", () => {
    const warrior = new Warrior_prototype(100);
    expect(warrior.attack()).toBe(200);
  });
  test("魔法戦士は戦士を継承する", () => {
    const magicWarrior = new MagicWarrior_prototype(100, 200);
    expect(magicWarrior instanceof Warrior_prototype).toBe(true);
  });
  test("魔法戦士は魔力 mgc フィールドを持つ", () => {
    const magicWarrior = new MagicWarrior_prototype(100, 200);
    expect(magicWarrior.mgc).toBe(200);
  });
  test("魔法戦士の attack は戦士としての attack の値にそのインスタンスの mgc の値を加算した値を返す", () => {
    const magicWarrior = new MagicWarrior_prototype(100, 200);
    expect(magicWarrior.attack()).toBe(400); // 100*2 + 200
  });
});
