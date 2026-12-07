import { describe, expect, it } from "vitest";
import { validateObservation } from "../src/observations.js";

const metadata = {
  id: "synthetic-001",
  unit: "°C",
  timestamp: "2026-01-01T12:00:00Z",
  source: "Synthetic test dataset"
};

describe("Scientific observation validation", () => {
  it("preserves valid numerical observations", () => {
    const result = validateObservation({
      ...metadata,
      value: 23.456789
    });

    expect(result.status).toBe("valid");
    expect(result.value).toBe(23.456789);
  });

  it("preserves legitimate zero values", () => {
    const result = validateObservation({
      ...metadata,
      value: 0
    });

    expect(result.status).toBe("valid");
    expect(result.value).toBe(0);
  });

  it("preserves negative temperatures", () => {
    const result = validateObservation({
      ...metadata,
      value: -2.5
    });

    expect(result.status).toBe("valid");
    expect(result.value).toBe(-2.5);
  });

  it("preserves null as missing data", () => {
    const result = validateObservation({
      ...metadata,
      value: null
    });

    expect(result.status).toBe("missing");
    expect(result.value).toBeNull();
  });

  it("classifies undefined as missing data", () => {
    const result = validateObservation({
      ...metadata,
      value: undefined
    });

    expect(result.status).toBe("missing");
    expect(result.value).toBeNull();
  });

  it("rejects NaN", () => {
    const result = validateObservation({
      ...metadata,
      value: NaN
    });

    expect(result.status).toBe("invalid");
    expect(result.value).toBeNull();
  });

  it("rejects infinite values", () => {
    const result = validateObservation({
      ...metadata,
      value: Infinity
    });

    expect(result.status).toBe("invalid");
    expect(result.value).toBeNull();
  });

  it("rejects numeric strings without silent conversion", () => {
    const result = validateObservation({
      ...metadata,
      value: "23.5"
    });

    expect(result.status).toBe("invalid");
    expect(result.value).toBeNull();
  });

  it("preserves observation metadata and provenance", () => {
    const result = validateObservation({
      ...metadata,
      value: 15.2
    });

    expect(result).toEqual({
      ...metadata,
      value: 15.2,
      status: "valid"
    });
  });
});