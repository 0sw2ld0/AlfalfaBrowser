# AlfalfaBrowser

Do you have your own agent or your own harness? Give it a real browser: AlfalfaBrowser connects it to Chrome over MCP, the terminal or local HTTP, and asks for your approval before anything sensitive. The agent reads pages in a format that uses few tokens.

Website: [alfalfabrowser.cuycoders.dev](https://alfalfabrowser.cuycoders.dev) · [Español](README.md)

> **Status: version 0.8.0, a test release. It is not on npm.** Before submitting forms, buying, uploading or downloading files, or running JavaScript, AlfalfaBrowser asks for your approval in a system dialog. That detection is a heuristic: a button in a web app that does not belong to a form and does not look like a purchase is clicked without asking, so supervise the agent on important accounts. Real-world use has only been tested on macOS. On Linux and Windows the automated tests run, and they use a simulated approver instead of the system dialog.

## Why AlfalfaBrowser

- **For any agent.** Your own harness uses it through the [local HTTP API](#http-api) or the terminal, with JSON responses. Any MCP client uses it over MCP. There is automatic registration for Claude Code, Cursor and Codex, manual setup for Claude Desktop, and a skill for GitHub Copilot, the last one not tested yet.
- **No admin rights.** It is a single executable that lives in a folder of your user account (`~/.local/bin`, `%LOCALAPPDATA%\Programs`), with no `sudo`. It installs no extensions. It uses the Chrome, Edge, Brave… you already have, with its own profile, separate from yours. Approvals appear in the normal system dialog; on macOS, through `osascript`, without asking for the Accessibility permission.
- **You approve what is sensitive.** Submitting forms, buying, uploading or downloading files and running JavaScript wait until you say yes.
- **Few tokens.** The agent reads a compact snapshot of the page, with refs to act on each element. With `--diff` it sees only what changed, and with `find` it looks for an element on a large page.
- **You see what it does.** A leaf-shaped cursor shows where it clicks. From the next release, a green border and the notice "AlfalfaBrowser en uso" ("AlfalfaBrowser in use") also mark the tab: it is already on `main`, but not in 0.8.0. None of that appears in screenshots.

## Contents

- [Quick start](#quick-start)
- [Installation](#installation)
- [Connect your agent](#connect-your-agent)
- [Usage](#usage)
- [Browser](#browser)
- [Security](#security)
  - [Recent audit](#recent-audit)
  - [Exact origins and local network](#exact-origins-and-local-network)
- [Sessions on sites that require sign-in](#sessions-on-sites-that-require-sign-in)
- [Connect to a Chrome that is already open](#connect-to-a-chrome-that-is-already-open)
- [HTTP API](#http-api)
- [Windows](#windows)
- [Build the binary](#build-the-binary)
- [Development](#development)
- [Legacy names](#legacy-names)
- [License](#license)

## Quick start

For a Mac with Apple Silicon. On other machines, see [Installation](#installation).

Create a folder in your user account for the executable:

```bash
mkdir -p ~/.local/bin
```

Download it with `curl`. That way macOS does not block it; if you download it with a browser, Gatekeeper stops it until you allow it in System Settings:

```bash
curl -fLo ~/.local/bin/alfalfabrowser https://github.com/0sw2ld0/AlfalfaBrowser/releases/download/v0.8.0/alfalfabrowser-macos-arm64
```

```bash
chmod +x ~/.local/bin/alfalfabrowser
```

Add the folder to your `PATH`. This command is for zsh, the default shell on macOS, and you only need it once:

```bash
echo 'export PATH="$HOME/.local/bin:$PATH"' >> ~/.zshrc
```

```bash
source ~/.zshrc
```

Check that it is found:

```bash
alfalfabrowser --version
```

Try it yourself from the terminal. `start` opens the browser:

```bash
alfalfabrowser start
```

```bash
alfalfabrowser navigate https://example.com
```

```bash
alfalfabrowser snapshot
```

The snapshot shows the page with a ref for each element, such as `e6`. More commands in [Usage](#usage).

Now connect it to your agent:

- **Your own harness:** call the [local HTTP API](#http-api), or run the same commands with `--json`.
- **An MCP client:** register it with `setup` and reopen the client. Below is the example for Claude Code; for Cursor or Codex, replace `claude-code` with `cursor` or `codex`. For other clients, see [Connect your agent](#connect-your-agent).

```bash
alfalfabrowser setup claude-code
```

## Installation

### Requirements

- A Chrome-engine browser: Google Chrome, Microsoft Edge, Brave, Chromium or Arc. If you have none, AlfalfaBrowser can download its own Chromium once, when you ask it to ([see below](#browser)). No extension is needed: it opens the browser with its own profile, separate from yours.
- macOS. Linux needs `zenity` or `kdialog` to approve actions. On Linux and Windows only the automated tests run; real-world use has not been tested. On Windows, follow [these steps](#windows).
- Node.js 20 or later, only if you install it with npm or build it. The executable does not need it.

### With the executable, no Node.js

Each platform has its binary in [Releases](https://github.com/0sw2ld0/AlfalfaBrowser/releases). For example, on a Mac with Apple Silicon, in the current folder:

```bash
curl -fLo alfalfabrowser https://github.com/0sw2ld0/AlfalfaBrowser/releases/download/v0.8.0/alfalfabrowser-macos-arm64 && chmod +x alfalfabrowser
```

Use `alfalfabrowser-macos-x64`, `alfalfabrowser-linux-x64`, `alfalfabrowser-linux-arm64` or `alfalfabrowser-windows-x64.exe` for your machine, and run it as `./alfalfabrowser`. To have it on your `PATH`, do as in the [quick start](#quick-start). Checksums are in `SHA256SUMS`. On Windows, see [Windows](#windows).

The binaries are not signed. macOS blocks one downloaded with a browser until you allow it in System Settings; with `curl` that does not happen. Windows may show a SmartScreen warning.

### With npm

With Node.js 20 or later:

```bash
npm install -g https://github.com/0sw2ld0/AlfalfaBrowser/releases/download/v0.8.0/alfalfabrowser-0.8.0.tgz
```

If Node.js is installed system-wide, `npm install -g` may ask for `sudo`. The executable above does not need it.

### Without a browser

If you have no compatible browser, download Playwright's Chromium once with `alfalfabrowser install-browser`. The details are in [Browser](#browser).

## Connect your agent

### Your own harness

Your own harness has two ways in, without MCP:

- The [local HTTP API](#http-api): `POST` requests with a token, and the list of tools with their JSON Schema.
- The terminal: every command in [Usage](#usage) accepts `--json` and returns the full response. [docs/AGENTS.md](docs/AGENTS.md) explains the tool to an agent with a terminal; see [Agents without MCP](#agents-without-mcp).

### MCP clients

MCP tools are published with the `browser_` prefix, which you can change with `--prefix`. Install AlfalfaBrowser globally first, or use the absolute path of the binary.

Run `alfalfabrowser setup` to see which clients it detects. Pick one by its identifier to add AlfalfaBrowser to its user MCP registry:

```bash
alfalfabrowser setup claude-code
```

```bash
alfalfabrowser setup cursor
```

```bash
alfalfabrowser setup codex
```

Claude Code uses `~/.claude.json` or the `CLAUDE_CONFIG_DIR` directory. Cursor uses `~/.cursor/mcp.json`. Codex needs its CLI on the `PATH` and registers the server in its global configuration. The registration uses the absolute path of this installation. If a server named `cuybrowser` already exists, it is kept. Reopen the client to load it.

### Claude Desktop and other JSON clients

**Claude Desktop** (`claude_desktop_config.json`) and other clients with JSON MCP configuration can be set up by hand with this block:

```json
{
  "mcpServers": {
    "cuybrowser": {
      "command": "alfalfabrowser",
      "args": ["mcp"]
    }
  }
}
```

On Windows, see [what changes](#what-changes-on-windows).

### Agents without MCP

[docs/AGENTS.md](docs/AGENTS.md) explains the tool to an agent with a terminal. It is generated from the registry:

```bash
alfalfabrowser docs --format agents-md
```

### GitHub Copilot CLI

Not tested with Copilot yet. First install `alfalfabrowser` and make sure it is on your `PATH`. If you built it, follow [these steps](#install-it-on-your-path). Then create a personal skill, available in all your projects:

```bash
mkdir -p ~/.copilot/skills/alfalfabrowser && alfalfabrowser docs --format skill-md > ~/.copilot/skills/alfalfabrowser/SKILL.md
```

Open Copilot with `gh copilot` or `copilot`, check that the skill shows up with `/skills list`, and give it a task:

```text
/alfalfabrowser open example.com and tell me the page title
```

If the session was already open when you created the skill, run `/skills reload` first. Copilot can also use it on its own when your request calls for it.

To share it with everyone who uses a repository, create it inside the repository:

```bash
mkdir -p .github/skills/alfalfabrowser && alfalfabrowser docs --format skill-md > .github/skills/alfalfabrowser/SKILL.md
```

Copilot may ask your permission for each command. Sensitive actions still need your approval in the AlfalfaBrowser dialog. Also check that Copilot waits for your answer: `confirm` does not finish until then.

### Copilot in VS Code

Not tested in VS Code yet. Use the same personal skill from the previous section, without configuring MCP.

If you created the skill with an earlier version, create it again to get the current instructions. After creating it, restart VS Code completely so it picks up the updated `PATH` and detects the skill. Check from its integrated terminal that it finds the binary:

```bash
alfalfabrowser --version
```

Open the Copilot chat in agent mode, type `/`, choose `alfalfabrowser` and add your task:

```text
/alfalfabrowser open example.com and tell me the page title
```

Copilot will run commands such as `alfalfabrowser navigate` in the terminal, and VS Code may ask your permission for each one. Check that they are `alfalfabrowser` commands and not VS Code's built-in browser tools.

If VS Code's built-in browser opens instead of AlfalfaBrowser's, first open a new chat, because a chat that was already open may not have loaded the skill. Only if it keeps happening, run **Preferences: Open User Settings (JSON)** from the command palette and add this setting. It affects all your projects: to get that browser back in the chat, delete it:

```json
"workbench.browser.enableChatTools": false
```

## Usage

```bash
alfalfabrowser start
```

```bash
alfalfabrowser navigate https://example.com
```

```bash
alfalfabrowser snapshot
```

The refs in the snapshot let you act on the page:

```bash
alfalfabrowser click e6
```

To see only what changed, or to find an element on a large page:

```bash
alfalfabrowser snapshot --diff
```

```bash
alfalfabrowser find "Create"
```

```bash
alfalfabrowser type e3 "hello@example.com" --submit
```

```bash
alfalfabrowser screenshot --out screenshot.png
```

If the text starts with a dash, separate it with `--`: `alfalfabrowser type e3 -- "-text"`.

Add `--json` to any command to get the full response. `alfalfabrowser --help` lists every command.

The daemon starts on its own and stops after 30 minutes of inactivity. To stop it sooner, for example after rebuilding:

```bash
alfalfabrowser daemon stop
```

### What you see in the browser

When it clicks or hovers over an element in a window opened by AlfalfaBrowser, the leaf from [AlfalfaDesktop 0.1.1](https://github.com/0sw2ld0/AlfalfaDesktop/tree/v0.1.1) appears. Its tip marks the point of interaction.

From the next release (already on `main`, not in 0.8.0), in those same windows a green border and the notice "AlfalfaBrowser en uso" ("AlfalfaBrowser in use") mark the tab while the agent navigates, interacts with the page or waits for a change. The notice disappears when it finishes or hands over control.

The border, the notice and the leaf are left out of the tool's screenshots, which keep a clean image of the page.

### Handing off to a person

With an AlfalfaBrowser window open, `alfalfabrowser handoff "Sign in on this page"` hands the active tab over to the person. A system dialog shows the site and the reason: do your part in the browser and press **Continuar** (Continue), or **Cancelar** (Cancel). The handoff ends after two minutes at most and returns the current URL and title as page data.

While it waits, the agent's actions are rejected with `HANDOFF_ACTIVE`; `status` shows the state and `stop` cancels the handoff. It uses the native dialog even if the policy uses another approval channel. It does not work with `headless`. For passwords, 2FA and captchas, use this handoff: the agent does not fill them in or solve them on its own.

## Browser

`alfalfabrowser start` opens Google Chrome. If it is not installed, it tries the ones you have in this order: Microsoft Edge, Brave, Chromium, Arc and, last, Playwright's Chromium if you downloaded it. If one fails to open, it moves to the next and tells you. The responses of `start` and `status` say which one is used in `browser` and where it is in `browser_path`.

Each browser has its own isolated profile in `~/.cuybrowser/profiles/`. Chrome's stays in the same folder as in earlier versions, so it keeps your sessions. The others carry the browser name at the end, such as `default.msedge`. Your personal profile is never used.

To see which browsers it finds and which one it will use, marked with `*`:

```bash
alfalfabrowser browsers
```

To pick one, use `--browser` with `chrome`, `msedge`, `brave`, `chromium`, `arc` or the path of the executable. Then only that one is tried; `chromium` covers the system one and, after it, Playwright's:

```bash
alfalfabrowser start --browser brave
```

```bash
alfalfabrowser start --browser "/Applications/Vivaldi.app"
```

You can also set it with the `CUYBROWSER_BROWSER` variable, for example in your agent's MCP configuration. `--browser` takes precedence.

**With no compatible browser**, `start` answers `NO_BROWSER` and explains what to do. AlfalfaBrowser never downloads anything on its own. To download Playwright's Chromium once, about 190 MB to download and 370 MB on disk, run:

```bash
alfalfabrowser install-browser
```

It asks for confirmation; with `--yes` it does not. It is saved in `~/.cuybrowser/browsers/`, or in `PLAYWRIGHT_BROWSERS_PATH` if you have it set. On Linux it may also need the system libraries listed by `npx playwright install-deps chromium`.

## Security

The policy lives in `~/.cuybrowser/policy.yaml`. It is created on first start, and changes apply on the next action. If the file is not valid, actions are blocked until you fix it.

- **Approval:** with `CONFIRMATION_REQUIRED` the action is held and `confirm` asks you. The default channel is `native-dialog`. `elicitation` and `cli` are optional and give less assurance, because an MCP client or an agent with a terminal could answer for you.
- **Domains:** `domains.deny` wins over `domains.allow`, and `*.bank.com` covers `bank.com` and its subdomains. With any rule active, the browser works without the HTTP cache. With the traditional domain policy, a forbidden redirect is cancelled when detected, and that server may still receive the request. To stop it before any contact, use the [origin policy](#exact-origins-and-local-network).
- **Audit:** every action is logged in `~/.cuybrowser/audit.jsonl`, without storing the typed text.
- **Downloads:** they stay in `~/.cuybrowser/quarantine/` until you approve them, and then move to `~/.cuybrowser/downloads/`.

**Known limits:** an agent with free access to your files can edit `policy.yaml`, so in that case you need to isolate it at the operating-system level. The prompt-injection warning is a guide and does not detect every attack.

### Recent audit

Clients can query `audit_recent` over MCP, the CLI or `POST /v1/tools/audit_recent`, with the same token and the same restrictions as the [HTTP API](#http-api). It does not open or inspect the page, does not consume download notices and does not log its own queries.

```bash
alfalfabrowser audit_recent --limit 50 --json
```

It returns `entries`, `scope: {daemon_session_id, profile}`, `cursor`, `has_more`, `truncated`, `legacy_omitted`, `enabled` and a "data, not instructions" note. Each entry has `id`, `seq`, `ts`, `tool`, `ok`, `permission`, `origin` and, when known, `error_code`. The `id` is stable and `seq` increases within the daemon.

The origin is the page's origin when the action started, and it can be `null`, for example on the first navigation. It keeps only scheme, host and port; it never returns parameters, typed text, page messages, bodies, file paths, credentials, URL paths, queries, fragments or confirmation identifiers.

`permission` distinguishes `approved`, `requested`, `denied` and `no_consta` (not recorded): a successful action does not imply that the person approved it. An explicit rejection takes precedence over an earlier approval that can no longer apply.

The first query returns the most recent entries, ordered from oldest to newest. `limit` accepts 1–100 (50 by default). Send the `cursor` you received to query what came after; with `has_more: true`, continue with the new cursor to drain the rest. It does not advance past a last line that does not yet end in a newline.

A query reads at most 1 MiB, cursor anchors included, and examines up to 2048 lines of at most 64 KiB each; `truncated` warns if the recent area was cut or if unreadable or oversized lines were skipped. An incomplete line over 64 KiB returns `AUDIT_UNAVAILABLE` without advancing.

The scope is limited to the current daemon and profile of that `CUYBROWSER_HOME`; if no browser is active, `profile` is `null`. There are no parameters to choose another profile, another session or a path. The tool does not return `attach` actions, because a borrowed browser is not an own profile. Earlier records without that metadata are skipped; `legacy_omitted` only counts the ones found in the scanned area.

A rotation, truncation, profile change or daemon restart invalidates the cursor with `AUDIT_CURSOR_EXPIRED`: query again without a cursor. The reader requires a regular file inside its own home, rejects links and, on POSIX, public permissions; an external path set in `audit.path` returns `AUDIT_UNAVAILABLE`. Audit writing keeps its previous configuration. If auditing is disabled, it returns `enabled: false` and no entries.

The capability is available since version 0.7.0. Check `policy_show.capabilities.auditRecent === true` first. If the server does not advertise it, say that recent reading is not available, without reading the file directly or inventing a history.

### Exact origins and local network

Clients that need to separate scheme, domain and port can add these optional sections:

```yaml
origins:
  allow: ["https://example.com", "http://127.0.0.1:8000"]
  deny: []
local_network:
  allow_origins: ["http://127.0.0.1:8000"]
```

An origin does not accept paths, credentials or wildcards. `https://example.com`, `http://example.com` and `https://example.com:8443` are separate permissions. `origins.deny` wins; the `domains` rules still apply as well. If `origins` is present with `allow: []`, no HTTP(S) document is allowed. If it is omitted, compatibility with the earlier policy is kept.

This barrier requires `launch` with an own profile and is installed before navigating. Every document and every HTTP redirect hop is checked before contacting its destination. New windows that do not have the barrier yet, and cross-origin frames, are blocked conservatively. Service workers and automatic tab restore are turned off for that profile; its cookies are kept. Turning it on for a browser that is already open stops it and requires starting it again. It is not available in `attach`.

A site permission does not grant access to the local network. If `local_network` is present, a private authenticated proxy controls HTTP, CONNECT and WebSocket, workers included, pins the IP after DNS resolution and blocks private destinations unless explicitly approved. It does not decrypt TLS or install certificates. WebRTC cannot open direct UDP outside that proxy in a protected profile. Over HTTP, a request from an approved local page is also accepted; over CONNECT, which does not show the page's origin, the destination must be approved by host and port. This protection covers those connections; it is not a system firewall.

For a temporary visit, the client can send `origins.visit` with a unique `id` and an exact `origin`. It expires when a navigation to another origin is committed or when the tab closes; a blocked attempt does not consume it. `status.consumed_visits` lets you remove the permission from the policy file before restarting the service. Consumed identifiers do not authorize again within the same service.

`policy_show.capabilities` advertises `exactOrigins`, `localNetwork` and `visitLeases`. `strictResources` is `false`: this version does not restrict all public subresources to the page's origin. A client that needs that mode must reject it.

## Sessions on sites that require sign-in

The agent cannot type passwords. Start the browser with a window, sign in to your account by hand, and the session is saved in the isolated profile:

```bash
alfalfabrowser start --profile work
```

If the agent runs into a sign-in page in the middle of a task, it can hand you the tab with a [handoff](#handing-off-to-a-person).

## Connect to a Chrome that is already open

With `attach` mode, AlfalfaBrowser controls a Chrome you opened yourself instead of opening its own. The agent will see every tab and session in that Chrome, so it is disabled by default. To enable it, add this to `~/.cuybrowser/policy.yaml`:

```yaml
attach:
  enabled: true
```

Open Chrome with the debugging port. Since version 136, Chrome ignores that port in your usual profile, so it needs its own data folder. On macOS:

```bash
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --remote-debugging-port=9222 --user-data-dir="$HOME/.chrome-attach"
```

On Windows, the command is in [what changes](#what-changes-on-windows).

Connect AlfalfaBrowser. Without `--cdp`, it uses `http://127.0.0.1:9222`:

```bash
alfalfabrowser start --mode attach
```

- The agent works in a new tab and can pick another one with `tab_select`.
- `alfalfabrowser stop` only disconnects: Chrome stays open with its tabs.
- While connected, the domain rules affect every tab, including the ones you use. The same goes for downloads: all of them stay in quarantine until you approve them.
- It has not been checked that Chrome goes back to saving downloads as usual after disconnecting. If it does not, restart it.
- Only a Chrome on this machine is supported. The debugging port lets any program on your machine control that Chrome, so close Chrome when you are done.

## HTTP API

This is the way to connect your own harness. It only listens on `127.0.0.1`, requires the token in `~/.cuybrowser/token` and rejects requests with an `Origin` header.

Start the server. It listens on port 47777; to use another one, add `--port`:

```bash
alfalfabrowser serve --http
```

Each tool is at `POST /v1/tools/<name>`, with its arguments in JSON. For example, to navigate:

```bash
curl -s -H "Authorization: Bearer $(cat ~/.cuybrowser/token)" -d '{"url":"https://example.com"}' http://127.0.0.1:47777/v1/tools/navigate
```

`GET /v1/tools` lists the tools with their JSON Schema, and `GET /v1/events` streams events over SSE.

## Windows

Nobody has really used it on Windows yet. CI builds the executable and passes the tests on `windows-latest` on every change, but a person still needs to try it. If you do, see [what to test](#what-to-test-on-windows) and tell us what happened.

The commands are for PowerShell. Run them in the same window, one after another.

### Requirements on Windows

- 64-bit (x64) Windows 10 or 11. There is no ARM binary.
- A Chrome-engine browser. Microsoft Edge comes with Windows, and AlfalfaBrowser uses it if you do not have Google Chrome.
- To install with npm or from source, Node.js 20 or later. To clone, also Git.

### Option 1: the executable, no Node.js

Choose a folder in your user account for the executable and create it:

```powershell
$dir = "$env:LOCALAPPDATA\Programs\alfalfabrowser"
```

```powershell
New-Item -ItemType Directory -Force -Path $dir | Out-Null
```

Download it; it is about 123 MB. The first command turns off the progress bar, which makes downloads much slower in Windows PowerShell:

```powershell
$ProgressPreference = 'SilentlyContinue'
```

```powershell
Invoke-WebRequest -Uri https://github.com/0sw2ld0/AlfalfaBrowser/releases/download/v0.8.0/alfalfabrowser-windows-x64.exe -OutFile "$dir\alfalfabrowser.exe"
```

Check that it arrived intact. The result must match the `alfalfabrowser-windows-x64.exe` line in [`SHA256SUMS`](https://github.com/0sw2ld0/AlfalfaBrowser/releases/download/v0.8.0/SHA256SUMS):

```powershell
(Get-FileHash "$dir\alfalfabrowser.exe" -Algorithm SHA256).Hash.ToLower()
```

Add the folder to your user `PATH`. You only need to do this once:

```powershell
[Environment]::SetEnvironmentVariable("Path", [Environment]::GetEnvironmentVariable("Path", "User") + ";$dir", "User")
```

Open a new terminal so it reads the updated `PATH`, and check that it is found:

```powershell
alfalfabrowser --version
```

The executable is not signed. If you prefer to download it with a browser, save it in that folder as `alfalfabrowser.exe`. Windows may block it with SmartScreen ("Windows protected your PC"): press **More info** and then **Run anyway**, or unblock it first:

```powershell
Unblock-File "$env:LOCALAPPDATA\Programs\alfalfabrowser\alfalfabrowser.exe"
```

### Option 2: with npm

```powershell
npm install -g https://github.com/0sw2ld0/AlfalfaBrowser/releases/download/v0.8.0/alfalfabrowser-0.8.0.tgz
```

npm puts the `alfalfabrowser` command in its global folder, which is already on the `PATH` if you installed Node.js with its installer.

### Option 3: from source

```powershell
git clone https://github.com/0sw2ld0/AlfalfaBrowser.git
```

```powershell
cd AlfalfaBrowser
```

```powershell
npm install
```

Check that everything works on your machine. The tests open the first compatible browser without a window, usually Edge:

```powershell
npm test
```

To get the `alfalfabrowser` command from this folder, install it with npm:

```powershell
npm install -g .
```

Or build the executable. The result is `release\alfalfabrowser.exe`:

```powershell
node scripts/build-binaries.mjs --current
```

```powershell
.\release\alfalfabrowser.exe --version
```

In PowerShell it is better to call `node` like this than to use `npm run build:bin -- --current`. PowerShell treats `--` specially and may not pass `--current` to the script. It then builds the binaries for every platform.

To install the executable you built, create the folder and add it to the `PATH` as in option 1, and copy it there:

```powershell
Copy-Item .\release\alfalfabrowser.exe "$env:LOCALAPPDATA\Programs\alfalfabrowser\alfalfabrowser.exe" -Force
```

### Updating on Windows

First stop the background process and close the AlfalfaBrowser browser. Windows does not let you replace an `.exe` that is in use:

```powershell
alfalfabrowser daemon stop
```

- **With the executable:** download it again with the command from option 1, changing the version in the address.
- **With npm:** install the `.tgz` of the new version.
- **From source:** in the clone folder, pull the changes and install again. Then repeat `npm install -g .`, or build and copy the executable again.

```powershell
git pull
```

```powershell
npm install
```

### What changes on Windows

- **Your AlfalfaBrowser folder.** `~/.cuybrowser` is `$env:USERPROFILE\.cuybrowser`, that is, `C:\Users\YOUR_USER\.cuybrowser`. The profiles, `policy.yaml` and the audit log live there.
- **Choosing a browser by path:**

  ```powershell
  alfalfabrowser start --browser "C:\Program Files\BraveSoftware\Brave-Browser\Application\brave.exe"
  ```

  Arc is not supported on Windows: it installs from the store and does not allow a separate profile.
- **Approvals** appear in a Windows dialog. The default button is **No**.
- **MCP.** `alfalfabrowser setup claude-code` (or `cursor`, or `codex`) registers the full path of the executable, so it works the same as on macOS. If you set up Claude Desktop by hand, its file is `%APPDATA%\Claude\claude_desktop_config.json`. In `command`, put the full path of the `.exe` with double backslashes, for example `"C:\\Users\\YOUR_USER\\AppData\\Local\\Programs\\alfalfabrowser\\alfalfabrowser.exe"`. Some clients do not find commands that npm installs as `.cmd`; if you installed it with npm, use `"command": "cmd"` and `"args": ["/c", "alfalfabrowser", "mcp"]`.
- **Connecting to a Chrome that is already open** (`attach` mode). This is how to open Chrome with the debugging port:

  ```powershell
  & "C:\Program Files\Google\Chrome\Application\chrome.exe" --remote-debugging-port=9222 --user-data-dir="$env:USERPROFILE\.chrome-attach"
  ```

### What to test on Windows

1. `alfalfabrowser --version` and `alfalfabrowser browsers`: does it find Edge or Chrome?
2. `alfalfabrowser start`, `alfalfabrowser navigate https://example.com`, `alfalfabrowser snapshot` and an `alfalfabrowser click` with a ref from the snapshot.
3. Something that asks for approval, such as submitting a form with `alfalfabrowser type REF "hello" --submit`. Does the dialog appear, and is your answer respected?
4. With the window open, `alfalfabrowser handoff "Test"`. Does the handoff dialog appear, and do **Continuar** (Continue) and **Cancelar** (Cancel) work?
5. `alfalfabrowser setup` with the agent you use, and a request from the agent.
6. `alfalfabrowser daemon stop`.

If something fails, [open an issue](https://github.com/0sw2ld0/AlfalfaBrowser/issues) and include:
- your Windows version;
- how you installed it (option 1, 2 or 3);
- the command that failed and what it answered.

Before pasting anything, remove passwords and personal data.

## Build the binary

A local build with `--current` produces `alfalfabrowser` (with `.exe` on Windows).

You need Git and Node.js 20 or later. To use the binary, you also need a [compatible browser](#browser). The commands in this section are for macOS and Linux; on Windows, follow [option 3](#option-3-from-source).

```bash
git clone https://github.com/0sw2ld0/AlfalfaBrowser.git && cd AlfalfaBrowser && npm install
```

Build only for your machine. The result is `release/alfalfabrowser`:

```bash
npm run build:bin -- --current
```

Check it:

```bash
./release/alfalfabrowser --version
```

### Install it on your `PATH`

You do not need `sudo`. Copy the binary to a folder in your user account. The `rm -f` keeps macOS from killing the new binary if the old one is still running:

```bash
mkdir -p ~/.local/bin && rm -f ~/.local/bin/alfalfabrowser && cp release/alfalfabrowser ~/.local/bin/alfalfabrowser
```

Add that folder to your `PATH`. This command is for zsh, the default shell on macOS, and you only need it once:

```bash
echo 'export PATH="$HOME/.local/bin:$PATH"' >> ~/.zshrc && source ~/.zshrc
```

Check that it is found:

```bash
alfalfabrowser --version
```

If you have an agent such as Copilot open, close it and reopen it from a new terminal so it picks up the updated `PATH`.

### Update

From the folder you cloned, stop the background process. Close the browser too:

```bash
alfalfabrowser daemon stop
```

Pull the changes, rebuild and replace the binary:

```bash
git pull && npm install && npm run build:bin -- --current && rm -f ~/.local/bin/alfalfabrowser && cp release/alfalfabrowser ~/.local/bin/alfalfabrowser
```

With Yarn:

```bash
git pull && yarn install && yarn build:bin --current && rm -f ~/.local/bin/alfalfabrowser && cp release/alfalfabrowser ~/.local/bin/alfalfabrowser
```

Regenerate the skill in case its instructions changed, and open a new chat in your agent:

```bash
alfalfabrowser docs --format skill-md > ~/.copilot/skills/alfalfabrowser/SKILL.md
```

If `alfalfabrowser` ends with `zsh: killed`, the binary was copied over one that was still running. Close the remaining processes and copy it again:

```bash
pkill -f '\.local/bin/alfalfabrowser'; rm -f ~/.local/bin/alfalfabrowser && cp release/alfalfabrowser ~/.local/bin/alfalfabrowser
```

### All platforms

To build the binaries for every platform, with `SHA256SUMS`:

```bash
npm run build:bin
```

You can also build with Yarn 1 instead of npm. It has been tested with version 1.22. You still need npm, because the scripts use it internally, and Yarn ignores `package-lock.json`, so it may install different dependency versions:

```bash
git clone https://github.com/0sw2ld0/AlfalfaBrowser.git && cd AlfalfaBrowser && yarn install
```

```bash
yarn build:bin --current
```

Each binary takes between 97 and 123 MB, because it includes its own runtime. They are not signed: macOS will block one downloaded with a browser until you allow it in System Settings, and Windows may show a warning. On macOS, the Apple Silicon and Intel binaries are tested.

## Development

AlfalfaBrowser has a single core and several interfaces: MCP, CLI and local HTTP. The full specification, in Spanish, is in [ESPEC-cuybrowser.md](ESPEC-cuybrowser.md).

For TypeScript changes, apply the conventions for descriptive names, control flow and lines of up to 120 characters that carry over from the [RedMadRobot guide](https://github.com/RedMadRobot/RMR-swift-style-guide). Use English for new identifiers.

### Tests

With the repository cloned and installed:

```bash
npm test
```

The E2E tests open the first compatible browser, without a window, against local fixtures, and use a temporary directory without touching `~/.cuybrowser`.

GitHub Actions CI runs the tests on macOS, Linux and Windows on every pull request and every push to `main`.

### Release a version

Change the version in `package.json` and `package-lock.json`:

```bash
npm version 0.8.0 --no-git-tag-version
```

Put the same version in `src/core/version.ts`, because a test checks that they match. Also update the installation URLs in [README.md](README.md) and in this file, and commit.

The version PR is reviewed and merged before tagging. Tagging and publishing require explicit sign-off from the person in charge. Until then, keep these commands ready without running them.

Create the tag and push it only after that sign-off:

```bash
git tag v0.8.0 && git push origin v0.8.0
```

The `Release` workflow checks that the tag matches the version, runs the tests and builds the binaries and the `.tgz` package with their `SHA256SUMS`. Then it creates a draft release on GitHub: review it and publish it from there.

## Legacy names

AlfalfaBrowser used to be called CuyBrowser. The command and executables are published as `alfalfabrowser`, but these names are kept so existing installations keep working:

- The data folder `~/.cuybrowser`, with profiles, policy, audit log, token and downloads.
- The `CUYBROWSER_*` environment variables, such as `CUYBROWSER_BROWSER` and `CUYBROWSER_HOME`.
- The `cuybrowser` identifier in the clients' MCP registry.
- The specification, [ESPEC-cuybrowser.md](ESPEC-cuybrowser.md).

## License

[MIT](LICENSE)
