# Structured Implementation Request

## Context

This example demonstrates the structured meta-prompting approach used during Prithoria's development.

It reconstructs an implementation request from the documented requirements and implementation report for Milestone 7, Phase 3C: Historical Sea Surface Temperature Analysis.

## Agent Instructions

Read the repository's development instructions and relevant implementation documentation before beginning.

Inspect the existing sea surface temperature integration, shared visualization components, data retrieval architecture, and relevant tests.

Execute only the approved implementation scope.

## Objective

Implement historical sea surface temperature analysis for a single native geographic grid cell within the existing Ocean and Coastal Explorer.

Preserve existing scientific integrations and application functionality.

## Functional Requirements

- Support explicit geographic coordinate selection.
- Support coordinate and analysis-date transfer from the map inspector.
- Require explicit submission before retrieving numerical observations.
- Support predefined historical windows and custom inclusive UTC date ranges.
- Limit historical requests to a maximum of 31 calendar dates.
- Provide an interactive scientific chart and searchable, sortable observation table.
- Support research-ready CSV exports.
- Distinguish loading, unavailable, empty, partial coverage, and stale-data states.
- Prevent obsolete requests from overwriting current results.

## Scientific Requirements

- Preserve actual observation timestamps and geographic coordinates.
- Distinguish analyzed sea surface temperature products from direct observations and forecasts.
- Preserve valid zero and negative temperatures.
- Never fabricate missing observations or replace missing values with zero.
- Preserve quality flags, masks, units, and provenance.
- Do not interpolate missing historical records.
- Distinguish estimated analysis uncertainty from statistical confidence intervals.
- Avoid implying that nominal grid spacing guarantees effective spatial resolution.

## Implementation Boundaries

- Reuse existing components and retrieval infrastructure where appropriate.
- Preserve unrelated scientific integrations.
- Do not introduce additional dependencies or paid services.
- Do not expand into geographic-area histories or long-term climatology.
- Do not modify unrelated map rendering or navigation behavior.
- Do not commit, push, or deploy without explicit approval.

## Acceptance Criteria

| Requirement | Verification Method |
|---|---|
| Correct historical date handling | Unit tests covering date boundaries |
| Correct coordinate selection | Grid coordinate validation |
| Missing-data preservation | Scientific normalization tests |
| Accurate numerical output | Value and precision assertions |
| Correct request behavior | Cancellation and stale-state tests |
| Research-ready exports | Inspection of generated CSV contents |
| Functional interface | Desktop and mobile browser tests |
| Existing functionality preserved | Targeted regression tests |
| Type correctness | TypeScript validation |
| Actual upstream data delivery | Live-data integration verification |

## Failure Handling

Do not weaken existing assertions, fabricate observations, substitute unrelated datasets, or modify unrelated functionality to force successful verification.

If the upstream provider is unavailable, distinguish deterministic test success from live-data acceptance.

Report unresolved failures and preserve their context for subsequent development sessions.

## Required Completion Report

Report:

1. Implemented functionality.
2. Created and modified files.
3. Verification commands and actual results.
4. Failed checks and unresolved blockers.
5. Requirements not implemented.
6. Remaining acceptance requirements.

Do not claim complete acceptance when required verification remains outstanding.

## Prompt Engineering Rationale

The request separates objectives, functional requirements, scientific constraints, implementation boundaries, acceptance criteria, and reporting expectations.

This structure is intended to reduce ambiguity, constrain unintended changes, and make generated implementations easier to evaluate.

Persistent repository instructions establish general engineering standards, while task-specific prompts provide the context necessary for an individual implementation.

## Source and Transparency

This is a sanitized reconstruction based on Prithoria's documented Phase 3C implementation.

It is representative of my structured prompting methodology, not a verbatim historical prompt.

The associated handoff example records the implementation and its initial verification status.

See [Cross-Agent Development Handoff](agent-handoff-example.md) for the corresponding handoff example.