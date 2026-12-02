# CLI Reference (`@islx/crux`)

Binaries: `crux` and `islx-crux` (identical entrypoints).

## Commands

### `crux xray <file> [--intent "<text>"]`
Synthesizes boundary and operator perturbations over exported functions in `<file>`, prunes unreachable or behaviorally equivalent mutants, and outputs JSON listing every live distinct policy (`entropyBits`, `cruxes`, and concrete witness inputs).

### `crux scan [repo-dir]`
Scans exported TypeScript/JavaScript functions across `[repo-dir]` (default `.`) and reports open behavioral cruxes alongside observed repository outputs vs counterfactual options.

### `crux crux "<prompt>" [--repo <dir>] [--fn <name>] [--choose <opt,...> --approve-by <actor> --out <dir>]`
Matches `<prompt>` against repository functions, surfaces scenario disagreements, and—when `--choose` and `--approve-by` are supplied—crystallizes an Ed25519-signed `.islx-crux.lock.json` behavioral lockfile.

### `crux git-pr [base] [head] [--repo <dir>] [--json] [--no-smt] [--no-worktrees] [--allow <cap,...>] [--approve-by <actor>]`
Generates a Behavioral + Authority PR Receipt across a Git range.
- Defaults to merge-base against `main`/`master` when `[base]` is omitted, and `HEAD` when `[head]` is omitted.
- Automatically checks active linked Git worktree branches unless `--no-worktrees` is set.
- **Exit code**: `0` when verdict is `SHIP`; `1` when `NO_SHIP` or unapproved authority/behavioral deltas remain.

### `crux git-merge-guard <branchA> <branchB> [--repo <dir>] [--violation "<smt-expr>"]`
Traces cross-file imports across `<branchA>` and `<branchB>`, simulates their merged composition, and checks `--violation` (default `(< $final 0)`). Exits `0` if `mergeAllowed: true`, `1` otherwise.

### `crux pr --base <file1> --head <file2> [--lock <lock.json>] [--allow <cap,...>] [--approve-by <actor>]`
Compares two standalone file revisions without requiring Git history. Exits `1` on `NO_SHIP`.

### `crux install-hooks [repo-dir] [--base main] [--force]`
Installs a managed `.git/hooks/pre-push` hook running `crux git-pr`. Refuses to overwrite existing third-party hooks (`EXISTING_HOOK_PRESERVED`) unless `--force` is passed.

### `crux inductive-demo`
Runs a self-contained demonstration of unbounded `k -> infinity` symbolic induction and protocol bisimulation over stateful escrow transitions.

### `crux studio [--port 4180] [--repo <dir>]`
Starts the local interactive Crux Studio HTTP server bound to `127.0.0.1`.

### `crux mcp`
Starts the dual-framed (`NDJSON` + `Content-Length`) JSON-RPC 2.0 MCP server on `stdin`/`stdout`.
