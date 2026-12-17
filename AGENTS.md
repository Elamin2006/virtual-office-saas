# AGENTS.md — Cirvo / Virtual Office SaaS

> Repository-wide operating instructions for AI coding assistants and autonomous agents.
> Product source: `Virtual Office SaaS SRS v1.0` and the supplied Cirvo UI/UX case-study package.
> Status: the SRS is a draft. Open decisions must not be silently treated as approved requirements.

## 1. Mission and product context

Build **Cirvo**, a multi-tenant virtual-office SaaS that combines:

- A persistent, navigable 2D virtual workspace.
- Real-time presence, synchronized avatars, rooms, and proximity-based communication.
- Structured schedules and verifiable attendance for mentors and students/members.
- Organization-level administration, attendance reporting, and auditability.
- Meeting video, screen sharing, and recording workflows.
- Organization-owned Google Drive integration for completed recordings.

The product's key differentiator is measurable accountability: scheduled time, punctuality, confirmed connected time, interruptions, exceptions, and corrections must be represented accurately and transparently.

Do not describe connected time as proof of productive work. Keep presence, attendance, and media participation as separate concepts.

## 2. Source-of-truth hierarchy

When sources conflict, follow this order:

1. Explicit, current task instructions from the product owner.
2. Approved decisions recorded in the repository (ADRs, approved product specs, issue acceptance criteria).
3. The SRS and supplied UI/UX design package.
4. Existing repository behavior and established conventions.
5. Your own assumptions.

The SRS is **Version 1.0 — Draft for Review**. Section 16 contains open or proposed decisions. Do not convert those into final policy without approval. The design package contains case-study slides, journeys, personas, information architecture, and low-fidelity wireframes; it is not a complete pixel-perfect specification for every state.

If a requirement is ambiguous or sources disagree:
- Identify the exact ambiguity.
- Explain the impact.
- Ask one focused question when the decision blocks implementation.
- Otherwise isolate the assumption, document it, and avoid irreversible architecture or data-model commitments.

Never invent business rules, legal obligations, API contracts, provider credentials, performance SLOs, pricing, retention periods, or supported concurrency targets.

## 3. Repository reconnaissance is mandatory

Before editing any repository:

1. Confirm repository, branch, feature, route, scope, and delivery expectations.
2. Read the root `README.md` and the global stylesheet (`src/index.css`, `app/globals.css`, or the actual equivalent).
3. Inspect `package.json`, lockfile, TypeScript, Next.js/React, Tailwind, shadcn/ui, ESLint, PostCSS, build, and test configuration.
4. Determine whether the application uses Next.js App Router, Next.js Pages Router, or another framework from actual source code.
5. Inspect relevant routes, layouts, components, hooks, utilities, types, assets, and tests.
6. Read complete files before modifying them.
7. Identify existing design tokens, fonts, icon libraries, form patterns, and reusable components.
8. Check existing architecture and migration state. Do not recreate a React-to-Next.js migration or introduce a second application architecture.

Do not assume a folder, dependency, script, route, component, or configuration exists because it is common in other projects.

For GitHub-connected tasks, follow the user's access restrictions. If access is read-only, never write to GitHub, commit, push, create branches, or open pull requests.

## 4. Architecture guardrails

The SRS suggests the following logical architecture. Treat it as the product's intended separation of responsibilities, not permission to replace the actual repository architecture.

| Concern | SRS direction | Guardrail |
|---|---|---|
| Web client | React + TypeScript + PixiJS | Use the repository's actual framework. If it is already migrated to Next.js, retain Next.js and integrate React/PixiJS within it. |
| Core application/API | Laravel modular monolith | Keep business rules, tenant authorization, schedules, attendance, reports, and Drive coordination in the core backend. |
| Real-time world | Node.js + WebSockets | Use for high-frequency movement/presence events; do not route every avatar movement through the core HTTP API. |
| Durable database | PostgreSQL | Relational source of truth; enforce tenant-aware constraints and indexes. |
| Cache and queues | Redis + workers | Presence support, queues, retries, rate limiting, and transient coordination as appropriate. |
| Audio/video | LiveKit or equivalent | Use a specialist WebRTC media provider; do not implement media transport from scratch. |
| Recording pipeline | Temporary/object storage + worker | Finalize media, upload to Drive, retry idempotently, and clean temporary files safely. |
| Operations | Docker, CI/CD, logs, metrics, backups | Make deployments repeatable and recovery procedures testable. |

### Architecture rules

- Start with a **Laravel modular monolith**. Do not prematurely split ordinary business modules into microservices.
- Keep the world WebSocket service separate where its scaling and event-rate characteristics justify it.
- Keep media transport delegated to LiveKit or a selected equivalent.
- PostgreSQL is the durable source of truth. Redis is not a substitute for durable attendance or audit history.
- Keep frontend components presentation-focused. Do not duplicate authoritative business rules in the browser.
- The server is authoritative for identity, authorization, attendance timestamps, room permissions, and movement boundaries.
- Do not introduce a new framework, state library, UI library, database, queue system, or provider without inspecting the current stack and explaining why it is necessary.
- Do not assume billing, subscriptions, or plan enforcement are part of the first release; the SRS lists them as a SaaS foundation/later scope and provider decisions remain open.

## 5. Product scope and priorities

### P0 — initial scope in the SRS

- Organizations, memberships, roles, workspaces, and rooms.
- Phone-number/password login, password reset, sessions, invitations, and controlled access links.
- Recurring schedules, one-off sessions, grace periods, attendance events, and attendance reports.
- 2D map, avatars, synchronized movement, presence, rooms, proximity audio, meeting video, and screen sharing.
- Google Drive OAuth connection, recording upload queue, retry logic, and recording history.
- Audit log, basic admin dashboard, CSV export, monitoring, backup, and security testing.

### P1 / P2 — later scope

- Direct messages and channels.
- Custom avatars, furniture, and themes.
- Google Calendar integration.
- Subscriptions, billing portal, plan enforcement, and advanced usage metering.
- AI meeting summaries, searchable transcripts, and additional integrations.

Do not silently promote P1/P2 work into P0 or claim that a later-scope feature is already supported.

## 6. Roles and authorization

The SRS defines these roles:

- **Platform Super Admin:** platform-wide organizations, plans, global settings, usage, and operational health. Customer-content support access must be justified and audited.
- **Organization Admin:** manages only their organization: members, schedules, workspaces, reports, Drive connection, policies, and links.
- **Senior / Mentor:** views own schedule, joins sessions, communicates, records when permitted, and reviews own attendance. Attendance-history changes require a separately granted, audited permission.
- **Student / Member:** joins authorized workspaces, views own schedule and attendance, and collaborates. Cannot access other members' private records or admin controls.
- **Guest:** enters an authorized public guest space with restricted identity, time, room, and feature permissions.

Authorization must be enforced server-side on every protected operation. Hiding a button is not authorization.

For every new screen and workflow, identify:
- Which roles can view it.
- Which roles can perform each action.
- Which organization/workspace/room scope applies.
- Whether the action must be audited.
- What the unauthorized and expired states look like.

A public guest link must never impersonate a member or grant member privileges.

## 7. Frontend implementation rules

- Follow the actual router and rendering model in the repository.
- Preserve existing Server/Client Component boundaries in Next.js. Add `"use client"` only when browser APIs, state, or event handlers require it.
- Reuse existing layout, navigation, buttons, cards, dialogs, tables, form controls, skeletons, and tokens.
- Use strict TypeScript. Avoid unjustified `any`, unsafe casts, and duplicated domain types.
- Use semantic HTML, accessible labels, keyboard navigation, visible focus states, and sufficient contrast.
- Use the installed icon library for interface icons. Never use emoji as UI icons.
- Prefer existing design tokens and utility classes. Avoid arbitrary color/spacing values when equivalent tokens exist.
- Keep responsive behavior deliberate across desktop, tablet, and mobile. Desktop fidelity must not break smaller screens.
- Use realistic static fixtures when backend integration is out of scope. Clearly label mock data and never present it as live attendance or real connected users.
- Do not add fetch calls, API endpoints, authentication, database operations, or backend behavior in a frontend-only task.
- For forms, inspect and follow existing React Hook Form + Zod + shadcn conventions if installed. Do not add a competing form stack.
- Provide loading, empty, error, permission-denied, expired, and success states where applicable.
- Use skeletons that match the actual page structure. Follow existing route-level loading conventions.

## 8. Visual direction from the supplied design package

The supplied case-study uses a restrained B2B SaaS visual language:

- Deep navy/dark-blue surfaces for strong emphasis and selected information architecture/persona panels.
- Royal/bright blue as the primary action and highlight color.
- Warm off-white/light neutral backgrounds for content-heavy screens.
- Orange as a limited secondary accent for warnings, friction, or attention states.
- White/light cards, clear borders, rounded corners, compact labels, and structured data layouts.
- Strong typographic hierarchy with small uppercase section labels and clear page titles.
- Dense but organized admin tables, dashboards, filters, schedules, reports, and workflow screens.

The wireframe slides are low fidelity. Use them to understand information hierarchy and workflows, not to infer exact production dimensions, final copy, or unshown interactions. Inspect the supplied image assets before creating replacements. Do not invent a logo or branded illustration if an asset already exists.

## 9. Attendance and time integrity

Attendance is a domain-critical feature. Preserve these distinctions:

- Scheduled: expected session/shift.
- Joined: verified join event.
- Heartbeat: server-confirmed periodic signal that the session remains connected.
- Disconnected / Reconnected: interruption and resumption.
- Left: explicit departure or session end.
- Break Started / Ended: optional break tracking.
- Manual Adjustment: authorized, reasoned, audited correction.

### Calculation rules in the SRS

- Raw lateness = `max(0, actual first verified join - scheduled start)`.
- Counted lateness = `max(0, raw lateness - grace period)`, subject to organization policy.
- Do not finalize `Absent` until the scheduled session and configured verification window have ended.
- A schedule alone never creates a present event.
- Store event timestamps in UTC; evaluate/display using the applicable organization timezone.
- Prevent duplicate time from multiple tabs/devices according to a documented session policy.
- Disconnected intervals must not be counted as confirmed connected time unless an explicitly approved policy says otherwise.
- Reconnects must not double-count time.
- If idle detection exists, report idle time separately; do not equate it with absence or non-productivity.
- Track audio/video participation separately from general platform connection.

The SRS acceptance examples:
- 6:07 PM arrival for a 6:00 PM start with 10-minute grace: On Time, zero counted lateness.
- 6:15 PM arrival under the same policy: Late, five minutes counted lateness.

Use server-confirmed event time, idempotent processing, explicit session policy, and test fixtures for calculations. Never rely solely on client timestamps.

## 10. Security, privacy, and tenant isolation

Mandatory safeguards:

- Enforce organization/tenant scope at API and data-access boundaries.
- Test cross-tenant IDOR and guessed-record-ID access for every protected resource family.
- Hash passwords with a modern adaptive password hashing algorithm; never store plaintext.
- Normalize phone numbers with country codes and apply the approved uniqueness model.
- Avoid account enumeration in public login/reset responses.
- OTPs must expire, be single-use, and have request/verification rate limits.
- Use secure sessions, revocation, brute-force protection, and CSRF protections where applicable.
- Hash one-time invitation/access tokens at rest where practical; never log raw tokens.
- Bind passwordless tokens to the intended user, organization, workspace, expiry, and purpose.
- Private workspace links do not bypass login or membership checks.
- Public guest links have limited scope, expiry, optional approval, and participant limits.
- Encrypt Google OAuth credentials and request minimum required scopes.
- Never make recordings public by default.
- Recording access is role/scope checked and should be logged where feasible.
- Recording notices and consent must be visible and appropriate to the applicable jurisdiction/customer policy.
- Define retention, deletion, export, backup retention, and incident response before production launch.
- Never put secrets, tokens, credentials, or sensitive personal data in source control, logs, screenshots, or public filenames.

Do not claim legal compliance without jurisdiction-specific review.

## 11. Google Drive and recording workflow

Expected flow:

1. An authorized host starts recording; participants receive a clear notice and required consent is collected.
2. The media service captures and finalizes the selected media.
3. A background job queues the finalized file for the organization's configured Drive folder.
4. Large files use resumable upload where supported.
5. Transient failures retry with backoff.
6. Persist Drive file ID, URL, size, duration, session ID, upload state, and timestamps when available.
7. Show recording history only to authorized viewers.

Statuses: `Pending`, `Uploading`, `Uploaded`, `Retrying`, `Failed`.

Retries must be idempotent and must not create duplicate Drive files. Handle revoked OAuth grants, quota errors, permission errors, and network failures. Support safe manual retry after terminal failure. Drive does not record live meetings; a reliable capture/finalization component is required.

The SRS proposes a folder structure:
`Virtual Office Recordings / Organization / Year / Month / Team / Session recording`

The Drive ownership starting recommendation is one Drive connection per organization, with an admin-selected destination folder. This is proposed in the SRS and should be confirmed before production implementation.

## 12. Code change discipline

Before implementation:
- State the task scope and affected files.
- Map each requested UI element to an existing component/token.
- Identify role permissions and data states.
- Identify responsive behavior and accessibility requirements.
- Separate mock presentation data from real domain behavior.

During implementation:
- Make the smallest coherent change.
- Do not refactor unrelated modules.
- Do not add dependencies without justification.
- Do not weaken types, lint rules, security checks, or tests to make a task pass.
- Keep components cohesive and avoid monolithic page files.
- Use stable keys and predictable state transitions.
- Do not add placeholder controls that appear functional but do nothing; disable them or clearly mark them as not implemented.

After implementation:
- Run the relevant type check, lint, tests, and build if the environment allows.
- Report exactly what ran and whether it passed.
- If a command was not run, say so and provide the exact local command.
- Review changed files for missing imports, invalid props, dead code, accessibility, and responsive regressions.
- Summarize assumptions, known gaps, and manual verification steps.

## 13. Git and delivery restrictions

Follow the active task's GitHub permissions. When access is read-only:
- Do not create or modify branches.
- Do not commit, push, merge, or create pull requests.
- Do not change repository settings or files through GitHub.
- Deliver complete source code for every created or modified file, including exact repository-relative paths.
- Never use diffs as a substitute for complete final files when full code delivery is requested.
- Never claim a repository change was applied when it was only proposed in ChatGPT.

## 14. Definition of done

A task is complete only when:
- The implementation matches the approved scope and source requirements.
- Role permissions and tenant boundaries are respected.
- Loading, empty, error, and unauthorized states are addressed where relevant.
- Responsive behavior and accessibility have been checked.
- Attendance/time behavior is not misleading.
- Recording and guest access are not accidentally public or privileged.
- Relevant automated checks have been run or exact unrun commands are supplied.
- Documentation and assumptions are updated.
- No known critical security defect remains in the delivered scope.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
