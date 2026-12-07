import { describe, expect, it } from "vitest";
import { withinTolerance } from "../src/validation.js";

describe("Numerical reference validation", () => {
  it("accepts identical values", () => {
    expect(withinTolerance(20, 20, 0)).toBe(true);
  });

  it("accepts values within tolerance", () => {
    expect(
      withinTolerance(20.00003, 20, 0.0001)
    ).toBe(true);
  });

  it("accepts values exactly at the tolerance boundary", () => {
    expect(
      withinTolerance(10.125, 10, 0.125)
    ).toBe(true);
  });

  it("rejects values outside tolerance", () => {
    expect(
      withinTolerance(20.001, 20, 0.0001)
    ).toBe(false);
  });

  it("handles negative numerical values", () => {
    expect(
      withinTolerance(-5.01, -5, 0.02)
    ).toBe(true);
  });

  it("rejects non-finite actual values", () => {
    expect(() =>
      withinTolerance(NaN, 20, 0.001)
    ).toThrow(RangeError);
  });

  it("rejects non-finite reference values", () => {
    expect(() =>
      withinTolerance(20, Infinity, 0.001)
    ).toThrow(RangeError);
  });

  it("rejects invalid tolerances", () => {
    for (const tolerance of [-1, NaN, Infinity]) {
      expect(() =>
        withinTolerance(20, 20, tolerance)
      ).toThrow(RangeError);
    }
  });

  it("rejects unequal values when tolerance is zero", () => {
    expect(
      withinTolerance(20.001, 20, 0)
    ).toBe(false);
  });
});