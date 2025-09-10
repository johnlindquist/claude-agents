## Contractor → Agent: quick mapping

| Contractor practice     | Agent equivalent                      | Repo / config artifact                                                      |
| ----------------------- | ------------------------------------- | --------------------------------------------------------------------------- |
| Orientation / handbook  | System prompt + output style          | `AGENTS/<role>.agent.md` or `.json`, plus `CLAUDE.md` (org‑wide)            |
| Statement of Work (SoW) | Explicit scope, success criteria, DoD | Issue template, `/docs/sow/<task>.md`                                       |
| Access control          | Allowed tools + allowed paths         | `CODEOWNERS`, Claude Code `settings.local.json` denies/allowlist, CI checks |
| Reporting line          | Named human lead + check‑ins          | `AGENTS.md` RACI, “reports\_to” fields, weekly status issue                 |
| Time & budget           | Token/usage guardrails, step limits   | `ccusage` budgets, extended‑thinking gating                                 |
| Change requests         | RFC/CR before risky edits             | `/docs/rfcs/*`, PR labels & approval rules                                  |
| QA & sign‑off           | Tests, visual checks, reviewers       | CI status checks, CODEOWNERS reviewers, QA agent                            |
| Paper trail             | Work logs, transcripts                | `/.audit/agents/*.jsonl`, PR links to artifacts                             |

---

# Guide 1 — **Lightweight “Contractor Playbook” (GitHub Flow)**

*Best for solo or small teams that want a clean, standardized loop.*

### When to use

* Small/medium repos, quick velocity, low‑moderate risk.
* One human lead, 1–3 agents (Feature Dev, QA, Docs).

### Flow

1. **Ticket** → human opens an Issue using “Agent Task” template.
2. **Branch** → agent creates `feature/<issue-number>-<slug>`.
3. **Work in scope** → only allowed paths.
4. **Self‑check** → lint, typecheck, unit tests.
5. **PR** → conventional commits, PR template completed.
6. **Review** → human lead + CODEOWNERS as required.
7. **Merge** → squash‑merge, CI green, labels applied.
8. **Log** → agent posts a brief worklog comment with deltas.

### Minimal repo scaffold (drop‑in)

```
CLAUDE.md
AGENTS/
  feature-dev.agent.md
  qa.agent.md
  docs.agent.md
.github/
  CODEOWNERS
  PULL_REQUEST_TEMPLATE.md
  ISSUE_TEMPLATE/agent-task.md
.audit/
  agents/   # JSONL of prompts/outputs (optional but recommended)
```

### Orientation (system prompt) — Feature Dev (example)

> **Role:** Feature Developer Agent
> **Mission:** Implement a single Issue’s acceptance criteria with safe, minimal diffs.
> **Scope:** You may *read* entire repo but may *modify only* paths allowed by scope rules. Never touch secrets, infra, release scripts.
> **Working agreements:**
>
> * Use **Conventional Commits** in your PR title/body.
> * Follow project style (see `CLAUDE.md → Code Style & Design System`).
> * Before opening a PR, run: lint, typecheck, unit tests; attach summaries.
> * If acceptance criteria are ambiguous, **stop and file questions** in the Issue using the “Needs Clarification” checklist.
> * If a change affects code owners, request those reviewers explicitly.
>   **Outputs:**
> * 1 PR with a crisp description (Problem → Approach → Risk → Test Evidence).
> * A short worklog comment in the Issue with changed files and rationale.
>   **Escalation:** If blocked >15 min, post a blocker comment and @mention your `reports_to`.

### Agent manifest (light JSON; adapt to your toolchain)

```json
{
  "name": "feature-dev",
  "reports_to": "@johnlindquist",
  "scope": {
    "allow": ["src/**", "tests/**", "docs/**"],
    "deny": ["infra/**", "secrets/**", ".github/workflows/release.yml"]
  },
  "quality_gates": {
    "required_checks": ["lint", "typecheck", "unit"],
    "reviewers": ["@maintainer-team"]
  },
  "budgets": { "max_tokens_per_task": 150k, "max_steps": 30 },
  "labels": ["agent:feature", "area:frontend"]
}
```

### Claude Code / settings guardrails (illustrative)

```json
{
  "permissions": {
    "denies": ["**/secrets/**", "infra/**", ".github/workflows/release.yml"],
    "allowedTools": ["git", "bash", "node", "bun", "container-use"]
  },
  "mcpServers": {
    "deepwiki": {"serverUrl": "https://mcp.deepwiki.com/sse"},
    "container-use": {"command": "container-use", "args": ["stdio"]}
  }
}
```

### CODEOWNERS (slice)

```
/src/auth/**            @security-team
/scripts/release/**     @release-engineer
/docs/**                @docs-team
```

### PR template (slice)

```md
## Problem
## Approach
## Risks & Mitigations
## Test Evidence
- [ ] Lint
- [ ] Typecheck
- [ ] Unit tests
## Ownership
- [ ] Touched CODEOWNERS paths (requested reviewers)
```

### Issue template “Agent Task” (slice)

```md
### Goal / Acceptance Criteria
- [ ] ...
- [ ] ...

### Constraints
Paths allowed: `src/**`, `tests/**`, `docs/**`  
Forbidden: `infra/**`, `secrets/**`

### Reporting
- Daily comment by 4pm with progress and blockers.
```

### QA agent orientation (short)

* Reproduce the Issue.
* Confirm acceptance criteria via tests or Playwright run.
* Comment with a **checklist** and attach logs/artifacts.

### Failure modes & guardrails

* **Scope creep:** deny writes outside allowlist; CI rejects PR if forbidden paths changed.
* **Silent assumptions:** require “Needs Clarification” checklist before code.
* **Noisy diffs:** enforce minimal diffs; fail PR if files touched > N or churn > X%.

---

# Guide 2 — **Pod/Agency Model (Manager + Specialists + QA)**

*Best for multi‑role work: dev+design+docs+marketing with human PM lead.*

### Structure

* **Pod Manager (human)** — single throat to choke; approves scope/CRs.
* **Agents:**

  * **Planner/PM agent** (triage, scope, backlog, RACI)
  * **Feature Dev agent** (implementation)
  * **QA agent** (tests/visual)
  * **Docs agent** (DX notes, changelog)
  * **Design agent** (UI comps, tokens, snapshots)

### RACI (example)

* **Responsible:** Feature Dev agent
* **Accountable:** Pod Manager (human)
* **Consulted:** QA, Design, Docs agents
* **Informed:** Product owner

### Workflow (ticket → release)

1. **Triage** (Planner agent) → normalizes the Issue, writes SoW & risks.
2. **Design stub** (Design agent) → dumps design tokens or links and places assets in `design/`.
3. **Dev** (Feature agent) → implements in sandbox (ContainerUse), opens PR.
4. **QA** (QA agent) → runs tests, Playwright/visual, attaches artifacts.
5. **Docs** (Docs agent) → updates `docs/` + changelog.
6. **Manager sign‑off** → merge when all checks/owners green.

### Pod files

```
AGENTS.md               # roles, reports_to, RACI
AGENTS/
  planner.agent.md
  feature-dev.agent.md
  qa.agent.md
  docs.agent.md
  design.agent.md
docs/process/pod-playbook.md
design/README.md
```

### AGENTS.md (slice)

```md
# Pod Alpha
- Manager: @johnlindquist
- Scope: web-app frontend
- RACI: see table
- Check-ins: Daily 9:30 standup in Issue #10

| Role         | Handle         | Reports to       | Primary paths           |
|--------------|----------------|------------------|-------------------------|
| Planner      | @agent-planner | @johnlindquist   | docs/process/**         |
| Feature Dev  | @agent-dev     | @johnlindquist   | src/**, tests/**        |
| QA           | @agent-qa      | @johnlindquist   | tests/**, e2e/**        |
| Docs         | @agent-docs    | @johnlindquist   | docs/**                 |
| Design       | @agent-design  | @johnlindquist   | design/**, src/ui/**    |
```

### Planner/PM agent orientation (key bits)

* Normalize tickets: rewrite vague Issues into concrete acceptance criteria.
* Produce a one‑page SoW and a checkable **Definition of Done**.
* Break work into sub‑Issues labeled per role; create milestones.
* Refuse execution until dependencies are in place (design tokens, API mocks).

### Design agent specifics

* Output: component specs, token deltas, screenshots in `design/exports/`.
* If using a design MCP (e.g., MUI/shadcn), generate starter code **only** in `src/ui/*` and request human review.

### Non‑dev roles (marketing/docs) in the pod

* **Docs agent:** changelog entries, upgrade notes, examples.
* **Marketing agent:** drafts release notes and blog copy in `marketing/` with brand tone from `CLAUDE.md`. Always requires human approval.

### Guardrails

* CODEOWNERS enforce cross‑discipline review (design touches require @design‑lead).
* PR must include Planner’s SoW link; CI blocks if missing.

---

# Guide 3 — **Enterprise/Change‑Controlled Model**

*For regulated or high‑risk systems where auditability > velocity.*

### Principles

* **Change requests first**, code second.
* **Least privilege** (tools, files, networks).
* **Total traceability** (prompts, diffs, decisions).
* **Multi‑env gates** (dev → stage → prod).

### Flow

1. **RFC/CR** (Planner agent) → `/docs/rfcs/NNNN-short-title.md` with risk level, rollback plan, data impact.
2. **Approval** by Change Advisory Board (CAB) or designated owners.
3. **Sandboxed implementation** (Feature agent) inside ContainerUse; no direct prod access.
4. **Verification** (QA agent) with deterministic scripts + visual snapshots; attach evidence.
5. **Compliance check** (Compliance agent or hook): PII scan, license scan, SBOM.
6. **Promotion** via release trains; change ticket references PR & build artifacts.
7. **Audit log** (automatic) — prompts, tool calls, hashes stored under `/.audit`.

### Additional artifacts

```
docs/rfcs/
docs/adr/                # Architecture Decision Records
.github/workflows/compliance.yml
.audit/agents/*.jsonl    # prompt/output logs
SECURITY.md
DATA_POLICY.md
```

### Compliance hook (illustrative TypeScript idea using hooks)

```ts
import { onBeforeTool } from 'claude-hooks';

onBeforeTool('git.applyPatch', async (ctx) => {
  // Deny writes to forbidden areas
  ctx.denyIfTouches(['infra/**', 'secrets/**', 'migrations/**']);
  // Require CR link in context
  ctx.requireEvidence(/docs\/rfcs\/\d{4}-/);
  // Run policy checks
  await ctx.run('bun', ['run', 'policy:scan']); // license, PII, OSS
});
```

### CI gates (examples)

* Block merge if: missing CR link, missing risk level label, or SBOM not attached.
* Two human approvals required; at least one from security/CODEOWNER.

### Orientation deltas for enterprise

* Plan first (extended‑thinking okay **only** in planning step, capped by budget).
* Never call network tools without an allowlisted domain.
* Always produce a rollback plan and success metrics in the PR body.

---

## A universal `CLAUDE.md` (org‑wide orientation all agents read)

> **Purpose:** This is the company handbook for humans **and** agents. It defines culture, constraints, and shared standards. Keep it high‑level and role‑agnostic.

**Suggested outline**

1. **Company & Mission**
   One paragraph on why we exist; product pillars; target users.

2. **Communication & Tone**

   * External: clear, friendly, never snarky; American English; active voice.
   * Internal: concise status; call out risks early; propose options with trade‑offs.

3. **Security & Data Policy (must‑reads)**

   * Data classes (Public, Internal, Restricted, Sensitive).
   * PII handling; never paste secrets; redaction rules.
   * Allowed sources/domains for retrieval; license policy.

4. **Source of Truth**

   * Code: `main` is releasable; Issues drive work.
   * ADRs record technical decisions; RFCs precede risky changes.

5. **Git Standards**

   * Branching: GitHub Flow (or Trunk‑based) — choose one and document.
   * Commit style: **Conventional Commits**.
   * PRs: template required; CODEOWNERS enforced; CI must be green.

6. **Quality Bar**

   * Required checks: lint, typecheck, unit; add e2e where relevant.
   * Definition of Done (DoD): acceptance criteria met, docs updated, tests passing, owners signed.

7. **Design & UX**

   * Design tokens, component library, accessibility standard (WCAG level).
   * Screenshot protocol for UI changes.

8. **Docs & Marketing**

   * Docs live in `docs/`; changelog in `CHANGELOG.md`.
   * Marketing drafts live in `marketing/`; follow brand voice bullets.

9. **Agent Conduct**

   * Ask before assuming; escalate blockers quickly.
   * Work only within allowed paths; never bypass permissions.
   * Always leave a worklog comment with context, evidence, and next step.

10. **Directory & Escalation**

    * Roles/owners per area; how to page a human; SLA for responses.

> Keep repo‑specific details in `CLAUDE.local.md` (paths, owners, stack quirks).

---

## Prompts & templates you can reuse (copy/paste)

**Stand‑up / daily check‑in (agent)**

```
Status (yesterday → today → risks)
- Done:
- Next:
- Blockers (need human):
Evidence: <links to PR/tests/logs>
```

**“Needs Clarification” comment**

```
I cannot proceed safely due to ambiguity in:
1) ...
2) ...
Please confirm the acceptance criteria and any non-goals.
```

**Change Request (CR) skeleton**

```
Title: CR-<id>: <concise change>
Risk Level: Low | Medium | High
Motivation:
Plan of Record:
Impact (users, data, ops):
Rollback Plan:
Evidence of Validation:
Owners/Approvers:
```

**PR description (Problem → Approach → Risk → Test)**

```
Problem:
Approach:
Risks/Mitigations:
Test Evidence: (paste summaries + artifacts)
Docs/Changelog:
Related: #<issue> RFC: /docs/rfcs/NNNN-*.md
```

---

## Teaching this in a workshop (90–120 minutes)

**1) Kickoff (10 min)**

* Share the **contractor analogy** and the mapping table.
* Show a broken “brute‑force agent” example and why it fails.

**2) Guide 1 lab (30 min)**

* Provide a small repo. Students drop in the Lightweight scaffold.
* Task: write a `feature-dev.agent.md` orientation, restrict scope, open a PR.
* Success = PR merged with minimal diffs and proper evidence.

**3) Guide 2 lab (30–40 min)**

* Split into pods. Assign Planner, Dev, QA, Docs roles (some agents, some humans).
* Task: Planner normalizes a vague feature; Dev implements; QA verifies; Docs writes changelog.
* Debrief on handoffs and how CODEOWNERS/labels orchestrated flow.

**4) Guide 3 lab (30 min)**

* Introduce a risky change. Require RFC approval and compliance checks.
* Show failure modes (missing CR link, forbidden path) and how hooks/CI stop merges.
* Discuss audit trail and promotion to stage.

**5) Wrap (10 min)**

* Compare models; discuss when to “turn the dial” from Guide 1 → 3.
* Give a checklist for students to take back to any repo.

---

## Starter checklists

**Agent onboarding checklist**

* [ ] Add/verify `CLAUDE.md` + `CLAUDE.local.md`
* [ ] Create/update `AGENTS.md` with roles & reports\_to
* [ ] Write orientation for each role (Dev/QA/Docs/Design/PM)
* [ ] Set path allow/deny + CODEOWNERS
* [ ] Wire CI gates (lint/type/unit; optional e2e)
* [ ] Add PR/Issue templates (& SoW, CR templates)
* [ ] Set usage budgets and logging (`ccusage`, `.audit/`)

**Human lead checklist**

* [ ] Confirm acceptance criteria & non‑goals up front
* [ ] Respond to “Needs Clarification” within SLA
* [ ] Review only **what changed**; reject scope creep
* [ ] Label properly (risk, area, agent role)
* [ ] Close the loop with a short retro if unexpected work occurred

---

## Scale up / down

* **Tiny teams:** Use Guide 1; Docs/QA can be checklists instead of separate agents.
* **Growing teams:** Adopt Guide 2; formalize RACI and pod standups.
* **Regulated:** Move toward Guide 3; keep Guide‑1 ergonomics for low‑risk work to preserve velocity.

---

### Optional: repo snippets you can paste

**`AGENTS/feature-dev.agent.md` (short template)**

```md
# Feature Dev Agent

## Mission
Build the smallest, safest change that satisfies Issue #<id>.

## Scope
- Allowed: `src/**`, `tests/**`, `docs/**`
- Forbidden: `infra/**`, `secrets/**`, `.github/workflows/release.yml`

## Working Agreements
- Use Conventional Commits.
- Run lint, typecheck, unit tests; paste summaries in PR.
- Ask when unsure; do not invent requirements.

## Reporting
- Daily check-in comment by 16:00 local.
- Blockers: comment + label `needs-human`.

## Definition of Done
- Acceptance criteria met
- Tests added/updated
- Docs/changelog updated
- Owners reviewed
```

**`.github/ISSUE_TEMPLATE/agent-task.md`**

```md
name: Agent Task
about: A well-scoped, checkable task for an agent
title: "[Agent] <concise outcome>"
labels: ["agent:task"]
body:
  - type: textarea
    id: goal
    attributes:
      label: Goal & Acceptance Criteria
      description: Write as a checklist of observable outcomes.
  - type: textarea
    id: constraints
    attributes:
      label: Constraints (paths, tools, non-goals)
  - type: textarea
    id: evidence
    attributes:
      label: Evidence Required (tests, screenshots)
  - type: input
    id: reports_to
    attributes:
      label: Reports to (GitHub handle)
```
