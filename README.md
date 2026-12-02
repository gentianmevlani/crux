# Crux (`@islx/crux`)

```text
╒═══════╗ ╒═══════╗ ╒══╗   ╒══╗ ╒══╗  ╒══╗
│ ╓─────╜ │ ╓───┐ ║ │  ║   │  ║ └┐ ╚╗╒╛ ╓╜
│ ║       │ ╚═══╛ ║ │  ║   │  ║  └┐ ╚╛ ╓╜ 
│ ║       │ ╓──┐ ╓╜ │  ║   │  ║  ╒╛ ╓┐ ╚╗ 
│ ╚═════╗ │ ║  │ ╚╗ │  ╚═══╛  ║ ╒╛ ╓╜└┐ ╚╗
└───────╜ └─╜  └──╜ └─────────╜ └──╜  └──╜
```

**Silent-Decision X-Ray, 0-Git-Conflict Semantic Merge Guard, and Post-Diff Behavioral PR Receipts for TypeScript, JavaScript, Python, and Rust.**

[![License: Apache-2.0 AND Elastic-2.0](https://img.shields.io/badge/License-Open--Core-blue.svg)](./LICENSE)
[![Node >= 20](https://img.shields.io/badge/node-%3E%3D20-brightgreen.svg)](./package.json)

Zero `.islx` learning curve required—`@islx/crux` runs directly against your existing repository on day one with zero external npm dependencies.

```sh
npx @islx/crux xray src/checkout.ts
```

---

## Why Crux?

AI coding agents ship syntactically valid, test-passing pull requests full of **silent policy choices**: `<` vs `<=` on refund cutoff boundaries, rounding half-up vs truncation on cents, fail-open vs fail-closed fallbacks, or new `fetch()` / `process.env` reads buried inside a 900-line diff.

Crux surfaces those exact decision points as concrete input/output witnesses before merge:

| Capability | Command | What It Proves / Surfaces |
|---|---|---|
| **Silent-Decision X-Ray** | `crux xray <file>` | Synthesizes boundary perturbations on exported functions, filters dead/equivalent variants, and ranks live policy disagreements by Shannon entropy (`entropyBits`) |
| **Post-Diff PR Receipt** | `crux git-pr [base] [head]` | Compares two Git refs: marks pure refactors `PURE_REFACTOR_PROVEN_EQUIVALENT`, extracts concrete replayable witnesses for behavior changes, and flags authority escalations (`+net:egress:*`, `+secret:env:*`, `+fs:*`, `+proc:*`) |
| **Semantic Merge Guard** | `crux git-merge-guard <branchA> <branchB>` | Detects when two concurrent agent branches merge cleanly in Git (`0` textual conflicts) while violating a shared conservation or state invariant |
| **Repo Crux Scanner** | `crux scan [dir]` | Audits a standalone TypeScript/JS repository for unapproved boundary policies (`OBSERVED_UNAPPROVED` vs counterfactuals) |
| **Crux Studio & MCP** | `crux studio` / `crux mcp` | Local interactive browser dashboard (`http://127.0.0.1:4180`) and 13-tool JSON-RPC 2.0 stdio MCP server |

---

## Quick Start

```sh
# 1. X-Ray a single file for silent agent policy choices
npx @islx/crux xray src/refund.ts

# 2. Review all behavioral & authority deltas on your current Git branch
npx @islx/crux git-pr main HEAD

# 3. Check two parallel agent branches for 0-conflict semantic collisions
npx @islx/crux git-merge-guard agent/coupon-cap agent/loyalty-credit

# 4. Install opt-in pre-push Git verification hook (preserves existing hooks)
npx @islx/crux install-hooks .

# 5. Launch local interactive Crux Studio UI
npx @islx/crux studio --port 4180
```

### Connect to Claude Code, Cursor, Codex, or Antigravity (MCP)

```json
{
  "mcpServers": {
    "islx-crux": {
      "command": "npx",
      "args": ["-y", "@islx/crux", "mcp"]
    }
  }
}
```

---

## Documentation

- [CLI Reference](./docs/CLI.md) — commands, flags, JSON schemas, and CI exit codes
- [MCP Server Tools](./docs/MCP-TOOLS.md) — all 13 JSON-RPC 2.0 tools for pre-code discovery & post-diff review
- [Architecture](./docs/ARCHITECTURE.md) — boundary mutation synthesis, Dual-SMT (`Z3` + `cvc5`) equivalence, and authority delta analysis
- [Security Policy](./SECURITY.md) — containment rules and vulnerability disclosure

## License

Dual-licensed Open-Core (`Apache-2.0 AND Elastic-2.0`) — free for local development, CI/CD pipelines, and internal company use. See [LICENSE](./LICENSE).
