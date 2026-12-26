import { cache, slowFn } from "./index.js";
import { vi, test, expect } from "vitest";

// slowFnと同様の処理をモックする
const mockSlowFn = vi.fn((obj) => slowFn(obj));
const cachedMockSlowFn = cache(mockSlowFn);

test("cache", () => {
  const obj = { n: 10 };

  // 1. 初めて指定した引数の場合は、時間のかかる処理が実行される
  expect(cachedMockSlowFn(obj)).toBe(55);
  expect(mockSlowFn).toHaveBeenCalledTimes(1);

  // 2. キャッシュがある場合は、時間のかかる処理は実行されない
  expect(cachedMockSlowFn(obj)).toBe(55);
  expect(mockSlowFn).toHaveBeenCalledTimes(1); // 呼び出し回数が増えない

  // 3. 別のオブジェクトを引数にとると、再度時間にかかる処理が実行される
  const obj2 = { n: 5 };
  expect(cachedMockSlowFn(obj2)).toBe(15);
  expect(mockSlowFn).toHaveBeenCalledTimes(2);
});
