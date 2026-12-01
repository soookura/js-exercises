import {
  InstrumentedLinkedList_old,
  InstrumentedLinkedList_new,
} from "./index.js";
import { describe, it, expect } from "vitest";

describe("InstrumentedLinkedList_old", () => {
  it("#push", () => {
    const list = new InstrumentedLinkedList_old();
    list.push("A");
    expect(list.pushCount).toBe(1);
  });
  // 以下が失敗する
  it("#pushAll", () => {
    const list = new InstrumentedLinkedList_old();
    list.pushAll("A", "B");
    expect(list.pushCount).toBe(2);
  });
});

describe("InstrumentedLinkedList_new", () => {
  it("#push", () => {
    const list = new InstrumentedLinkedList_new();
    list.push("A");
    expect(list.pushCount).toBe(1);
  });
  it("#pushAll", () => {
    const list = new InstrumentedLinkedList_new();
    list.pushAll("A", "B");
    expect(list.pushCount).toBe(2);
  });
});
