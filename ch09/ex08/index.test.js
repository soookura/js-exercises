import { Action, Normal, AlarmSet, AlarmSounding, Snoozing } from "./index.js";
import { describe, test, expect, beforeEach } from "vitest";

// メモ
// test.eachについて、メソッドを項目の表に入れる方法がわからなかったため
// 角括弧を用いることを、AIにアドバイスしてもらいました

describe("Normal", () => {
  let clock;
  beforeEach(() => {
    clock = new Normal();
  });
  test.each([
    { method: "setAlarm", nextAction: Action.NONE, nextClass: AlarmSet },
    { method: "cancelAlarm", nextAction: Action.NONE, nextClass: Normal },
    {
      method: "reachedToAlarmTime",
      nextAction: Action.NONE,
      nextClass: Normal,
    },
    { method: "snooze", nextAction: Action.NONE, nextClass: Normal },
    { method: "elapseSnoozeTime", nextAction: Action.NONE, nextClass: Normal },
  ])("Normal: $method", ({ method, nextAction, nextClass }) => {
    expect(clock[method]().action).toBe(nextAction); // 角括弧を使った呼び出し
    expect(clock[method]().next).toBeInstanceOf(nextClass);
  });
});

describe("AlarmSet", () => {
  let clock;
  beforeEach(() => {
    clock = new AlarmSet();
  });
  test.each([
    { method: "setAlarm", nextAction: Action.NONE, nextClass: AlarmSet },
    { method: "cancelAlarm", nextAction: Action.NONE, nextClass: Normal },
    {
      method: "reachedToAlarmTime",
      nextAction: Action.SOUND_ALARM,
      nextClass: AlarmSounding,
    },
    { method: "snooze", nextAction: Action.NONE, nextClass: AlarmSet },
    {
      method: "elapseSnoozeTime",
      nextAction: Action.NONE,
      nextClass: AlarmSet,
    },
  ])("AlarmSet: $method", ({ method, nextAction, nextClass }) => {
    expect(clock[method]().action).toBe(nextAction);
    expect(clock[method]().next).toBeInstanceOf(nextClass);
  });
});

describe("AlarmSounding", () => {
  let clock;
  beforeEach(() => {
    clock = new AlarmSounding();
  });
  test.each([
    { method: "setAlarm", nextAction: Action.NONE, nextClass: AlarmSounding },
    { method: "cancelAlarm", nextAction: Action.STOP_ALARM, nextClass: Normal },
    {
      method: "reachedToAlarmTime",
      nextAction: Action.NONE,
      nextClass: AlarmSounding,
    },
    { method: "snooze", nextAction: Action.STOP_ALARM, nextClass: Snoozing },
    {
      method: "elapseSnoozeTime",
      nextAction: Action.NONE,
      nextClass: AlarmSounding,
    },
  ])("AlarmSounding: $method", ({ method, nextAction, nextClass }) => {
    expect(clock[method]().action).toBe(nextAction);
    expect(clock[method]().next).toBeInstanceOf(nextClass);
  });
});

describe("Snoozing", () => {
  let clock;
  beforeEach(() => {
    clock = new Snoozing();
  });
  test.each([
    { method: "setAlarm", nextAction: Action.NONE, nextClass: Snoozing },
    { method: "cancelAlarm", nextAction: Action.NONE, nextClass: Normal },
    {
      method: "reachedToAlarmTime",
      nextAction: Action.NONE,
      nextClass: Snoozing,
    },
    { method: "snooze", nextAction: Action.NONE, nextClass: Snoozing },
    {
      method: "elapseSnoozeTime",
      nextAction: Action.SOUND_ALARM,
      nextClass: AlarmSounding,
    },
  ])("Snoozing: $method", ({ method, nextAction, nextClass }) => {
    expect(clock[method]().action).toBe(nextAction);
    expect(clock[method]().next).toBeInstanceOf(nextClass);
  });
});
