export interface RawObservation {
  id: string;
  value: unknown;
  unit: string;
  timestamp: string;
  source: string;
}

interface ObservationMetadata {
  id: string;
  unit: string;
  timestamp: string;
  source: string;
}

export type ValidatedObservation = ObservationMetadata &
  (
    | { status: "valid"; value: number }
    | { status: "missing"; value: null }
    | { status: "invalid"; value: null }
  );

export function validateObservation(
  observation: RawObservation
): ValidatedObservation {
  const { value, ...metadata } = observation;

  if (value === null || value === undefined) {
    return {
      ...metadata,
      status: "missing",
      value: null
    };
  }

  if (typeof value !== "number" || !Number.isFinite(value)) {
    return {
      ...metadata,
      status: "invalid",
      value: null
    };
  }

  return {
    ...metadata,
    status: "valid",
    value
  };
}