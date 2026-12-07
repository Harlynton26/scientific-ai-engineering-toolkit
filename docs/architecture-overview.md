# Repository Architecture

## Design Objective

The Scientific AI Engineering Toolkit is a lightweight, reproducible technical portfolio demonstrating human-directed AI-assisted engineering practices and scientific software validation.

The architecture intentionally avoids unnecessary application frameworks, external services, databases, and infrastructure.

## Technology Stack

| Technology | Responsibility |
|---|---|
| TypeScript | Strictly typed implementation and scientific validation |
| Node.js | Runtime environment |
| Vitest | Automated unit and regression testing |
| npm | Dependency management and verification scripts |
| Markdown | Engineering documentation and case studies |
| Git and GitHub | Version control and public technical portfolio |

## Repository Structure

| Directory or File | Responsibility |
|---|---|
| `src/` | Standalone scientific validation implementations |
| `tests/` | Automated verification of implementation behavior |
| `docs/` | Architecture and development methodology |
| `examples/` | Agent governance, implementation requests, and handoff examples |
| `case-studies/` | Engineering decisions, verification results, and limitations |
| `AGENTS.md` | Persistent repository-level agent instructions |
| `README.md` | Repository introduction and navigation |
| `package.json` | Project configuration and executable scripts |
| `package-lock.json` | Reproducible dependency resolution |
| `tsconfig.json` | Strict TypeScript compiler configuration |

## Architectural Principles

### Separation of Responsibilities

Functional implementations are separated from automated tests, engineering documentation, and agent instructions.

This allows each implementation to be evaluated independently while preserving the context behind its development.

### Deterministic Scientific Validation

Scientific measurement classification and numerical comparison use deterministic TypeScript functions rather than probabilistic AI inference.

AI coding agents may assist with implementation, but scientific validation relies on explicit rules, mathematical operations, and reproducible assertions.

### Strict Type Safety

TypeScript is configured to enforce strict typing, explicit handling of potentially missing indexed values, and precise optional property semantics.

Runtime validation supplements compile-time type checking where external measurement values cannot be assumed to be valid.

### Reproducibility

Project dependencies are recorded in a lockfile. Verification commands are defined in the project manifest so implementations can be tested consistently across development environments.

### Human-Directed Development

Persistent agent instructions establish implementation boundaries, verification requirements, privacy constraints, and approval rules.

Development decisions and AI-assisted implementation are documented separately from verified results.

## Functional Modules

### Scientific Observation Validation

Classifies measurement values as valid, missing, or invalid while preserving supplied observation metadata.

- [Implementation](../src/observations.ts)
- [Automated tests](../tests/observations.test.ts)
- [Engineering case study](../case-studies/scientific-data-integrity.md)

### Numerical Reference Validation

Evaluates numerical agreement using explicitly defined absolute tolerances.

- [Implementation](../src/validation.ts)
- [Automated tests](../tests/validation.test.ts)
- [Engineering case study](../case-studies/numerical-validation.md)

## Verification Workflow

1. Define implementation requirements and acceptance criteria.
2. Implement the approved functionality.
3. Perform TypeScript validation.
4. Execute automated regression tests.
5. Review results and outstanding limitations.
6. Document verified behavior.
7. Approve repository changes.

## Security and Privacy Boundaries

The toolkit does not require API credentials, external scientific data services, user accounts, or paid infrastructure.

Executable examples use synthetic data and standalone implementations rather than private production source code.

## Relationship to Prithoria

The toolkit demonstrates selected engineering practices established during Prithoria's development.

It is not a copy of Prithoria, its production architecture, or its independent scientific research engine.

The two repositories remain separate.