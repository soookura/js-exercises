import {
  getDaysInMonth,
  countWeekdays,
  getDayOfWeek,
  getFirstDayOfLastMonth,
} from "./index.js";
import { describe, test, expect, beforeEach, afterEach, vi } from "vitest";

describe("特定の年と月(1-12)を数値の引数で受け取り、その月の日数を返す関数", () => {
  test("正常系", () => {
    expect(getDaysInMonth(2027, 1)).toBe(31);
  });
});

describe("期間の開始日と終了日を'YYYY-MM-DD'形式の日付で二つ引数で受け取り、その期間(開始日と終了日を含む)の土日以外の日数を返す関数", () => {
  test("正常系", () => {
    expect(countWeekdays("2027-01-01", "2027-01-10")).toBe(6);
    expect(countWeekdays("2026-12-28", "2027-01-05")).toBe(7); // 月をまたぐ
  });
});

describe("'YYYY-MM-DD'形式の日付とロケールを引数で受け取り、その日の曜日をロケールの形式の文字列で返す関数", () => {
  test("正常系", () => {
    expect(getDayOfWeek("2027-01-01", "ja-JP")).toBe("金曜日");
    expect(getDayOfWeek("2027-01-01", "en-US")).toBe("Friday");
  });
});

describe("ローカルのタイムゾーンにおいて先月 1 日 0 時 0 分 0 秒の Date オブジェクトを返す関数", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2027-01-30"));
  });
  afterEach(() => {
    vi.useRealTimers();
  });
  test("正常系", () => {
    expect(getFirstDayOfLastMonth()).toEqual(new Date("2026-12-01T00:00:00"));
  });
});
