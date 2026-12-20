# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Public site: static HTML and CSS, no build step, in `web/` of this repository, published with GitHub Pages through a GitHub Actions workflow at https://alfalfabrowser.cuycoders.dev (confirmed by the user, 2026-12-20). It stays out of `docs/`, which ships inside the npm package.

## Users

- Primary (confirmed by the user, 2026-12-20): developers who have their own AI agent or their own harness and need to give it a real browser. They reach AlfalfaBrowser by HTTP on 127.0.0.1, by the `alfalfabrowser` CLI with `--json`, or by MCP.
- Claude Code, Cursor, Codex and Claude Desktop already ship browser tools; they appear as compatible MCP clients, not as the main audience.
- Spanish first, English second (`README.md`, `README.en.md`).

## Product Purpose

AlfalfaBrowser lets an AI agent drive a Chrome-engine browser (Chrome, Edge, Brave, Chromium, Arc) through one core with three interfaces: MCP, CLI and a local HTTP API. A person approves the risky actions. Success: someone with their own agent installs it in minutes, without admin rights, and their agent reads and acts on real web pages with few tokens.

## Positioning

- Any agent, not one vendor: a homemade harness can use it over local HTTP or the CLI, any MCP client over MCP.
- No administrator permission: one executable in a user folder (`~/.local/bin`, `%LOCALAPPDATA%\Programs`), no `sudo`, no browser extension, uses the browser already installed with its own isolated profile. Approvals use the normal system dialog (`osascript` on macOS).
- The person approves what matters: form submits, purchases, uploads, downloads and JavaScript wait for a yes in a system dialog.
- Few tokens: compact accessibility snapshot with refs (`e5`), `snapshot --diff`, `find`.
- Visible (border and notice only from the next release; 0.8.0 ships the leaf cursor alone): a green border and the notice «AlfalfaBrowser en uso» mark the tab while the agent works, and a leaf cursor (from AlfalfaDesktop) shows where it acts; none of it appears in the tool's screenshots.

## Operating Context

- Version 0.8.0, pre-release, not on npm. Install from GitHub Releases (binaries for macOS arm64/x64, Linux x64/arm64, Windows x64, plus a `.tgz`).
- Real use tested only on macOS. Windows and Linux pass automated tests only; nobody has used it for real on Windows. Copilot integration is untested.
- Detection of risky actions is a heuristic: a button outside a form that does not look like a purchase is clicked without asking.
- `npm -g` can need `sudo` when Node is installed system-wide; a binary downloaded with a browser is blocked by Gatekeeper on macOS, `curl` is not.
- Legacy names kept: `~/.cuybrowser`, `CUYBROWSER_*`, MCP id `cuybrowser`. The project was called CuyBrowser.

## Capabilities and Constraints

- Commands: `start`, `navigate`, `snapshot` (`--diff`), `find`, `click`, `type` (`--submit`), `screenshot`, `confirm`, `handoff`, `setup <claude-code|cursor|codex>`, `serve --http` (port 47777, token in `~/.cuybrowser/token`, rejects requests with `Origin`), `install-browser`, `audit_recent`.
- Security policy in `~/.cuybrowser/policy.yaml`: domains, exact origins, local network, audit log `audit.jsonl` without typed text, downloads in quarantine, `attach` mode for an already open Chrome (off by default).
- The agent never types passwords: the person signs in by hand in the isolated profile.
- License MIT. Repository https://github.com/0sw2ld0/AlfalfaBrowser.

## Brand Commitments

- Member of the AlfalfaCode family (confirmed by the user, 2026-12-20): shares the «Alfalfa» name, the alfalfa leaf and the language of https://alfalfacode.cuycoders.dev, and links to its siblings AlfalfaCode and AlfalfaDesktop. Made by CuyCoders (https://cuycoders.dev).
- Name written «AlfalfaBrowser», command `alfalfabrowser`.
- Voice: plain, short Spanish; honest about what is untested.

## Evidence on Hand

- Real CLI output can be captured from the installed binary (0.8.0 at `~/.local/bin/alfalfabrowser`).
- A vertical demo video is planned once the new CuyMercado web is restored; until then there is no video.
- Not available and must not be invented: download counts, users, testimonials, benchmarks of token savings, Windows or Copilot success stories.

## Product Principles

1. Lead with the agent owner's job: give your agent a browser.
2. Say plainly what needs no admin rights and what is still untested.
3. The person stays in charge of anything that matters.
4. Show real commands and real output, never mock claims.
