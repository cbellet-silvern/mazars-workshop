// slide-manifest.js — Mazars 90 Min Workshop
// Generated from presentation-spec.json by /ncp.
//
// Demo vehicle: client-billing-service (engagement billing — rate cards,
// WIP accumulation, invoice generation).
// Arc: D1 orient cold on the inherited service → D2 plan-mode review of the
//      multi-currency refactor (zero edits) → D3 /reconcile skill posts a
//      WIP correction for ENG-0042, then the SKILL.md reveal.
//
// Sections & timing:
//   pre       3.0m  —   3 slides
//   101      20.5m  —  15 slides (1 demo)
//   201      32.0m  —  24 slides (2 demos)
//   301       3.5m  —   4 slides
//   wrap      4.5m  —   4 slides
//   ─────────────────────────────────
//   Total   63.5min   50 slides  (~26 min buffer for demos running long + Q&A)

window.SLIDES = [
  // ── pre ─────────────────────────────────────────────────────────
  { c: 'Slide_Title', section: 'pre', kind: 'content', mins: 1,
    notes: "[Leave up while the room settles. No narration — let the lockup land, then advance to the agenda.]" },

  { c: 'Slide_Agenda', section: 'pre', kind: 'content', mins: 1,
    notes: "Here's the shape of the next 90 minutes. Foundations first, then the daily-driver workflow — context, modes, customization — then MCP and scheduled work to close. The colored segments in each bar are where I stop talking: orange is a live demo against client-billing-service. We'll keep roughly to the clock on the right, but the demos run until they land — I'd rather show you the thing working than hit a timestamp.\n\n[Don't read the cards aloud. Point at the flow bars, name the demo count, move on.]" },

  { c: 'Slide_AboutAnthropic', section: 'pre', kind: 'content', mins: 1,
    notes: "Quick word on who we are. The thing to take from this slide is the mission — to ensure the world safely makes the transition through transformative AI.\n\nThe flywheel on the right is how that runs. Research builds the frontier models. Safety is how we ship them responsibly. Products is where the model meets the real world.\n\nClaude Code sits on that Products node. It's our frontier model with tools in its hands, in your terminal. We don't train on your code or your prompts — what feeds back is what we learn from building the product itself, plus the revenue that funds the next generation of models. So this isn't a side project. It's the flywheel turning." },

  // ── 101 — Foundations ───────────────────────────────────────────
  { c: 'Slide_DivWhatItIs', section: '101', kind: 'section', mins: 0.5,
    title: 'Foundations', sub: 'The agent loop, setup, and where it pays off across the firm',
    notes: '' },

  { c: 'Slide_WhatIsCC', section: '101', kind: 'content', mins: 1,
    notes: "Claude Code is an agent in your terminal. Not autocomplete, not a browser tab. It lives in your repo. You describe what you want, it reads your files, runs your tests, makes edits — and every tool call shows up in the terminal. Every edit is a diff you see before it lands. Agent, terminal, repo, visible. That's the whole model." },

  { c: 'Slide_WhatIsLoop', section: '101', kind: 'content', mins: 1.5,
    notes: "[2 clicks. Click 1 — loop animates. Click 2 — 'who it's for' card reveals.]\n\nHere's what 'agent' actually means. Four steps, looping.\n\n[Click 1] Read — it looks at your code. Decide — it figures out what to do next. Act — it runs a command or makes an edit. Observe — it checks what happened. And then it loops. You describe the goal, it runs that loop until it gets there. That's the whole mechanism. Not magic — just this, repeated.\n\n[Click 2] Who's it for: anyone who writes code. Backend, frontend, infra, data. If you're in a terminal and a repo, this works the same way. The loop doesn't care what language you're in." },

  { c: 'Slide_DivSetup', section: '101', kind: 'content', mins: 0.5,
    notes: '' },

  { c: 'Slide_Install', section: '101', kind: 'content', mins: 1,
    notes: "Getting it installed. You're on c4e, so this is the easy path: one install, then `claude` in your terminal, and it walks you through auth. No API keys to manage, no env vars. Your admin already provisioned the seats.\n\nPlatform line at the top: macOS, Linux, and Windows native — the PowerShell tool ships in the box, no WSL required. If this is a Windows shop, say that out loud; it's the question they were about to ask.\n\nOne caveat — first run downloads the binary, takes about thirty seconds. After that it's instant." },

  { c: 'Slide_Models', section: '101', kind: 'content', mins: 1,
    notes: "Three models. Opus for the hard problems — big refactors, gnarly debugging, when you need it to really think. Sonnet for daily driving — fast enough, smart enough, this is your default. Haiku for speed — formatting, boilerplate, anything where you know exactly what you want and you just need it typed.\n\nYou switch with `/model` inside a session, mid-conversation. Don't memorize version numbers — they change. The slash command always lists what's current." },

  { c: 'Slide_WhichModel', section: '101', kind: 'content', mins: 1.5,
    notes: "Reference slide. The previous one was the intuition — this is the lookup table.\n\nOpus: hardest problems, peak intelligence, $5/$25 per million tokens. Sonnet: near-Opus at scale, $3/$15. Haiku: latency-sensitive, free-tier, $1/$5. Context is 1M for Opus and Sonnet, 200K for Haiku.\n\nThe row that matters most for daily work is 'Best for' — long-horizon agent tasks go to Opus, high-volume production goes to Sonnet, sub-second responses go to Haiku. Pick by task shape, not by default." },

  { c: 'Slide_FeatureLadder', section: '101', kind: 'content', mins: 1.5,
    notes: "Eight-rung maturity ladder, read bottom-up like a real ladder. Chat, the terminal loop, CLAUDE.md, skills, MCP, hooks, parallel agents — and at the top, ambient & async: routines on a schedule or webhook, @claude in PRs and Slack, work that runs without anyone at a keyboard.\n\nMost people who try this get to rung two or three and stall. They install it, they ask it questions, maybe it fixes a bug for them — and that's where it plateaus. They never teach it the repo. The middle of this session is rungs three through five — that's where the leverage is.\n\n[Optional poll if the room feels warm: 'Quick hands — who here has already installed it?' Calibrate the next few slides on the response.]" },

  { c: 'Slide_DivValue', section: '101', kind: 'content', mins: 0.5,
    notes: '' },

  { c: 'Slide_HowAnthropicUses', section: '101', kind: 'content', mins: 1.5,
    notes: "Here's how we use this at Anthropic. Not a case study slide — this is the Claude Code team building Claude Code. Daily.\n\nFour things.\n\nOne: give it your systems. If your team uses GitHub and Jira and some CI pipeline, so should Claude. Not 'someday when we trust it' — day one. It's useless in a sandbox.\n\nTwo: give it your information. CLAUDE.md, architecture docs, the decisions you've already made. Context is what makes it YOUR teammate instead of a generic one.\n\nThree: keep setup light. The temptation is to build some elaborate config before you start. Don't. One good CLAUDE.md, a couple slash commands. You'll know what you actually need after a week, not before.\n\nFour: treat it like a teammate. Ask it questions. Push back. Review its work. The conversational loop IS the feature.\n\nThat's the whole playbook. Everything else today is one of these four." },

  { c: 'Slide_CrossOrg', section: '101', kind: 'content', mins: 1,
    notes: "This isn't theoretical. Here's how teams across Anthropic actually use Claude Code — and most of these aren't engineering teams.\n\nProduct development: prototyping. Data science: dashboard apps. Security: infra debugging and runbooks. Legal: workflow automation. Growth marketing: ad generation. Design: interactive prototypes.\n\nThe point is — this isn't a developer tool that engineers use. It's a building tool that anyone with a problem and a terminal can pick up. Value across the org, not just one team's velocity." },

  { c: 'Slide_SDLC', section: '101', kind: 'content', mins: 3,
    notes: "[6 substages. Intro lands automatically — then 5 arrow-right clicks walk Discover → Design → Build → Deploy → Support. Each stage runs ~5s of animation; let it breathe before clicking through.]\n\nHere's the thing that surprises people: Claude Code isn't just for writing code. It helps across the entire software development lifecycle.\n\n[Click → Discover] Exploring an unfamiliar codebase. Claude reads README, CLAUDE.md, walks the auth module. Same thing you'd do — but in seconds.\n\n[Click → Design] Drafting an RFC. Problem statement, proposed solution, API changes. The doc streams in.\n\n[Click → Build] The actual edit. Diff view — config.baseUrl replaces the hardcoded URL.\n\n[Click → Deploy] PR opened, CI runs, checks pass, merge button lights up. The terminal narrates while GitHub renders.\n\n[Click → Support] Sentry alert. 847 events. Stack trace points at callback.ts:47 — the same line we just fixed. Claude reads the alert, finds the root cause, links it to the PR.\n\nFive stages. Same agent. That's the loop — discovery through hotfix." },

  { c: 'Slide_NoOneWay', section: '101', kind: 'content', mins: 1,
    notes: "[Click once — kicker. Click again — tweet lands.]\n\nThis is Boris. He created Claude Code. And what he wants you to know is the underlined bit: there is no one right way to use this.\n\nEverything I show you today — CLAUDE.md, plan mode, skills — these are patterns, not rules. The way I set it up for client-billing-service is not how you'll set it up for your stack. That's fine. That's the point. Steal what's useful, ignore what isn't." },

  { c: 'Slide_Where', section: '101', kind: 'content', mins: 2,
    notes: "[Arrow keys cycle 4 surfaces. Let each one settle ~2s before advancing.]\n\nSo far everything's been in a terminal. But it runs in more places.\n\n[Arrow 1 — CLI.] The terminal you've been watching. This is the default, it's where the power users live.\n\n[Arrow 2 — IDE.] Same agent, inside VS Code. Sidebar. You stay in your editor, Claude's right there. Good for people who don't live in a terminal.\n\n[Arrow 3 — Web.] Same agent, in a browser. No install at all. Someone on your team who reviews code but doesn't write it? They can use this.\n\n[Arrow 4 — Everywhere.] GitHub, Slack, mobile. The SDK if you want to build your own surface.\n\nSame agent. Same CLAUDE.md. Same skills. Four surfaces." },

  { c: 'Slide_Demo1', section: '101', kind: 'demo', mins: 3,
    notes: "[DEMO 1 — client-billing-service]\n\nCold open against the demo repo. client-billing-service is the engagement billing codebase nobody at the firm fully remembers — rate cards, WIP accumulation, invoice generation. Claude has never seen it, and neither (we pretend) have you. The point is orientation speed: read, grep, answer with citations, no setup.\n\n[Paste: \"I just inherited client-billing-service. What does it do, where would I add a new engagement type, and what's the riskiest file to touch?\"]\n\n[While it runs:] Nobody told it where to look. Watch — README first, then grep across lib/, then it opens the two or three files that matter.\n\n[When it answers:] file:line citations for all three questions. Follow up with \"now show me the call path for ENG-0042\" — it traces timesheet ingest through WIP to invoice. That's day one on an unfamiliar engagement codebase, compressed to a minute.\n\n[Recovery: if it summarizes without reading — 'Read the actual files in lib/ before answering — cite file:line for each question.']\n\n[Switch back to slides.]" },

  // ── 201 — Teach Claude your repo ────────────────────────────────
  { c: 'Slide_DivContext', section: '201', kind: 'section', mins: 0.5,
    title: 'Context', sub: 'CLAUDE.md and nesting — output quality is context quality',
    notes: '' },

  { c: 'Slide_ContextPrinciple', section: '201', kind: 'content', mins: 0.5,
    notes: "[Dark slide. Hold for a beat before speaking — the visual break does work.]\n\nI cannot stress this enough. Claude Code is as good as the context you give it.\n\nSet up your context properly, and the results are dramatically better. Skip it, and you get generic answers from a model that doesn't know your codebase. Everything in this section — CLAUDE.md, skills, MCP — is about closing that gap." },

  { c: 'Slide_ClaudeMd', section: '201', kind: 'content', mins: 2,
    notes: "The first thing you teach it with is CLAUDE.md. Markdown file, root of the repo, Claude reads it automatically every session.\n\nThink of it as the briefing you'd give a very smart contractor. How do I run the tests. What's the build command. What should I never touch. For a billing codebase — what's the known tech debt. Which modules are fragile. Where are the dragons.\n\nKeep it short. Under 200 lines. You're not writing documentation, you're writing a briefing. The stuff a new engineer would spend a week asking around about — that goes here. The stuff they can grep for — leave it out." },

  { c: 'Slide_ClaudeMdNesting', section: '201', kind: 'content', mins: 2,
    notes: "CLAUDE.md nests. Three levels.\n\nYour personal one, home directory — follows you across every repo. The repo root one — build conventions, how the codebase is laid out. And per-subdirectory — each module has its own.\n\nThey merge like CSS. The subdirectory CLAUDE.md doesn't restate the build stuff — that's inherited from root. It adds what's specific to that corner: which functions are pure, which ones touch the database, which ones nobody has dared refactor since 2019.\n\nAnd the inverse — keeping things OUT. Claude Code already respects .gitignore, so dist/, vendor/, and generated fixtures stay out of search by default. For anything else you don't want it reading, add Read deny rules in .claude/settings.json. The 'how do I stop it reading my build output' question — this is the answer.\n\nSo when you launch Claude inside a subdirectory, it's reading all three layers. It knows the org conventions AND it knows the corner you're in. You don't repeat yourself, and Claude doesn't have to guess." },

  { c: 'Slide_DivModes', section: '201', kind: 'section', mins: 0.5,
    title: 'Modes & Input', sub: 'Plan mode, bash mode, screenshots — see it before it lands',
    notes: '' },

  { c: 'Slide_PlanMode', section: '201', kind: 'content', mins: 2,
    notes: "Plan mode. Shift-Tab twice toggles you in.\n\nIn plan mode, Claude reads everything, figures out what it would do, proposes a plan — and does not touch a file. It can't. Zero edits until you approve.\n\nThis is what you reach for when the change is scary. You're about to refactor something that forty other things depend on, and you want to see the blast radius before anything moves.\n\nYou get a plan. You read it. If it's wrong, you say so — it replans, still zero edits. When it's right, you approve it and it executes. You never find out halfway through an edit that the approach was wrong.\n\nAnd the plan isn't ephemeral — it lands in .claude/plans/ as a markdown file with an auto-generated name. /plan open brings it back in a fresh session. Hand the file to a teammate, attach it to the ticket, pick it up tomorrow. The plan is an artifact, not just an approval gate." },

  { c: 'Slide_BashMode', section: '201', kind: 'content', mins: 1.5,
    notes: "[Animated terminal. Auto-plays ~5s — zoom in, prompt, ! gets typed, then `git status` runs. Wait for it to settle.]\n\nBash mode. ! as the first character drops you into a shell. You run the command yourself — not asking Claude to run it.\n\nThe point: the output is shared. You run `git status`, see what's staged, then say 'commit those three files.' Claude saw the same output. No re-explaining.\n\nSmall thing, changes the rhythm. You drive, Claude watches over your shoulder." },

  { c: 'Slide_Screenshots', section: '201', kind: 'content', mins: 1,
    notes: "[Animated. Auto-plays a paste sequence. Wait for it.]\n\nVisual feedback. Drag an image straight into the terminal — Claude sees it.\n\nThe killer use case: the UI is broken in a way that's hard to describe. Don't describe it. Screenshot, paste, say 'this button is wrong.' Claude looks at the actual pixels.\n\nMac shortcut: Cmd+Ctrl+Shift+4 to copy a region, then Ctrl+V — and it really is Ctrl, not Cmd. That trips everyone up the first time." },

  { c: 'Slide_Demo2', section: '201', kind: 'demo', mins: 3,
    notes: "[DEMO 2 — terminal, still in client-billing-service. Shift+Tab twice → PLAN indicator.]\n\nThe change every billing team is afraid of: invoices today assume a single currency, and cross-border engagements need EUR and GBP alongside the base currency. The coupling between rate cards and invoice totals is exactly the kind of thing you want to see mapped before any file moves. Plan mode is the review-the-intent gate.\n\n[Paste: \"refactor invoicing to support multi-currency\"]\n\n[While it runs:] I'm in plan mode — see the indicator. It's reading lib/, and it cannot touch a file.\n\n[When the plan appears:] Numbered steps naming real files — lib/invoice.js, lib/rates.js, the test fixtures. Point at step 3: 'this is where I'd push back — the rounding rule changes for EUR engagements.' I can say that, it replans, and we're still at zero edits.\n\n[Do NOT approve — back to slides with zero edits made.]\n\n[Recovery: if the plan is vague — 'Be specific — name the files and functions each step touches.']\n\nYou saw the plan before any file changed. On billing logic, that's the difference between a refactor and an incident." },

  { c: 'Slide_DivSkills', section: '201', kind: 'section', mins: 0.5,
    title: 'Customize & Control', sub: 'Skills, permissions, hooks, session control — make it yours',
    notes: '' },

  { c: 'Slide_Skills', section: '201', kind: 'content', mins: 1.5,
    notes: "Skills. A skill is a slash command you define. Markdown file, becomes a repeatable workflow.\n\nThe pattern is: you've typed the same multi-step thing three times. 'Run the tests, then do X, then re-test, then show me the diff.' Third time, stop typing. Put it in a skill file. Now it's /yourskill and it runs the whole sequence.\n\nIt's markdown. Frontmatter — name and description — decides when it fires. Body is the steps. No DSL. Just markdown.\n\nThree footnotes at the bottom. Skills can read CLAUDE_EFFORT — branch behavior on how hard Claude is thinking. `disallowed-tools` is the compliance hook: list Bash or WebFetch there and those tools disappear while the skill is active — the workflow itself becomes the guardrail. Land that line with this audience. And the dev-loop one: edited SKILL.md? /reload-skills re-scans without restarting — the answer to 'why doesn't Claude see my change'." },

  { c: 'Slide_SlashCmds', section: '201', kind: 'content', mins: 1.5,
    notes: "Built-in slash commands worth knowing.\n\n/add-dir pulls a sibling directory into scope without relaunching. /resume picks up a previous session. /context shows what's loaded — good for big repos where you want to see what Claude actually knows. /compact trims it down. /model switches models mid-session. /batch fans out across targets — one agent per file, each in a worktree.\n\n/context and /compact are the pair. See what's loaded, then trim. In a big repo you'll use that a lot." },

  { c: 'Slide_InputShortcuts', section: '201', kind: 'content', mins: 1,
    notes: "These go in the prompt box — not slash commands, just keystrokes.\n\nBang runs a shell command. !npm test, output lands in the conversation. At-sign pulls a file or subagent in. Command-V pastes a screenshot. Ctrl-B backgrounds a long task. Esc-esc rewinds to an earlier turn. Hold the voice key to dictate.\n\nCtrl-O opens transcript view, then slash to search it — find that thing Claude said an hour ago. Ctrl-X Ctrl-E opens the prompt in your $EDITOR. And for the vim crowd: v and capital-V give you visual and visual-line selection right in the prompt — yank, delete, change on a selection.\n\nFooter callout: Ctrl-R is readline reverse-search — but here it searches your prompt history across EVERY project, not just this one. Ctrl-S scopes back to current. Muscle memory after a week." },

  { c: 'Slide_PermissionModes', section: '201', kind: 'content', mins: 1.5,
    notes: "Approve-fatigue is the #1 reason people stop using an agent. Four permission modes trade friction for trust.\n\nDefault prompts for everything — safe but high friction. Accept Edits auto-approves file changes, still prompts for shell — the usual daily-driver. Auto is the new one: Claude classifies each command and only prompts for the genuinely risky ones. Bypass prompts for nothing — sandboxed CI only.\n\nCycle with Shift+Tab. Auto mode stacks with allowlists — include \"$defaults\" in autoMode.allow to keep the built-in safe list alongside your own rules; /fewer-permission-prompts bootstraps one from your transcript, Auto handles the long tail. autoMode.hard_deny is the floor under it — those rules block unconditionally, classifier or not. Put force-push to main and anything that touches the production ledger there. Hooks still fire in every mode, so preToolUse can block what Auto would allow.\n\n[Disambiguate if anyone asks: this is permission Auto mode. /model auto — model auto-select — is a different feature.]" },

  { c: 'Slide_Demo3', section: '201', kind: 'demo', mins: 3,
    notes: "[DEMO 3 — terminal, client-billing-service. Skill pre-staged: .claude/skills/reconcile/SKILL.md]\n\nMonth-end WIP reconciliation is the procedure every engagement manager runs and every new joiner gets wrong once. It was pre-staged as a skill: preconditions, numbered steps against real files, and a hard guardrail on the size of the correction. Watch the runbook execute, then see that the whole thing is twenty lines of markdown.\n\n[Type: /reconcile ENG-0042]\n\n[While it runs:] Preconditions first — it reads data/ENG-0042-engagement.json and confirms at least 24 hours of timesheet data before touching anything. Then the steps: read the engagement record, compute the WIP-vs-invoiced drift, post the correction in lib/ledger.js, snapshot the before/after. And the guardrail surfaces — max 5% drift correction; anything larger needs partner sign-off.\n\n[npm test:] Green — the correction landed without breaking the suite.\n\n[cat .claude/skills/reconcile/SKILL.md:] Twenty lines of markdown. That's a runbook your senior engagement manager would write — preconditions, steps, guards. Now anyone on the team can run it, and the guardrail travels with the procedure, not with the person.\n\n[Recovery: if the precondition fails, check the timestamps in data/ENG-0042-engagement.json span 24h — the demo data ships backdated, so a fresh unzip should always pass.]\n\n[Switch back.]" },

  { c: 'Slide_Hooks', section: '201', kind: 'content', mins: 1.5,
    notes: "Hooks. Shell out — or POST JSON — when Claude acts. Pre-hooks fire BEFORE a tool runs and can block it. Post-hooks fire after, for logging or notification.\n\nThe canonical use: a pre-edit hook that blocks Claude from touching production config — or, here, the rate-card data nobody should hand-edit. Or a post-bash hook that logs every command to your audit system.\n\nHTTP hooks are the enterprise pattern — POST JSON to a URL, read the response. No shell scripts on the runner. Payload includes agent_id so you can tell main session from subagents." },

  { c: 'Slide_AutoMemory', section: '201', kind: 'content', mins: 1.5,
    notes: "Auto-memory. Claude captures context as you work — corrections you make, preferences you express, project facts it learns. Recalled next session without being asked.\n\nThis is NOT CLAUDE.md. CLAUDE.md is instructions YOU write and commit — shared with the team. Auto-memory is what CLAUDE writes — machine-local, never committed, in .claude/memory/. Two different stores.\n\n/memory opens the panel: review entries, edit them, clear them. Nothing leaves your machine. People notice Claude 'remembering' across sessions and ask what's being saved — this is the answer." },

  { c: 'Slide_AtFile', section: '201', kind: 'content', mins: 1,
    notes: "The @ symbol gets a specific file into Claude's view. Type @, start typing a filename — autocomplete. When you send, the file's full contents are injected automatically.\n\nFaster and more reliable than asking Claude to go read it. You're saying 'this exact file, I'm certain' instead of 'go find the thing I'm describing.' No room for Claude to guess wrong." },

  { c: 'Slide_ContextCompact', section: '201', kind: 'content', mins: 1,
    notes: "Two slash commands that pair: /context and /compact.\n\n/context shows what's actually in working memory right now — which files, which MCP tools, how full it is. /compact summarizes and compresses when it's getting large. /branch forks the conversation — try a risky direction, keep the original intact, /resume back to either.\n\nThe row people ask about: auto-compact. It fires on its own when you near the context limit — earlier turns get summarized, recent ones stay verbatim. You don't lose work, you lose verbatim scrollback. /context shows the threshold; a PreCompact hook can intercept it. Name it so the audience isn't surprised when 'Compacting…' appears mid-session.\n\nFootnote on the slide: Opus 4.8 runs a 1M-token window. /compact is for marathon sessions now, not reflex — check /context first, you probably have more headroom than you think." },

  { c: 'Slide_DivSession', section: '201', kind: 'content', mins: 0.5,
    notes: '' },

  { c: 'Slide_EffortLevels', section: '201', kind: 'content', mins: 2,
    notes: "Effort. The Faster-to-Smarter slider — how hard Claude thinks before answering.\n\nFive levels. Low: boilerplate, quick edits, things you could almost regex. Medium: daily driving. High: architecture, tricky bugs, anything where being wrong is expensive. Then two Opus-only tiers — xHigh is the default on Opus 4.8, daily driving on the frontier model. Max is the ceiling above it when you genuinely need it to think as hard as possible. Research-grade.\n\nIt's a behavioral signal, not a hard cap — at low effort Claude still thinks on hard problems, just less.\n\nEscape hatches: type 'ultrathink' for one-turn max effort. /effort opens a slider mid-session. /effort auto picks the highest level your current model supports — set it once, stop thinking about which model has which ceiling. (Different feature from /model auto, which picks the model.) On the API it's output_config.effort — replaces the old budget_tokens. Budget teams care about this; it's a cost lever." },

  { c: 'Slide_AdaptiveThink', section: '201', kind: 'content', mins: 1,
    notes: "By default Claude decides for itself how hard to think. Simple rename: answers fast. Tricky architecture question: takes longer, reasons more. You don't manage this — it just happens.\n\nBut you CAN override it. Type 'ultrathink' and that one response gets max depth. Useful for the one question in a session where you really need it to be careful." },

  { c: 'Slide_DivSurfaces', section: '201', kind: 'content', mins: 0.5,
    notes: '' },

  { c: 'Slide_WebCliDesktop', section: '201', kind: 'content', mins: 1,
    notes: "Three surfaces side by side. Web: no install, browser, good for non-terminal people. CLI: power-user surface, full access. Desktop: CLI in a native wrapper, dedicated window.\n\nThe band at the bottom is the part people miss: it's one session. Start a refactor in the CLI, check on it from claude.ai/code on your phone, land it from Desktop. /resume picks up the SAME conversation wherever you are. You're not picking a surface, you're picking where you are right now.\n\nSame agent. Same context files. Same skills. The choice is preference, not capability." },

  // ── 301 — Scale & Integrate ─────────────────────────────────────
  { c: 'Slide_DivMCP', section: '301', kind: 'section', mins: 0.5,
    title: 'MCP & Plugins', sub: 'One protocol, every system the firm already uses',
    notes: '' },

  { c: 'Slide_MCP', section: '301', kind: 'content', mins: 1,
    notes: "MCP is how Claude calls your systems. Stdio or HTTP servers. You give it a tool, it calls the tool. Your practice-management system, the timesheet platform, your ticketing — anything you'd type into a terminal, you can expose as an MCP tool and Claude calls it directly.\n\nFour callouts at the bottom. Auth: servers run with YOUR credentials, not Claude's — same audit surface you already have. Elicitation: a server can prompt back mid-task for structured input. alwaysLoad: pin a server's tools so they're always in context — set it in .mcp.json when 'Claude didn't see my tool' is the complaint. Dev loop: edit .mcp.json, `/mcp` Reconnect picks it up — no restart while you're iterating on a server." },

  { c: 'Slide_DivRemote', section: '301', kind: 'section', mins: 0.5,
    title: 'Remote & Async', sub: 'Scheduled tasks and webhooks — work that runs while you sleep',
    notes: '' },

  { c: 'Slide_ScheduledTasks', section: '301', kind: 'content', mins: 1.5,
    notes: "[c4e-exclusive.]\n\nScheduled Tasks. Cron for Claude agents — configure in Claude Code Web, runs on enterprise infrastructure. Opens PRs you review in the morning.\n\nNightly dep bumps — PR only if tests green. Weekly dead-code sweeps. CVE drops → patch PR before the team wakes. A month-end drift sweep across every open engagement — the reconciliation runbook runs itself, a human reviews the result.\n\nAnd it doesn't have to wait for the clock — routines also fire on webhook triggers, so they react to events. CI breaks on main → it bisects and drafts the fix PR. A new ticket lands → it reproduces, labels, and routes it.\n\nThe row at the bottom is the spectrum of 'do something later.' Ctrl+B fires and forgets. /loop re-runs a PROMPT on an interval. Monitor streams a PROCESS — Claude tails stdout and reacts to each line. Scheduled is the cloud-side cron — or webhook-triggered, for event-driven work. Different tools, pick by what you're waiting on." },

  // ── wrap ─────────────────────────────────────────────────────────
  { c: 'Slide_Powerup', section: 'wrap', kind: 'content', mins: 1,
    notes: "[Dark slide — visual break before recap.] One command. /powerup runs interactive, animated lessons inside the terminal — every feature we covered today, and the ones we skipped. This is the 'what do I do tomorrow morning' answer.\n\nAnd the line underneath: /team-onboarding is the companion for rolling out — it watches how YOU use Claude Code and writes a ramp-up guide for your teammates. /powerup for you, /team-onboarding for them.\n\nHold on it for a beat. Most concrete CTA in the deck." },

  { c: 'Slide_Recap', section: 'wrap', kind: 'content', mins: 1.5,
    notes: "[Auto-filters — only shows checklist items for slides that were actually in this deck.]\n\nDon't read the list. Pick the two or three that landed hardest in the room — usually CLAUDE.md, Plan Mode, and the /reconcile demo. 'If you remember nothing else: write a CLAUDE.md, use Shift+Tab before scary changes, and turn the month-end runbook into a skill.' That's enough for Monday." },

  { c: 'Slide_QA', section: 'wrap', kind: 'content', mins: 1.5,
    notes: "Open floor. The four prompts at the bottom are the questions everyone asks — pricing, security posture, language support, deployment model. If nobody asks anything in the first 5 seconds, prime it: 'The thing people usually want to know about c4e specifically is...' and answer your own question." },

  { c: 'Slide_Thanks', section: 'wrap', kind: 'content', mins: 0.5,
    notes: "[AE email reads from ?ae= URL param — set it before presenting: deck.html?ae=your.name@anthropic.com]\n\nLeave this up. Don't rush off it. The AE contact is the call to action — make sure they see it." },
];
