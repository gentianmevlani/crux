# MCP Server Tools (`crux mcp`)

`crux mcp` speaks MCP protocol versions `2025-03-26` and `2024-11-05` over `stdio` (supporting both newline-delimited JSON and `Content-Length` framing).

## Exposed Tools (13)

| Tool | Stage | Purpose |
|---|---|---|
| `crux_discover` | Pre-code | Surfaces clickable scenario disagreements for a prompt in `< 1s` |
| `crux_resolve` | Pre-code | Crystallizes human scenario selections into an Ed25519-signed `.islx-crux.lock.json` |
| `crux_scan_repo` | Audit | Scans a TypeScript/JS repository for unapproved boundary policies |
| `crux_xray_draft` | In-flight | Runs Single-Draft Silent-Decision X-Ray on newly drafted agent code |
| `crux_pr_receipt` | Post-diff | Computes Behavioral + Authority PR Receipt between base and head file maps |
| `crux_git_pr` | Post-diff | Generates a PR Receipt directly from two Git refs (`baseRef`, `headRef`) |
| `crux_semantic_merge` | Multi-agent | Detects 0-conflict semantic collisions across in-memory agent diffs |
| `crux_git_merge_guard` | Multi-agent | Detects 0-conflict semantic collisions across two Git branches |
| `crux_verify_lock` | CI / Gate | Verifies an implementation file against a signed `.islx-crux.lock.json` |
| `crux_prove_inductive` | Stateful | Proves unbounded `k -> infinity` inductive invariants & step bisimulation |
| `crux_resynthesize_laws` | Evolution | Updates code from revised laws while proving zero blast radius outside changed clauses |
| `crux_verify_choreography` | Distributed | Verifies multi-service choreography DAG invariants |
| `crux_import_commons_pkg` | Reuse | Verifies a proof-carrying `.cruxpkg` capability envelope |
