import { describe, expect, it } from "vitest";
import { merge } from "../src/merge.js";

describe("merge", () => {
  it("merges 3 collections", () => {
    expect(merge([0, 3, 6], [0, 2, 4], [7, 5, 1, 0])).toEqual([0, 0, 0, 1, 2, 3, 4, 5, 6, 7]);
  });

  it("returns empty array when all are empty", () => {
    expect(merge([], [], [])).toEqual([]);
  });

  it("works when only one collection has data", () => {
    expect(merge([0, 1, 2], [], [])).toEqual([0, 1, 2]);
    expect(merge([], [0, 1, 2], [])).toEqual([0, 1, 2]);
    expect(merge([], [], [2, 1, 0])).toEqual([0, 1, 2]);
  });

  it("keeps duplicates", () => {
    expect(merge([0, 1, 1], [1, 2], [2, 1, 0])).toEqual([0, 0, 1, 1, 1, 1, 2, 2]);
  });

  it("works with different lengths", () => {
    expect(merge([5], [0, 1, 2, 3, 4], [100, 6])).toEqual([0, 1, 2, 3, 4, 5, 6, 100]);
  });

  it("does not change the inputs", () => {
    const a = [0, 2];
    const b = [1, 3];
    const c = [5, 4];
    merge(a, b, c);
    expect(a).toEqual([0, 2]);
    expect(b).toEqual([1, 3]);
    expect(c).toEqual([5, 4]);
  });
});
