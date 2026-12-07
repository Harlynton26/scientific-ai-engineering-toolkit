# Agent Governance: Prithoria Case Study

## Background

Prithoria is a geospatial research platform developed by Thalassovian Technologies using React, TypeScript, Vite, Node.js, MapLibre GL JS, Cloudflare Workers, KV, TanStack Query, and H3.

Development incorporates multiple AI coding agents within a human-directed engineering workflow.

As the application grew in complexity, persistent repository-level instructions were established to maintain consistent development standards, preserve scientific integrity, control implementation scope, and reduce unintended changes across agent sessions.

## Governance Architecture

The development workflow separates two types of persistent context:

- `AGENTS.md`: Stable engineering rules, implementation constraints, scientific safeguards, and verification requirements.
- `BETA-HANDOFF.md`: Changing project context, implementation status, unresolved defects, release checkpoints, and next tasks.

This separation supports continuity when transitioning between coding agents without repeatedly reconstructing the project's requirements and development history.

## Human Authority and Scope Control

The following rules are adapted from Prithoria's actual development instructions:

1. Execute only the explicitly approved task.
2. Inspect only relevant files and dependencies.
3. Treat the implementation prompt as approval for its exact scope.
4. Obtain approval before expanding that scope.
5. Prefer the smallest effective correction.
6. Preserve existing functionality and working-tree changes.
7. Do not redesign or refactor unrelated components.
8. Do not install dependencies or introduce services without approval.
9. Do not expose credentials, secrets, or private configuration.
10. Maintain strict TypeScript typing.
11. Do not commit, push, or deploy without explicit approval.
12. Stop and report unresolved uncertainty rather than inventing requirements.

## Scientific Integrity Constraints

Scientific applications require additional safeguards beyond conventional software functionality.

Agents must:

- Preserve original numerical precision in calculations and machine-readable exports.
- Preserve observations, geometry, identifiers, timestamps, units, uncertainty, quality flags, and provenance.
- Never fabricate missing observations or replace missing values with zero.
- Distinguish observations from derived results and dataset references.
- Never classify unavailable or unvalidated evidence as verified observations.
- Preserve scientific validation warnings.
- Avoid implying causation from correlation or spatial co-occurrence.
- Never silently alter scientific algorithms, thresholds, baselines, or analytical methods.
- Preserve geographic coverage, temporal resolution, and data limitations.

## Verification Strategy

Verification requirements depend on the nature of the approved implementation.

| Change Type | Required Verification |
|---|---|
| Documentation | Relevant content and consistency review |
| Text and styling | Rendered interface inspection |
| Functional correction | Targeted regression tests and affected TypeScript checks |
| Scientific computation | Numerical results, classifications, metadata, and scientific assumptions |
| Data export | Inspection of actual generated output |
| Production release | Separately approved regression, build, and deployment verification |

Additional verification constraints include:

- Passing component tests does not establish visual correctness.
- Do not automatically execute unrelated test suites.
- If verification fails, make no more than two distinct diagnostic attempts before reporting the blocker.
- Do not weaken assertions or increase timeouts merely to obtain passing results.
- Distinguish implementation completion from verified acceptance.

## Completion and Handoff Protocol

After each implementation task, agents are required to report:

- Changes implemented.
- Modified files.
- Verification performed and results.
- Requested changes not implemented.
- Outstanding blockers or unverified behavior.

The relevant handoff documentation is updated when implementation status changes, preserving context for subsequent development sessions.

## Engineering Rationale

This approach is intended to address common risks associated with AI-assisted software development:

- Uncontrolled implementation scope.
- Context loss between agent sessions.
- Unnecessary architectural changes.
- Unsupported completion claims.
- Scientific data corruption.
- Regression introduction.
- Excessive resource consumption.
- Unauthorized infrastructure or deployment changes.

Repository instructions guide agent behavior but do not guarantee compliance. Human review, automated testing, and independent validation remain necessary.

## Limitations

This workflow is human-directed and document-driven. It does not constitute an autonomous multi-agent orchestration framework.

The effectiveness of individual governance rules has not been quantified through a controlled comparative study.

## Source and Transparency

This case study is adapted from Prithoria's actual December 2026 development instructions.

Project-specific interface details, internal routes, infrastructure configurations, and unpublished research have been excluded.

The original private repository remains separate from this public portfolio.