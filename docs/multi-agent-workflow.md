# Human-Directed Multi-Agent Development Workflow

## Overview

During the development of Prithoria, I established a human-directed workflow incorporating multiple AI coding agents. Rather than relying on a single agent for every development task, I selected tools based on observed strengths, task complexity, implementation quality, communication efficiency, and resource availability.

The workflow relies on persistent repository context, explicit implementation instructions, targeted verification, and human approval.

## Agent Selection Strategy## Planning and Meta-Prompt Engineering

ChatGPT serves as the primary planning, architectural reasoning, and meta-prompt engineering environment within my development workflow.

Before assigning implementation tasks to coding agents, I use ChatGPT collaboratively to:

- Translate product concepts and scientific requirements into technical specifications.
- Explore architectural approaches and evaluate their trade-offs.
- Break complex development objectives into manageable implementation phases.
- Develop structured prompts for other coding agents.
- Define implementation boundaries, constraints, and acceptance criteria.
- Review agent completion reports and identify potential inconsistencies.
- Develop corrective prompts when implementations deviate from requirements.
- Examine scientific methodologies and establish appropriate validation requirements.
- Manage development priorities and prevent unnecessary scope expansion.

This creates a separation between planning, implementation, and verification. ChatGPT assists with developing the instructions that guide other coding agents, while I retain responsibility for selecting approaches, approving requirements, directing implementation, and evaluating results.

The resulting workflow combines meta-prompt engineering, persistent context management, human-directed task routing, iterative feedback, and verification.

AI-generated recommendations and implementation reports are treated as inputs requiring review rather than independently established facts.

Agent preferences developed through practical experience working within the same software project.

| Tool | Preferred Role | Observed Characteristics |
|---|---|---|
| ChatGPT | Planning, architecture, requirements, and implementation prompt development | Useful for translating product and scientific requirements into structured implementation tasks and reviewing development reports. |
| OpenAI Codex | Primary implementation agent | Preferred for larger, precisely defined implementation tasks involving substantial code changes across multiple files. |
| GitHub Copilot | Secondary implementation agent | Reliable alternative for implementation, code modifications, and continued development. |
| Google Antigravity | Interface implementation and testing | Particularly useful for UI development, browser-based verification, and testing workflows. |
| Kilo Code | Small, isolated implementation tasks | More effective when given narrowly scoped instructions. Larger tasks sometimes required additional direction, and lengthy completion reports increased review overhead. |

These observations reflect my experience with the tools during Prithoria's development. They are not results from a standardized comparative benchmark.

## Task Routing

Agent selection considers several factors:

- Implementation complexity.
- Number of affected files and dependencies.
- Required browser or visual verification.
- Scientific validation requirements.
- Ability to follow established repository instructions.
- Communication and review overhead.
- Available usage limits and computational resources.

Larger implementation tasks generally favor agents that have demonstrated consistent adherence to detailed requirements. Smaller corrections can be assigned to alternative agents without transferring unnecessary project context.

## Persistent Context Architecture

Two primary documents support development continuity:

**AGENTS.md**

Maintains stable development rules, scientific safeguards, scope restrictions, verification requirements, and approval boundaries.

**BETA-HANDOFF.md**

Maintains changing project context, implementation progress, known defects, validation results, release checkpoints, and outstanding tasks.

Separating stable instructions from changing project state reduces the need to reconstruct context when transitioning between agents.

## Implementation Lifecycle

### 1. Define the Requirement

Identify the defect, functional requirement, scientific constraint, or intended interface behavior.

### 2. Establish Implementation Boundaries

Prepare a structured implementation request containing:

- Task objective.
- Relevant repository context.
- Required behavior.
- Implementation restrictions.
- Acceptance criteria.
- Verification requirements.

### 3. Select an Agent

Choose an implementation agent according to task complexity, observed capabilities, and resource availability.

### 4. Execute the Approved Task

The agent reviews relevant repository instructions and source files before implementing changes within the authorized scope.

### 5. Review and Verify

Evaluate implementation reports, relevant code changes, automated tests, rendered interface behavior, and scientific outputs as appropriate.

Alternative AI tools may assist with reviewing implementation decisions or identifying potential defects. Their assessments do not replace direct verification.

### 6. Correct Deviations

When implementation deviates from requirements, issue targeted correction requests rather than permitting uncontrolled refactoring or scope expansion.

### 7. Maintain Development Continuity

Update shared handoff documentation to reflect implementation status, verification results, unresolved issues, and subsequent tasks.

### 8. Approve Release Actions

Commits, pushes, deployments, and broader release verification remain subject to explicit human approval.

## Human Responsibilities

My responsibilities within this workflow include:

- Defining product requirements and scientific constraints.
- Selecting appropriate development agents.
- Establishing implementation boundaries.
- Reviewing generated implementations and reported results.
- Identifying incorrect or incomplete behavior.
- Directing corrective iterations.
- Managing development priorities and resource constraints.
- Retaining authority over repository and deployment decisions.

## Limitations

This workflow is manually coordinated rather than programmatically orchestrated.

Repository instructions reduce ambiguity but do not guarantee agent compliance. AI-generated reviews can also contain errors, making automated testing, direct observation, and independent scientific validation essential.

Agent performance observations are qualitative and may change with model versions, configurations, task requirements, and available tools.

## Future Evaluation

Potential areas for systematic evaluation include:

- Instruction adherence.
- Unauthorized scope expansion.
- Regression frequency.
- Acceptance criteria completion.
- Context retention across handoffs.
- Corrective iterations required.
- Human review overhead.
- Computational resource consumption.

These metrics represent opportunities for future investigation, not completed experimental results.