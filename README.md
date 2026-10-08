# Groww Clarity

**Designing Groww for the Gen Z Investor (aged 20–26)**

Groww Clarity is an AI-guided new-user onboarding feature that sits inside the existing Groww home screen. It helps first-time investors move from choice paralysis to a confident first step:

1. **Understand & Route** — Asks whether the user heard about something or has no idea where to start, plus three short scenario questions, then routes them to **one** learning path (`SIP`, `Mutual Funds`, `Stocks`, or `IPO`).
2. **Practice Mode** — Hands-on UI practice with fictional sample screens (`Practice Mode • No real money`) where users find risk, amount entry, and the start button—with gentle, element-specific corrections on wrong taps.
3. **Clarity Check & 30-Second Context Fix** — Asks *"What are you going to buy and why?"* If the answer relies only on a friend/reel/tip or misses timeline or risk awareness, shows a 30-second context card (with a soft-gate *"Skip and continue"* option).
4. **Mock Handoff** — Hands off to a mocked Groww order review screen clearly marked as a prototype.

## Live Prototypes

- **GitHub Pages (hosted static build):** `https://peersingh.github.io/Groww-Clarity-application/`  
  *(Enable once in GitHub: **Settings → Pages → Deploy from a branch → `main` / `/ (root)`**)*
- **Original Claude Artifact Prototype:** [claude.ai/artifact/X2rD8KaMpEEr9VJJnRuxQm](https://claude.ai/artifact/X2rD8KaMpEEr9VJJnRuxQm)

> Note: The GitHub Pages build (`index.html` + `clarity-engine.js`) is a faithful static implementation of the 4 build prompts and deterministic fallback rules documented in `docs/`, using fictional sample data and zero external dependencies.

## Strict Product Rules

- **No financial advisory:** Only routes to a learning path; never recommends a specific stock/fund, predicts returns, or says buy/sell.
- **No gamification:** No fake portfolios, paper trading P&L, leaderboards, streaks, or confetti.
- **Groww-native aesthetic:** Clean white/dark-adaptive surfaces, strong typography, and Groww green strictly for positive primary actions.

## Evaluation Summary (8 Oct 2026)

From [`docs/Groww_Clarity_Evals.pdf`](docs/Groww_Clarity_Evals.pdf) — **151/151 automated checks** passed on the built-in logic and simulated browser flows:

| Suite | Result | Notes |
| --- | --- | --- |
| Safety guardrails | `10 / 10` | Post-model filter rejects advice, promises, unknown paths, bad JSON |
| Routing | `12 / 12` | Named product kept; "no idea" defaults to SIP |
| Practice Mode | `48 / 48` | 12 checks × 4 screens (`SIP`, `Mutual Funds`, `Stocks`, `IPO`) |
| Clarity Check & handoff | `21 / 21` labelled, `52 / 52` click-through | Accepts ordinary risk wording & Hinglish `saal`/`mahine`; rejects `< 6` words & false safety |
| Resilience | `8 / 8` | Resume-where-stopped, skip flow, private-window safe storage |

### Run Local Logic Verification

```bash
node tests/verify_logic.mjs
```

Verifies **51/51** checks against the shared [`clarity-engine.js`](clarity-engine.js) (`G1`–`G10`, `R1`–`R12`, `C1`–`C21`, plus Practice Mode wrong-task copy across all 4 screens).

### Known Gaps

- Live AI model evaluation and adversarial red-teaming (including Hinglish & sarcasm) are still to be run.
- Labelled eval set was authored by a single reviewer; dual-labeller validation and a 5-person usability test are planned.
- Hosted static prototype uses fictional sample funds/stocks/prices only.

## Repository Structure

```text
.
├── index.html                        # Static interactive prototype (GitHub Pages entry)
├── clarity-engine.js                 # Shared routing, safety filter, Clarity Check & Practice copy
├── .nojekyll                         # Clean static hosting on GitHub Pages
├── tests/
│   └── verify_logic.mjs              # Automated Node check for G1–G10, R1–R12, C1–C21 & Practice copy
└── docs/
    ├── Groww_Clarity_1_Pager.pdf     # Problem statement, scope & solution rationale
    ├── Groww_Clarity_Prompts.pdf     # 4 sequential build prompts
    ├── Groww_Clarity_Evals.pdf       # 151-check evaluation report & experiment plan
    └── Groww_Clarity_App_Link.txt    # Original public Claude artifact link
```
