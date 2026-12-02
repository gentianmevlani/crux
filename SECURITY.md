# Security Policy

- **No Implicit Mutation of Global Git State**: `crux install-hooks` requires an explicit repository path containing `.git` and never overwrites existing hooks without `--force`.
- **Sandboxed Candidate Evaluation**: Candidate perturbations execute inside isolated `node:vm` contexts with bounded step/timeout budgets.
- **Local Studio Binding**: `crux studio` binds to `127.0.0.1` by default.

## Reporting a Vulnerability

Report security vulnerabilities privately via GitHub Security Advisories on [Ship-gate/crux](https://github.com/Ship-gate/crux/security).
