## What and why

<!-- One topic per pull request. Link the issue if there is one. -->

## Task Gate (AGENTS.md §9)

- [ ] **Phase & scope:** this change belongs to the active phase and touches nothing outside it.
- [ ] **Sources:** docs, contracts and API ledger entries consulted are listed below.
- [ ] **No unverified APIs:** every native, event, convar and `oxmysql` export is in `docs/reference/fxserver-apis.md`.
- [ ] **Invariants:** no raw money changes, no NUI outside `openv-ui`, no cross-module SQL, no FiveM globals in pure
      code, no copied GPL/LGPL code, every state change carries a `correlationId`.
- [ ] **Public docs sync:** docs updated in the same hub commit, or explained below why none were needed.
- [ ] **Verification:** `pnpm check`, `pnpm test`, `pnpm build` pass.

## How it was tested

<!-- Commands run, and numbered in-game steps if behaviour changed. -->
