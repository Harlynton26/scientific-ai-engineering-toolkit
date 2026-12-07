export function withinTolerance(
  actual: number,
  reference: number,
  tolerance: number
): boolean {
  if (!Number.isFinite(actual)) {
    throw new RangeError("Actual value must be finite.");
  }

  if (!Number.isFinite(reference)) {
    throw new RangeError("Reference value must be finite.");
  }

  if (!Number.isFinite(tolerance) || tolerance < 0) {
    throw new RangeError(
      "Tolerance must be finite and non-negative."
    );
  }

  const absoluteError = Math.abs(actual - reference);

  return absoluteError <= tolerance;
}