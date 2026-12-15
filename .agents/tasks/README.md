# Task Memory

Concise, durable records for meaningful work. Task files are the resume/audit source; Git history remains the change source.

## Navigation

Read [`../AGENTS.md`](../AGENTS.md) first. Create or resume one task record per meaningful outcome; keep validation evidence in that record.

## Lifecycle

`backlog → in-progress → blocked → done` (a blocked task may return to `in-progress`).

## Create

1. Copy [`_template.task.md`](_template.task.md) to `<id>-<slug>.task.md`.
2. Use `TASK-<slug>` ID and fill source request, owner/agent, skills, architecture, affected files, decisions, validation, blockers, and next step.
3. Keep one outcome per task; update `status`, `updated`, and progress notes as work changes.
4. Link task from related agent, skill, and architecture indexes when those artifacts exist.

## Records

| ID | File | Status | Scope |
|---|---|---|---|
| TASK-HARNESS-BOOTSTRAP | [harness-bootstrap.task.md](harness-bootstrap.task.md) | done | Initial harness creation |
| TASK-PR-HARNESS-BOOTSTRAP | [pr-harness-bootstrap.task.md](pr-harness-bootstrap.task.md) | done | PR agents, Git audit, and GitHub CLI flow |
| TASK-HOME-WORK-EXPERIENCE | [home-work-experience.task.md](home-work-experience.task.md) | done | CV-based work experience above home projects |
| TASK-HOME-HERO-REFRESH | [home-hero-refresh.task.md](home-hero-refresh.task.md) | done | Shelve-inspired black hero with left copy and right portrait |
| TASK-TEXT-SCRAMBLE-HOVER | [text-scramble-hover.task.md](text-scramble-hover.task.md) | done | Shelve-style hover scramble for portfolio headings |
| TASK-CV-PROJECTS | [cv-projects.task.md](cv-projects.task.md) | done | CV projects before experience with hover details |
| TASK-CONTEXT-NAVIGATION | [context-navigation.task.md](context-navigation.task.md) | done | Update root and `.agents/` navigation for imported autoskills |
| TASK-HOME-BADGE-PRESENTATION | [home-badge-presentation.task.md](home-badge-presentation.task.md) | done | AWS Academy badge below home profile photo |
| TASK-HOME-BADGE-MOTION | [home-badge-motion.task.md](home-badge-motion.task.md) | done | Motion hover treatment for home profile media |
| TASK-HOME-HACKERRANK-ICON | [home-hackerrank-icon.task.md](home-hackerrank-icon.task.md) | done | Replace HackerRank social icon with local SVG |
| TASK-HOME-SOCIAL-LINKS-MOTION | [home-social-links-motion.task.md](home-social-links-motion.task.md) | in_progress | Animate social links and add Instagram |
| TASK-RESPONSIVE-PORTFOLIO | [responsive-portfolio.task.md](responsive-portfolio.task.md) | done | Mobile-first responsive portfolio preserving desktop layout |
| TASK-ROUTING-DEPLOY-TOUCH | [routing-deploy-touch.task.md](routing-deploy-touch.task.md) | done | Root Spanish routing, local Vercel Deploy visibility, touch hover navigation |
| TASK-DELIVERAI-PROJECT | [deliverai-project.task.md](deliverai-project.task.md) | in-progress | Add DeliverAI academic project with paper architecture diagram |
| TASK-PROJECT-PAGES-MOTION | [project-pages-motion.task.md](project-pages-motion.task.md) | in-progress | DeliverAI-first project cards, hover previews, Motion interactions, and detail routes |
| TASK-PORTFOLIO-TOOLCHAIN | [portfolio-toolchain.task.md](portfolio-toolchain.task.md) | done | Update Nuxt, Vite, and pnpm for the portfolio audit |
| TASK-PORTFOLIO-TYPECHECK | [portfolio-typecheck.task.md](portfolio-typecheck.task.md) | done | Validate TypeScript projects and Vue components and measure both checks |
| TASK-PORTFOLIO-VUE-TSGO | [portfolio-vue-tsgo.task.md](portfolio-vue-tsgo.task.md) | done | Check Vue components with the TypeScript 7 engine |
| TASK-PORTFOLIO-SONARJS-CI | [portfolio-sonarjs-ci.task.md](portfolio-sonarjs-ci.task.md) | done | Check changed JS, TS, and Vue files on pull requests |
| TASK-PORTFOLIO-VUE-DOCTOR-CI | [portfolio-vue-doctor-ci.task.md](portfolio-vue-doctor-ci.task.md) | done | Run Vue Doctor on changed source files in pull requests |
| TASK-PORTFOLIO-NODE24 | [portfolio-node24.task.md](portfolio-node24.task.md) | done | Pin Node.js 24 for development and CI |
| TASK-PORTFOLIO-DEPENDENCY-UPGRADE | [portfolio-dependency-upgrade.task.md](portfolio-dependency-upgrade.task.md) | in-progress | Upgrade dependencies under the 48-hour pnpm policy |

## Resume rule

Read the task first, then only its listed references. A complete task must state validation evidence and residual risk. Do not store secrets or copied personal data.
