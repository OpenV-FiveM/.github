<!-- The chart and the line between the numbers markers are redrawn every day by scripts/profile/build.mjs.
     The rest is written by hand. -->

<a href="https://github.com/OpenV-FiveM/openv">
  <img src="https://raw.githubusercontent.com/OpenV-FiveM/.github/main/profile/assets/banner.png" alt="OpenV, a free and open-source FiveM framework" width="100%">
</a>

OpenV is a free, open-source framework for FiveM roleplay servers. A framework is the layer every other script on a
server is built on: who a player is, what they own, how much money they have, what your staff are allowed to do, and
how the server is set up. ESX and QBCore fill that role on many servers today. OpenV is a fresh take on it, written in
TypeScript and released under the MIT license, so anyone can use it, change it and build on it.

It isn't ready for live servers yet. Everything is being built in the open, and the whole plan is public.

[![Discord](https://img.shields.io/discord/1580597967742836748?style=for-the-badge&label=Discord&logo=discord&logoColor=white&labelColor=101114&color=5865F2)](https://discord.gg/59jFg4K2Kd)
[![Source](https://img.shields.io/badge/Source-101114?style=for-the-badge&logo=github&logoColor=white)](https://github.com/OpenV-FiveM/openv)
[![Roadmap](https://img.shields.io/badge/Roadmap-F0F6FC?style=for-the-badge)](https://github.com/OpenV-FiveM/openv/blob/main/docs/05-roadmap.md)
[![License](https://img.shields.io/badge/License-MIT-2EA44F?style=for-the-badge&labelColor=101114)](https://github.com/OpenV-FiveM/openv/blob/main/LICENSE)

## What it does differently

**Money adds up.** On most servers money is a number stored on a player, and any script can change it. That is where
duplication glitches and vanished money come from. OpenV keeps money the way a bank does: every payment is written
down as money leaving one account and arriving in another, in a single step, and the books always balance. Cash is an
account rather than an item, so it can't be duplicated by dropping it. Taxes are taken automatically by rules you
set, and every payment can be traced back to whatever caused it.

**The server decides.** A player's game only ever asks to do something. Before anything happens, the server checks
that it is allowed, that the numbers make sense and that enough time has passed. Prices, amounts and positions sent by
a player are never taken at face value, and rejected requests are logged for your staff.

**Permissions per person.** Staff get roles, and on top of that you can grant or block a single permission for a
single person, with an expiry date if you like. Dangerous permissions are marked as such, and nobody can hand out
more power than they have themselves.

**Change the server without a restart.** Shop prices, locations, toggles and other settings live in the database
instead of files. A change starts as a draft, gets checked, then goes live, and every version is kept, so a bad change
can be undone in one click.

**A record of everything.** Every change to money, settings, the world or security carries an id that links together
everything it caused. When a player says their money disappeared, staff can follow exactly what happened, step by
step.

**Setup that explains itself.** A built-in health check looks at the database, the server settings and OpenV itself.
Every problem it finds comes with the exact fix.

## How it's built

OpenV is a few large resources rather than dozens of small ones. A core resource looks after accounts, money,
permissions and logging. Everything else, from government and banking to inventory and jobs, is added as modules that
talk to the core through one documented interface, and every in-game screen comes from a single UI resource that
keeps the look consistent. All of it is written in TypeScript and tested automatically on every change.

## Roadmap

| Stage | What it brings | Status |
| :--- | :--- | :--- |
| Planning | The full design, public in the repository | Done |
| Core | Accounts, money, permissions, activity logs and the health check | In progress |
| Building blocks | Developer kits, characters, government, treasury and taxes | Planned |
| Screens and live editor | The in-game look and feel, and the settings editor | Planned |
| Gameplay | Banking, inventory, vehicles, jobs and businesses | Planned |

## Activity

<!-- numbers:start -->
9 commits across 2 repositories in the last year.
<!-- numbers:end -->

### Commits in the last year

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/OpenV-FiveM/.github/main/profile/assets/commits-dark.svg">
  <img src="https://raw.githubusercontent.com/OpenV-FiveM/.github/main/profile/assets/commits-light.svg" width="100%" alt="Commits to OpenV's public repositories in the last year, by week">
</picture>

## Get involved

The [Discord](https://discord.gg/59jFg4K2Kd) is the place for news, questions and ideas. If you want to help build
OpenV, start with the [contributing guide](https://github.com/OpenV-FiveM/.github/blob/main/CONTRIBUTING.md) and the
[main repository](https://github.com/OpenV-FiveM/openv). Security problems should be reported privately, as described
in the [security policy](https://github.com/OpenV-FiveM/.github/blob/main/SECURITY.md), never in public.

---

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/OpenV-FiveM/.github/main/profile/assets/logo-white.png">
    <img src="https://raw.githubusercontent.com/OpenV-FiveM/.github/main/profile/assets/logo-black.png" alt="OpenV" width="140">
  </picture>
</p>
