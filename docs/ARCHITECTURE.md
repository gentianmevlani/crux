# Architecture

## 1. Single-Draft Silent-Decision X-Ray

Given a single source draft `f(x)`, Crux synthesizes a lattice of boundary perturbations (`<` <-> `<=`, `>` <-> `>=`, off-by-one constants, rounding modes, guard ordering):

1. **Equivalence & Dead-Branch Pruning**: Candidates that agree with `f(x)` across the input domain (or differ only on unreachable states) are collapsed.
2. **Unsafe Pruning**: Candidates violating explicit safety floors (such as negative balances or NaN propagation) are pruned with concrete counterexample witnesses.
3. **Maximum-Entropy Elicitation**: Remaining live distinct policies are ranked by Shannon entropy (`entropyBits`) so a human reviewer answers the single highest-information scenario first.

## 2. Behavioral + Authority PR Receipts

When reviewing `base..head`:
- Functions whose input/output semantics are unchanged across all tested/symbolic paths are collapsed into `PURE_REFACTOR_PROVEN_EQUIVALENT` (eliminating noisy formatting/renaming diffs).
- Functions with semantic changes emit concrete `(input -> baseOutput vs headOutput)` replay witnesses.
- Static authority regex & AST scanners compute net capability additions across network (`net:egress:*`, `net:http-fetch`), environment secrets (`secret:env:*`), filesystem (`fs:*`), and subprocess execution (`proc:*`). Any unapproved authority escalation flips the receipt verdict to `NO_SHIP`.

## 3. Optional Dual-SMT Acceleration

Crux works out of the box on pure Node.js 20+. When `z3` and/or `cvc5` are available on `PATH`, Crux automatically upgrades bounded checks to unbounded Dual-SMT solver proofs (`PROVEN_DUAL_SMT`).
