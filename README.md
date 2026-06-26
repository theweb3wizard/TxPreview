<div align="center">
  <br />
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://img.shields.io/badge/TxPreview-%23d4a574?style=for-the-badge&logo=data:image/svg%2bxml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJub25lIiBzdHJva2U9IiMwMDAiIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIj48cG9seWdvbiBwb2ludHM9IjEyIDIgMTUuMDkgOC4yNiAyMiA5LjI3IDE3IDE0LjE0IDE4LjE4IDIxLjAyIDEyIDE3Ljc3IDUuODIgMjEuMDIgNyAxNC4xNCAyIDkuMjcgOC45MSA4LjI2IDEyIDIiLz48L3N2Zz4=">
    <img src="https://img.shields.io/badge/TxPreview-%23d4a574?style=for-the-badge&logo=data:image/svg%2bxml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJub25lIiBzdHJva2U9IiMwMDAiIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIj48cG9seWdvbiBwb2ludHM9IjEyIDIgMTUuMDkgOC4yNiAyMiA5LjI3IDE3IDE0LjE0IDE4LjE4IDIxLjAyIDEyIDE3Ljc3IDUuODIgMjEuMDIgNyAxNC4xNCAyIDkuMjcgOC45MSA4LjI2IDEyIDIiLz48L3N2Zz4=">
  </picture>

  <h1 align="center" style="margin-top: 0;">TxPreview</h1>

  <p align="center">
    <strong>See exactly what an Ethereum transaction will do — before you sign it.</strong>
    <br />
    State changes · Event logs · Gas breakdown · Risk detection
  </p>

  <p align="center">
    <a href="#-why-txpreview"><strong>Why?</strong></a>
    ·
    <a href="#-key-features"><strong>Features</strong></a>
    ·
    <a href="#-what-makes-this-different"><strong>Engineering Deep-Dive</strong></a>
    ·
    <a href="#-architecture"><strong>Architecture</strong></a>
    ·
    <a href="#-getting-started"><strong>Setup</strong></a>
  </p>

  <p align="center">
    <img src="https://img.shields.io/badge/Next.js_16-000000?style=flat-square&logo=next.js&logoColor=white" alt="Next.js 16" />
    <img src="https://img.shields.io/badge/React_19-087EA4?style=flat-square&logo=react&logoColor=white" alt="React 19" />
    <img src="https://img.shields.io/badge/TypeScript_5-3178C6?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript 5" />
    <img src="https://img.shields.io/badge/Tailwind_CSS_4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white" alt="Tailwind CSS 4" />
    <img src="https://img.shields.io/badge/Ethers.js_6-2535A0?style=flat-square&logo=ethereum&logoColor=white" alt="Ethers.js 6" />
    <img src="https://img.shields.io/badge/Alchemy_API-4A4A4A?style=flat-square&logo=data:image/svg%2bxml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxNiIgaGVpZ2h0PSIxNiIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJub25lIiBzdHJva2U9IndoaXRlIiBzdHJva2Utd2lkdGg9IjIiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCI+PGNpcmNsZSBjeD0iMTIiIGN5PSIxMiIgcj0iMTAiLz48cG9seWxpbmUgcG9pbnRzPSIxMiA2IDEyIDEyIDE2IDE0Ii8+PC9zdmc+" alt="Alchemy API" />
  </p>
</div>

<br />

---

## 🧠 Why TxPreview?

Every day, people lose millions to malicious transactions — blind approvals, hidden `permit` signatures, transfers to fake addresses. Even on testnets, debugging a reverted transaction means parsing opaque hex until you want to throw your laptop out the window.

**TxPreview is the tool I wished existed when I was debugging smart contract interactions.** It lets you paste a raw transaction or build a function call, and see — in human-readable form — exactly what would happen if you signed it. No wallet connection. No on-chain broadcast. No guesswork.

I built it to scratch my own itch, but the real goal was to create something that demonstrates **clean architecture, defensively-written code, and thoughtful UX** — the same qualities I'd bring to any engineering team.

---

## ✨ Key Features

### Two Ways to Simulate

| Paste Raw TX | Build Function Call |
|-------------|-------------------|
| Paste any signed/unsigned tx hex → get decoded state changes, events, and gas | Enter a contract address → auto-fetch ABI from Etherscan → select function → fill typed params → encode and simulate |

### What You Get Back

| After clicking "Simulate", TxPreview shows you: |
|---|
| **State Changes** — Every asset that moves (ETH, ERC-20, ERC-721, ERC-1155), color-coded red for outgoing, green for incoming |
| **Event Logs** — Decoded event names, signatures, and typed arguments |
| **Gas Breakdown** — Visual bar chart: Base Fee / Priority Fee / Calldata Cost with estimated total |
| **Risk Warnings** — Critical and warning-level flags for approvals, permits, zero-address targets, high gas, and revert reasons |

### What Makes It Feel Polished

- **Real-time hex validation** — green dot when valid, red glow when malformed, character counter on calldata
- **Type-colored parameter badges** — blue for `uint/int`, purple for `address`, amber for `bytes`, emerald for `bool`
- **Elapsed timer + shimmer bar** during loading — no infinite spinner guesswork
- **Staggered entrance animations** — rows cascade in, not slam down
- **Dismissible warning cards** with severity-coded gradients and icons
- **Scenario persistence** — save up to 10 simulations to localStorage with relative timestamps, reload any time
- **Graceful degradation banner** — when Alchemy's simulation API is overloaded, the app tells you instead of silently failing
- **Dark gold theme** — custom color system, grid background, glow effects, polished scrollbar

---

## 🔬 What Makes This Different

*This section is the engineering — the decisions that matter.*

### 1. Race Condition-Proof Async

A user mashes "Simulate" three times. Most apps fire three requests and render whichever returns last — leading to garbage UI. TxPreview uses an **`AbortController` per simulation call**:

```typescript
const abortRef = useRef<AbortController | null>(null);

const simulate = useCallback(async (tx: TxInput) => {
  if (abortRef.current) abortRef.current.abort();  // cancel in-flight
  const controller = new AbortController();
  abortRef.current = controller;
  // ... fetch ...
  if (controller.signal.aborted) return;            // discard stale response
  setState({ ... });                                 // only latest wins
}, []);
```

**Why this matters:** It prevents stale-state bugs without adding state-machine complexity. Every new simulation atomically cancels the previous one.

### 2. Zero-Dependency Form State

TxPreview ships with all form validation in a single hook (`useTxInput.ts`). No `react-hook-form`, no `zod`, no `formik`. Just 196 lines of TypeScript:

- Manual field-level and cross-field validation
- Type coercion for ABI parameters (`bool` → boolean, `uint256` → BigInt, `address` → string)
- Consistent error shape consumed by the UI

I chose this intentionally — for a form this specific (two modes, dynamic parameter rendering, Etherscan integration), a generic form library would fight me more than help.

### 3. Triple-Layer Fallback Architecture

The simulation pipeline degrades gracefully at every level:

```
alchemy_simulateAssetChanges  ─┬─ success → parsed state changes
                                └─ failure → eth_estimateGas (empty changes, valid gas)

alchemy_simulateExecution    ─┬─ success → decoded event logs
                               └─ failure → eth_estimateGas (empty logs, valid gas)

eth_estimateGas              ─┬─ success → gas used
                              └─ failure → error state
```

If the simulation API is degraded, the user sees an amber banner: *"Gas estimates are accurate, but state changes and events are unavailable."* No crash, no spinner that never resolves.

### 4. Explicit Risk Detection, Not Black-Box Scoring

`detectRisks()` runs after every simulation and flags specific, explainable conditions:

| Condition | Severity | Rationale |
|-----------|----------|-----------|
| `gasUsed > 1,000,000` | ⚠ Warning | Likely to fail or be very expensive |
| `approve()` to `0x0...` | 🔴 Critical | Classic rug-pull pattern |
| `approve()` (any) | ⚠ Warning | Spender can drain your tokens |
| `permit()` / `permit2()` | ⚠ Warning | Signature-based approval — verify domain |
| `to = 0x0...` | 🔴 Critical | Targeting the zero address |
| `execution.status === "0x0"` | 🔴 Critical | Transaction reverted — reason displayed |

Each warning is dismissible, severity-coded (red/amber/green), and comes from explicit heuristics — not a magic "risk score" you can't reason about.

### 5. Doesn't Touch Your Wallet

No `window.ethereum`, no connect button, no `eth_requestAccounts`. The app never needs your private key. It reads from your keyboard, sends to Alchemy's fork node, and renders the result. This is a deliberate security posture: **simulation should be a read-only operation.**

---

## 📐 Architecture

```
src/
├── app/                           # Next.js App Router entry
│   ├── globals.css                # Tailwind v4 + 11 custom keyframe animations
│   ├── layout.tsx                 # Root layout: fonts, metadata, ErrorBoundary wrapper
│   └── page.tsx                   # Single-page orchestrator (199 lines)
├── components/                    # 8 presentational components
│   ├── TxInput.tsx                # Tab switcher + Simulate button
│   ├── PasteTxTab.tsx             # Raw TX form fields
│   ├── BuildFunctionTab.tsx       # ABI fetch + function selector + dynamic params
│   ├── ResultsPanel.tsx           # 3-tab result viewer
│   ├── SimulationStatus.tsx       # 4-state status banner
│   ├── WarningCard.tsx            # Severity-coded dismissible alert
│   ├── Sidebar.tsx                # Saved scenarios list
│   └── ErrorBoundary.tsx          # React error boundary with recovery UI
├── hooks/                         # All state lives here — no external state libs
│   ├── useSimulation.ts           # Simulation lifecycle + AbortController
│   └── useTxInput.ts              # Form state + validation + tx building
└── lib/                           # Pure functions, no React dependency
    ├── alchemy.ts                 # Alchemy RPC wrappers + risk detection
    ├── ethers-utils.ts            # Tx parsing, ABI encoding, formatting
    ├── etherscan.ts               # Etherscan ABI fetching
    ├── localStorage.ts            # Scenario CRUD (max 10)
    └── types.ts                   # All interfaces
```

### Data Flow (simplified)

```
User types → useTxInput builds TxInput
                          ↓
             useSimulation fires simulateAll()
                          ↓
        ┌─────────────────┼─────────────────┐
        ↓                 ↓                  ↓
  eth_estimateGas   simulateAsset    simulateExecution
        ↓                 ↓                  ↓
    gasUsed          changes[]           logs[]
                          ↓
                   detectRisks()
                          ↓
              SimulationResult + Risk[]
              rendered by ResultsPanel + WarningCards
                          ↓
              Save → localStorage → Sidebar → reload
```

### Key Design Decisions at a Glance

| Decision | Why |
|----------|-----|
| No Context / Redux / Zustand | Single-page, two hooks — Context adds indirection with zero benefit at this scale |
| Props drilling (32 props on TxInput) | Maximally explicit data flow. Easy to trace, test, and refactor |
| AbortController for cancellation | Prevents stale-state race conditions without Promises.race complexity |
| Manual form validation | The form is too domain-specific for generic libraries — dynamic ABI params, Etherscan fetch, hex validation |
| Fallback to `eth_estimateGas` | Simulation APIs occasionally degrade — better to return partial results than fail completely |
| Vanilla localStorage | Scenarios are small JSON blobs — localStorage is simpler than IndexedDB and more portable than a DB |

---

## 🛠 Tech Stack

| Layer | Choice | Why |
|-------|--------|-----|
| **Framework** | Next.js 16 (App Router) | SSR for fast initial load, file-based routing, Vercel deploy |
| **UI** | React 19 | Latest concurrent features, `use()` hook potential |
| **Language** | TypeScript 5 (strict) | Catches class of bugs at compile time that would otherwise require runtime fuzzing |
| **Styling** | Tailwind CSS 4 | Zero-runtime CSS, utility-first, `@theme` directive for design tokens |
| **Ethereum** | Ethers.js 6 | First-class ESM, BigInt-native, cleaner ABI encoding API than v5 |
| **Simulation** | Alchemy Enhanced API | `simulateAssetChanges` + `simulateExecution` — the only reliable way to get decoded state diffs without running a node |
| **ABI Fetch** | Etherscan API | Free, well-documented, no API key required for read-limited usage |

---

## 🚀 Getting Started

```bash
# Clone
git clone https://github.com/yourusername/txpreview.git
cd txpreview

# Install
npm install

# Configure (copy and fill in your API keys)
cp .env.example .env.local
```

**Required environment variables:**

```env
NEXT_PUBLIC_ALCHEMY_API_KEY=sk-...          # Get at https://alchemy.com
NEXT_PUBLIC_ETHERSCAN_API_KEY=...           # Get at https://etherscan.io/myapikey
NEXT_PUBLIC_NETWORK=sepolia                  # sepolia | mainnet | goerli | polygon
```

```bash
# Start development
npm run dev              # → http://localhost:3000

# Production build
npm run build && npm start
```

> **💡** Start with **Sepolia** to test with free testnet ETH. Switch to `mainnet` when you're ready for production use.

---

## 📸 Demo

<p align="center">
  <i>↓ Screenshot goes here — paste a recording or image of your local instance ↓</i>
</p>

<p align="center">
  <code>npm run dev</code> → open <a href="http://localhost:3000">http://localhost:3000</a> → paste a transaction → see results
</p>

The app is a single page. The left sidebar is the input panel. The right side shows simulation results. On mobile, the sidebar moves to the bottom.

---

## 🧪 Project Status

**Complete and functional.** Build passes with zero TypeScript errors. All core features work end-to-end on Sepolia and mainnet.

What I'd add next with more time:
- Multi-chain support (Base, Arbitrum, Optimism)
- WalletConnect integration to pull pending transactions
- Batch simulation (run multiple txs in sequence)
- Transaction diff view (before/after state comparison)

---

<div align="center">
  <br />
  <sub>
    Built by someone who believes great software is <strong>clean, correct, and considerate of the person using it.</strong>
    <br />
    <a href="https://github.com/yourusername">GitHub</a>
    ·
    <a href="https://linkedin.com/in/yourprofile">LinkedIn</a>
  </sub>
  <br />
  <br />
  <sub>
    <code>Next.js 16</code>
    ·
    <code>React 19</code>
    ·
    <code>TypeScript 5</code>
    ·
    <code>Tailwind CSS 4</code>
    ·
    <code>Ethers.js 6</code>
    ·
    <code>Alchemy API</code>
  </sub>
</div>
