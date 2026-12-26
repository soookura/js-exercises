import { littleToBig, bigToLittle } from "./index.js";
import { describe, test, expect } from "vitest";

describe("littleToBig", () => {
  test("正常系", () => {
    const input = new Uint32Array([0x12345678, 0x87654321]);
    expect(littleToBig(input)).toEqual(
      new Uint32Array([0x78563412, 0x21436587]),
    );
  });

  test("配列の一部だけを切り出した Uint32Arrayでも正常に動く", () => {
    const original = new Uint32Array([0x12345678, 0x87654321]);
    const input = original.subarray(1); // 0x87654321のほうだけ入力
    expect(littleToBig(input)).toEqual(new Uint32Array([0x21436587]));
  });
});

describe("bigToLittle", () => {
  test("正常系", () => {
    const input = new Uint32Array([0x12345678, 0x87654321]);
    expect(bigToLittle(input)).toEqual(
      new Uint32Array([0x78563412, 0x21436587]),
    );
  });

  test("配列の一部だけを切り出した Uint32Arrayでも正常に動く", () => {
    const original = new Uint32Array([0x12345678, 0x87654321]);
    const input = original.subarray(1); // 0x87654321のほうだけ入力
    expect(bigToLittle(input)).toEqual(new Uint32Array([0x21436587]));
  });
});
