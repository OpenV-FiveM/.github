# Security Policy

OpenV is server-authoritative: a client that can move money, change permissions, bypass a rate limit, write a
server-owned state bag or skip a timed action is a security bug.

## Reporting a vulnerability

**Do not open a public issue.** Use GitHub's private vulnerability reporting: open the affected repository, go to
**Security → Report a vulnerability**, and include:

- the affected repository and commit or version;
- what an attacker can do, and what they need (a normal player, staff, console access);
- steps to reproduce, ideally with the `correlationId`s from the server log.

We acknowledge reports as soon as we can and publish an advisory with credit (unless you prefer otherwise) once a
fix is released.

## Supported versions

Until 1.0, only the latest commit on `main` of each repository receives fixes.
