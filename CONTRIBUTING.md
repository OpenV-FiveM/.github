# Contributing to OpenV

Thanks for helping. These rules apply to every repository in the OpenV-FiveM organisation, to humans and to AI
agents alike. The full contract is the hub's [`AGENTS.md`](https://github.com/OpenV-FiveM/openv/blob/main/AGENTS.md);
this page is the short version.

## Where things live

- **`openv` (the hub)** holds the documentation (`docs/`), the build tooling, `@openv/contracts` and
  `@openv/shared`, and every resource as a git submodule. Develop from here:

  ```sh
  git clone --recurse-submodules https://github.com/OpenV-FiveM/openv
  cd openv/framework
  pnpm install
  pnpm check && pnpm test && pnpm build
  ```

- **`openv-<name>`** repos each hold one FiveM resource's source.

## How a change flows

1. Change the resource in its own repo, in a branch, with tests for any pure logic.
2. In the hub, bump that resource's submodule pointer **and update the docs in the same commit** if the change
   touches anything public: an export, event or RPC, a permission node, a config key, a command, a database table, a
   telemetry event, or an FXServer API.
3. Both pull requests must pass CI (`pnpm check`, `pnpm test`, `pnpm build`).

## Rules that are never bent

- **Phases are locked.** Work only in the active phase of the
  [roadmap](https://github.com/OpenV-FiveM/openv/blob/main/docs/05-roadmap.md). No placeholder code for later phases.
- **No guessing.** Every FiveM native, event, convar and `oxmysql` export must be in the
  [verified API ledger](https://github.com/OpenV-FiveM/openv/blob/main/docs/reference/fxserver-apis.md) or be added to
  it, with a source, in the same change.
- **The server decides.** Never trust a client-sent amount, price, position, item or duration.
- **Money only moves through the ledger.** No add/remove-money helpers. Cash is an account, not an item.
- **One UI host.** Only `openv-ui` may own the NUI page or input focus.
- **Licences.** OpenV is MIT. Never copy code, markup, CSS or assets from GPL/LGPL projects. Ideas and behaviour
  only, re-implemented from scratch.

## Pull requests

Fill in the pull request template. Keep pull requests to one topic. Describe how you tested, including in-game steps
when behaviour changes.
