# Scientific AI Engineering Toolkit
[![Continuous Integration](https://github.com/Harlynton26/scientific-ai-engineering-toolkit/actions/workflows/ci.yml/badge.svg)](https://github.com/Harlynton26/scientific-ai-engineering-toolkit/actions/workflows/ci.yml)
A practical portfolio demonstrating human-directed multi-agent engineering, meta-prompting, context management, scientific software validation, and reproducible development practices.

## Overview

This repository demonstrates engineering practices developed while building [Prithoria](https://prithoria.thalassovian.tech), a publicly accessible Earth science and geospatial research platform developed by Thalassovian Technologies.

My development approach combines AI-assisted implementation with structured requirements, persistent agent instructions, human oversight, deterministic scientific validation, and automated testing.

This repository contains documented workflows, sanitized engineering examples, and executable TypeScript demonstrations.

## Engineering Portfolio

### AI-Assisted Engineering

| Artifact | Description |
|---|---|
| [Multi-Agent Workflow](docs/multi-agent-workflow.md) | Agent selection, meta-prompting, context management, and human-directed task routing |
| [Agent Governance](examples/agent-governance.md) | Development constraints adapted from Prithoria's actual engineering instructions |
| [Structured Implementation Request](examples/implementation-request.md) | Reconstructed example of task-specific prompting and acceptance criteria |
| [Cross-Agent Handoff](examples/agent-handoff-example.md) | Development continuity, verification results, and unresolved blockers |
| [Repository Instructions](AGENTS.md) | Persistent governance for this public repository |

### Scientific Software and Testing

| Demonstration | Implementation | Tests |
|---|---|---|
| [Scientific Data Integrity](case-studies/scientific-data-integrity.md) | [Source](src/observations.ts) | [Tests](tests/observations.test.ts) |
| [Numerical Reference Validation](case-studies/numerical-validation.md) | [Source](src/validation.ts) | [Tests](tests/validation.test.ts) |

Additional documentation: [Repository Architecture](docs/architecture-overview.md)

## Multi-Agent Development Strategy

My development workflow incorporates multiple AI tools selected according to task requirements, observed capabilities, and resource availability.

| Tool | Primary Role |
|---|---|
| ChatGPT | Planning, architectural reasoning, meta-prompting, and implementation review |
| OpenAI Codex | Larger, precisely scoped implementation tasks |
| GitHub Copilot | Secondary implementation and code modifications |
| Google Antigravity | Interface development and testing |
| Kilo Code | Smaller, isolated implementation tasks |

The workflow is manually coordinated through persistent repository instructions, shared handoff documentation, structured implementation requests, and explicit human approval.

It is not an autonomous multi-agent orchestration framework.

## Core Engineering Principles

- Human authority over implementation scope and release decisions.
- Persistent context across development sessions.
- Explicit requirements and acceptance criteria.
- Scientific data integrity and provenance preservation.
- Strict TypeScript typing.
- Deterministic numerical validation.
- Automated regression testing.
- Transparent reporting of failures and limitations.
- Security-conscious and resource-efficient development.

## Verification

The initial executable demonstrations were tested locally on December 7, 2026.

| Test Suite | Local Results |
|---|---|
| Scientific observation validation | 9/9 passed |
| Numerical reference validation | 9/9 passed |
| Combined automated test suite | 18/18 passed |

Continuous integration is configured through GitHub Actions to execute TypeScript validation and automated tests.

## Getting Started

Requirements:

- Node.js 26.12.1
- npm

Install the locked dependencies:

```bash
npm ci
```

Run strict TypeScript validation:

```bash
npm run typecheck
```

Execute the automated tests:

```bash
npm test
```

Run both verification steps:

```bash
npm run check
```

Windows PowerShell users with restricted script execution can substitute `npm.cmd` for `npm`.

## Technology Stack

- TypeScript
- Node.js
- Vitest
- npm
- Git and GitHub
- GitHub Actions

The toolkit requires no API credentials, external scientific services, databases, or paid infrastructure.

## Applied Project: Prithoria

Prithoria is an Earth science and geospatial research platform supporting scientific observations, environmental data exploration, spatial investigation, interactive mapping, and research-ready exports.

Its technology stack includes React, TypeScript, Vite, Node.js, MapLibre GL JS, H3, Cloudflare Workers, KV, and TanStack Query.

**Live platform:** [prithoria.thalassovian.tech](https://prithoria.thalassovian.tech)

## About Me

I'm Lynda Speece, an independent software developer and undergraduate geosciences student at Southern New Hampshire University.

My interests include:

- AI-assisted software engineering
- Context engineering and meta-prompting
- AI agent evaluation
- Scientific computing
- Geospatial technology
- Reliable computational systems

I am actively developing my programming and software engineering skills while building practical applications that connect Earth science, data analysis, and emerging AI technologies.

## Transparency and Limitations

This portfolio distinguishes human-directed decisions, AI-assisted implementation, documented historical results, and locally verified executable demonstrations.

Reconstructed examples are explicitly identified. Qualitative observations about coding agents are not presented as controlled performance benchmarks.

The executable demonstrations use synthetic data and do not establish the accuracy of a scientific model or live scientific data delivery.

Private production source code, sensitive infrastructure details, credentials, and unpublished research are excluded.

The original Prithoria repository remains separate from this portfolio.