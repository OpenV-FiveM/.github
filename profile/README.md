# OpenV

[![Join the OpenV Discord](https://img.shields.io/discord/1580597967742836748?style=for-the-badge&logo=discord&logoColor=white&label=Discord&color=5865F2)](https://discord.gg/59jFg4K2Kd)

**An open-source, server-authoritative FiveM framework, written in TypeScript and MIT-licensed.**

> **Status:** Phase 1 (core kernel) in progress. Nothing is released yet.

OpenV is built for servers that run a real economy and a real staff team:

- **Server authority.** Clients send intents; the server validates, authorises, rate-limits and times everything.
- **A double-entry ledger.** Money is integer cents in balanced transactions. Cash is an account, never an item,
  and taxes are applied by the ledger itself.
- **Granular permissions.** Dotted permission nodes, roles, and per-staff allow/deny overrides that can expire.
- **Live, versioned configuration.** Locations, prices and toggles are edited in game with Draft → Publish and
  one-click rollback.
- **Forensic tracing.** Every change carries a `correlationId` across four telemetry streams.
- **Diagnosable.** `openv:doctor` tells you what is wrong and how to fix it.

## Repositories

| Repo | What it is |
| :--- | :--- |
| [`openv`](https://github.com/OpenV-FiveM/openv) | The hub: documentation, build tooling, shared contracts, and every resource as a submodule. **Start here.** |
| [`openv-core`](https://github.com/OpenV-FiveM/openv-core) | The kernel resource |

More resources get their own repo as the [roadmap](https://github.com/OpenV-FiveM/openv/blob/main/docs/05-roadmap.md)
reaches them.

## Community

Join the [OpenV Discord](https://discord.gg/59jFg4K2Kd) for announcements, help and development chat. Security issues
are never reported there: use GitHub's private vulnerability reporting.

## Contributing

Read the [contributing guide](https://github.com/OpenV-FiveM/.github/blob/main/CONTRIBUTING.md) and the hub's
[`AGENTS.md`](https://github.com/OpenV-FiveM/openv/blob/main/AGENTS.md). Report security issues privately, as
described in the [security policy](https://github.com/OpenV-FiveM/.github/blob/main/SECURITY.md).
