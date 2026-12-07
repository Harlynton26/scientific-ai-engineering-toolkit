# Numerical Reference Validation

## Background

Scientific software requires reliable methods for comparing computed results against reference values. Exact numerical equality is not always appropriate because floating-point arithmetic can introduce small representation differences.

This standalone demonstration is inspired by numerical verification practices used during Prithoria's development.

## Objective

Implement a deterministic TypeScript function that evaluates whether a computed value agrees with a reference value within an explicitly defined absolute tolerance.

## Mathematical Method

The absolute error is calculated as the absolute difference between the computed value and the reference value.

A result passes validation when its absolute error is less than or equal to the specified tolerance.

The tolerance must be finite, non-negative, and appropriate for the scientific application.

## Engineering Decisions

- Require finite numerical inputs.
- Reject invalid tolerance values.
- Include the exact tolerance boundary in accepted results.
- Support negative numerical values.
- Support exact equality when tolerance is zero.
- Avoid silently increasing tolerances to obtain passing results.
- Use deterministic mathematical logic rather than probabilistic AI evaluation.

## Implementation

- [Numerical validation module](../src/validation.ts)
- [Automated regression tests](../tests/validation.test.ts)

## Verification Results

Local automated testing completed on December 7, 2026.

| Test Scenario | Result |
|---|---|
| Identical values | Passed |
| Values within tolerance | Passed |
| Exact tolerance boundary | Passed |
| Values outside tolerance | Passed |
| Negative numerical values | Passed |
| Non-finite computed values | Passed |
| Non-finite reference values | Passed |
| Invalid tolerance values | Passed |
| Unequal values with zero tolerance | Passed |

Numerical validation suite: 9 of 9 tests passed.

Combined repository test suite: 18 of 18 tests passed.

## Reproduction

Install dependencies using `npm ci`.

Run automated tests using `npm test`.

Windows PowerShell users with restricted script execution can substitute `npm.cmd` for `npm`.

## Limitations

This implementation uses absolute tolerance only. It does not implement relative tolerance, uncertainty propagation, statistical significance testing, or scientific model calibration.

Agreement with a reference value does not independently establish scientific correctness.

The demonstration uses synthetic numerical inputs rather than live scientific observations or actual cross-language climatology calculations.

Floating-point representation may affect comparisons near decimal tolerance boundaries.

## Development Transparency

This example was developed through human-directed, AI-assisted engineering using ChatGPT, with local verification performed by Lynda Speece.

It demonstrates a reproducible numerical validation technique without exposing Prithoria's private production implementation.