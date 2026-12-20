---
name: AlfalfaBrowser
description: A real browser for your own agent, presented as the command's own help, in the AlfalfaCode family's warm-charcoal world.
colors:
  carbon: "#1c1c1a"
  carbon-raised: "#232321"
  card: "#2d2d2a"
  window-bar: "#1f1f1d"
  hairline: "#353532"
  hairline-strong: "#45443f"
  ink: "#e8e6e1"
  ink-muted: "#b5b3ad"
  ink-faint: "#8e8c86"
  alfalfa: "#6fbf73"
  alfalfa-light: "#8fd08f"
  field-ink: "#12210f"
  amber: "#e5b23e"
  amber-wash: "rgb(229 178 62 / 0.09)"
  string-blue: "#7ba7f0"
typography:
  display:
    fontFamily: "Bricolage Grotesque, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(42px, 5.8vw, 80px)"
    fontWeight: 650
    lineHeight: 1.06
    letterSpacing: "-0.025em"
  headline-lg:
    fontFamily: "Bricolage Grotesque, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(36px, 4.6vw, 60px)"
    fontWeight: 650
    lineHeight: 1.06
    letterSpacing: "-0.025em"
  headline:
    fontFamily: "Bricolage Grotesque, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(30px, 3.2vw, 44px)"
    fontWeight: 650
    lineHeight: 1.06
    letterSpacing: "-0.025em"
  headline-sm:
    fontFamily: "Bricolage Grotesque, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(26px, 2.8vw, 36px)"
    fontWeight: 650
    lineHeight: 1.06
    letterSpacing: "-0.025em"
  wordmark:
    fontFamily: "Bricolage Grotesque, ui-sans-serif, system-ui, sans-serif"
    fontSize: "19px"
    fontWeight: 650
    lineHeight: 1
    letterSpacing: "-0.02em"
  body-sm:
    fontFamily: "-apple-system, BlinkMacSystemFont, Segoe UI, system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.6
  title:
    fontFamily: "Bricolage Grotesque, ui-sans-serif, system-ui, sans-serif"
    fontSize: "21px"
    fontWeight: 650
    lineHeight: 1.06
    letterSpacing: "-0.015em"
  lead:
    fontFamily: "-apple-system, BlinkMacSystemFont, Segoe UI, system-ui, sans-serif"
    fontSize: "clamp(18px, 1.6vw, 21px)"
    fontWeight: 400
    lineHeight: 1.55
  body:
    fontFamily: "-apple-system, BlinkMacSystemFont, Segoe UI, system-ui, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "-apple-system, BlinkMacSystemFont, Segoe UI, system-ui, sans-serif"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: 1.6
  mono-command:
    fontFamily: "JetBrains Mono, ui-monospace, SF Mono, Menlo, monospace"
    fontSize: "14.5px"
    fontWeight: 400
    lineHeight: 1.6
  mono-output:
    fontFamily: "JetBrains Mono, ui-monospace, SF Mono, Menlo, monospace"
    fontSize: "13.5px"
    fontWeight: 400
    lineHeight: 1.7
  mono-caption:
    fontFamily: "JetBrains Mono, ui-monospace, SF Mono, Menlo, monospace"
    fontSize: "12.5px"
    fontWeight: 400
    lineHeight: 1.3
rounded:
  xs: "6px"
  sm: "8px"
  row: "9px"
  md: "10px"
  lg: "12px"
  xl: "14px"
  window: "16px"
spacing:
  gutter: "clamp(20px, 5vw, 64px)"
  container: "1200px"
  gap-sm: "12px"
  gap-md: "18px"
  gap-lg: "22px"
  section: "clamp(64px, 8vw, 112px)"
components:
  button-primary:
    backgroundColor: "{colors.alfalfa}"
    textColor: "{colors.field-ink}"
    typography: "{typography.label}"
    rounded: "{rounded.md}"
    padding: "14px 20px"
  button-primary-hover:
    backgroundColor: "{colors.alfalfa-light}"
    textColor: "{colors.field-ink}"
  button-secondary:
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: "14px 20px"
  button-secondary-hover:
    backgroundColor: "{colors.card}"
    textColor: "{colors.ink}"
  nav-link:
    textColor: "{colors.ink-muted}"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
    padding: "7px 11px"
  nav-link-hover:
    backgroundColor: "{colors.card}"
    textColor: "{colors.ink}"
  copy-command:
    backgroundColor: "{colors.carbon-raised}"
    textColor: "{colors.ink}"
    typography: "{typography.mono-command}"
    rounded: "{rounded.lg}"
    padding: "6px 6px 6px 18px"
  copy-button:
    backgroundColor: "{colors.card}"
    textColor: "{colors.ink-muted}"
    rounded: "{rounded.sm}"
    size: "38px"
  help-window:
    backgroundColor: "{colors.carbon-raised}"
    typography: "{typography.mono-command}"
    rounded: "{rounded.window}"
  help-row:
    textColor: "{colors.ink-muted}"
    rounded: "{rounded.row}"
    padding: "9px 12px"
  help-row-active:
    backgroundColor: "{colors.card}"
    textColor: "{colors.ink}"
  output-block:
    backgroundColor: "{colors.carbon-raised}"
    textColor: "{colors.ink-muted}"
    typography: "{typography.mono-output}"
    rounded: "{rounded.xl}"
    padding: "16px 18px 18px"
  output-block-waiting:
    backgroundColor: "{colors.amber-wash}"
    textColor: "{colors.amber}"
  ref-chip:
    textColor: "{colors.alfalfa-light}"
    rounded: "{rounded.xs}"
  install-tab:
    textColor: "{colors.ink-faint}"
    padding: "14px 18px"
  install-tab-selected:
    textColor: "{colors.ink}"
---

# Design System: AlfalfaBrowser

## Overview

**Creative North Star: "The Command's Own Help"**

The site reads like `alfalfabrowser --help` printed on the AlfalfaCode family's warm charcoal. The list of commands is the index; every section opens with its command in a mono column and proves itself with real, captioned CLI output. Display type is a confident grotesque; everything a terminal would print is set in mono, and nothing else is.

The world is inherited from AlfalfaCode (alfalfacode.cuycoders.dev and the palette of its Mac app): dark only, warm neutrals rather than blue-black, one green as active ink, and amber reserved for the moment a person has to say yes. Depth comes from hairline borders and two near-black surface steps; only the help window lifts off the page.

Density is calm and editorial in the prose columns, tight and literal inside the terminal blocks. Motion is single-use: an output writes itself once when its section arrives, and the help row of the section being read stays highlighted.

**Key Characteristics:**
- Dark-only warm charcoal (`color-scheme: dark`), no light theme.
- Alfalfa green is the one active ink; amber only marks what waits for approval.
- Bricolage Grotesque for headings, JetBrains Mono only for commands and real output, the system sans for reading.
- Flat surfaces separated by 1px hairlines; one lifted window.
- Real output blocks, each captioned with its provenance.

## Colors

Warm, low-chroma charcoals carry everything; two signal hues (green and amber) do all the talking.

### Primary
- **Alfalfa Green** (`alfalfa`): the active ink. Primary button fill, the emphasized half of the hero headline, check marks in feature lists, the selected install tab underline, focus outlines, the copied-state tick, the run sweep under an output caption.
- **Alfalfa Light** (`alfalfa-light`): green as text. Links, command names in the help index and the command column, refs inside outputs (`[e14]`), the ref chip, primary button hover.
- **Field Ink** (`field-ink`): the dark green-black text set on a green fill (primary button, skip link).

### Secondary
- **Approval Amber** (`amber`, with `amber-wash` as its 9% tint): only for what waits on a person. The waiting output block's border, tint, caption and link, and the `CONFIRMATION_REQUIRED` line inside it.

### Tertiary
- **String Blue** (`string-blue`): syntax colour for quoted strings inside real outputs. Never a link or UI colour.

### Neutral
- **Carbon** (`carbon`): page background, sticky header at 88% with blur.
- **Carbon Raised** (`carbon-raised`): every terminal-like surface: help window, output blocks, copy command, install table.
- **Card** (`card`): hover and active fills (nav links, help rows, secondary button), inline code background, copy button.
- **Window Bar** (`window-bar`): the title bar of the help window only.
- **Hairline** (`hairline`): section dividers, block borders, caption rules.
- **Hairline Strong** (`hairline-strong`): secondary button and GitHub nav outline, copy button border, dashed rules in the install-path list, scrollbar thumb.
- **Ink** (`ink`): headings and primary text, typed commands inside outputs.
- **Ink Muted** (`ink-muted`): body paragraphs, help descriptions, output text, nav links.
- **Ink Faint** (`ink-faint`): prompts (`$`), keys in outputs, captions, notes and the release-status line.

### Named Rules
**The Amber Waits Rule.** Amber appears only where an action is held for a person's approval. It is never emphasis, decoration or a warning colour for anything else.

**The One Green Rule.** Green is the only accent that means "active": commands, refs, focus, selection, the primary action. Do not introduce a second accent hue for UI.

## Typography

**Display Font:** Bricolage Grotesque (variable 200 to 800, self-hosted woff2), with ui-sans-serif, system-ui fallback
**Body Font:** the system sans (-apple-system, BlinkMacSystemFont, Segoe UI, system-ui)
**Label/Mono Font:** JetBrains Mono (variable 100 to 800, self-hosted woff2), with ui-monospace, SF Mono, Menlo fallback

**Character:** A slightly quirky, tightly tracked grotesque for headings against a neutral native reading face; mono is the voice of the tool itself.

### Hierarchy
- **Display** (650, clamp 42 to 80px, 1.06, -0.025em, `text-wrap: balance`): the hero headline only; its second line is set in Alfalfa Green with no italic.
- **Headline Large** (650, clamp 36 to 60px): the install section heading, capped at 16ch.
- **Headline** (650, clamp 30 to 44px): each command section's heading.
- **Title** (650, 21px, -0.015em): family links in the footer band; the "same family" heading runs at clamp 26 to 36px.
- **Lead** (400, clamp 18 to 21px, 1.55, Ink Muted): the hero sentence, max 46ch; the install intro is 18px at 60ch.
- **Body** (400, 17px, 1.6; 16px under 560px): section prose at 46 to 48ch, feature lists at 16px.
- **Label** (400 for nav at 15px; 600 at 16px for buttons; 500 at 14px for install tabs): interface text.
- **Mono command** (14.5px in the help window, 16px in the command column, 14px in the copy command): command names and prompts.
- **Mono output** (13.5px, 1.7 in outputs; 1.8 in install panels): real CLI output.
- **Mono caption** (12.5px, 1.3, Ink Faint): output captions, with the command link at 13.5px.

### Named Rules
**The Mono Is Evidence Rule.** JetBrains Mono is set only on things a terminal would print or accept: commands, prompts, refs, paths and real output. Prose, buttons and headings never use it.

## Layout

A centred container of `min(100% - 2 × gutter, 1200px)` with a fluid gutter. The hero is a two-column grid (1.08fr text, 0.92fr help window) that stacks below 960px. Each command section is a three-column grid: a 170px mono command column, a 0.85fr prose column and a 1.15fr output column; the command and prose columns are sticky at 104px while outputs scroll past. Below 1120px the command column disappears; below 960px everything stacks and stickiness ends. The family band is three equal columns divided by vertical hairlines, stacking to rows below 960px.

Sections breathe on fluid vertical padding (section token; the install section uses clamp 72 to 120px, the hero clamp 48 to 92px over 56 to 104px) and are separated by a 1px top hairline, never by background bands. Internal rhythm sits on 12, 18 and 22px gaps. The sticky header is 64px tall; anchor jumps use an 84px scroll padding. Breakpoints: 1120px, 960px, 560px (buttons go full width, help rows stack their description under the command, and the help title drops its "· resumen" suffix).

### Named Rules
**The Help Is the Index Rule.** Every content section is an entry of the help: it is reachable from a help row, and it leads with its command in the mono column. A new section without a command does not belong in the command grid.

## Elevation & Depth

Flat by default. Depth is tonal (Carbon to Carbon Raised to Card) and drawn with 1px hairlines. The single lifted object is the help window in the hero, which carries a long, soft drop shadow so it reads as a terminal sitting on the page. The sticky header uses translucency and blur, and gains its bottom hairline only after 8px of scroll.

### Shadow Vocabulary
- **Window lift** (`box-shadow: 0 30px 70px -28px rgb(0 0 0 / 0.75), 0 2px 8px rgb(0 0 0 / 0.25)`): the help window only.

### Named Rules
**The One Window Rule.** Only the help terminal floats. Output blocks, the install table and every other container stay flat with a hairline border.

## Shapes

Gently rounded, terminal-window corners that grow with the container: 6px on inline code and the focus ring, 8px on nav links and the copy button, 9px on help rows, 10px on buttons, 12px on the copy command, 14px on output blocks and the install table, 16px on the help window. Borders are 1px solid hairlines; the one dashed rule lists install paths. The help window carries three 11px round, monochrome title-bar dots. Icons are 1.8 to 2px stroked line icons (16 to 18px), drawn inline.

## Components

### Buttons
- **Shape:** gently rounded (10px), 14px by 20px padding, 600 16px system sans, optional 18px leading icon.
- **Primary:** Alfalfa Green fill with Field Ink text; hover lightens to Alfalfa Light, press nudges down 1px.
- **Secondary:** transparent with a Hairline Strong outline and Ink text; hover fills with Card.
- **Hover / Focus:** 0.2s colour transitions, transform on the house curve; focus is a 2px Alfalfa Green outline at 3px offset.

### Copy command
The one-line install command in a Carbon Raised pill (12px corners, hairline border) with a faint `$ ` prompt that is not selectable, and a 38px square copy button (Card fill, Hairline Strong border) that swaps its icon for a green tick for 1.6s after copying. The same copy button sits top-right inside install panels.

### Help window (signature)
A terminal window: Window Bar title strip (42px) with three dots and `$ alfalfabrowser --help`, then usage lines and an ordered list of commands. Each row is a grid of a 19ch command in Alfalfa Light, its description in Ink Muted and a hidden arrow. Hover, focus and the row of the section currently being read fill with Card, brighten to Ink and slide the arrow in.

### Output block (signature)
A flat Carbon Raised figure (14px corners) whose caption bar, in mono caption type, names the command as a link and states its provenance ("salida real · 0.8.0"). Inside, prompts are Ink Faint, typed commands Ink, keys Ink Faint, refs Alfalfa Light, strings String Blue. When it enters view it writes itself once, line by line, and a green rule sweeps under the caption.
- **Waiting variant:** amber border at 45%, an Amber Wash tint, amber caption and amber error line, for actions held for approval.

### Ref chip
Inline code showing a snapshot ref (`[e14]`): Alfalfa Light text on a 9% green tint with a 28% green border, 6px corners.

### Navigation
A 64px sticky header with the leaf mark and the wordmark in display type, then plain text links (15px, Ink Muted, 8px rounded hover fill of Card) and a GitHub link outlined in Hairline Strong. Under 560px the text links hide, leaving the language switch and GitHub.

### Install tabs
A hairline-bordered Carbon Raised table with tabs (500 14px, Ink Faint) whose selected tab turns Ink with a 2px Alfalfa Green underline. Arrow keys, Home and End move between tabs; the visitor's OS tab opens first. Panels show the commands in mono with a copy button and a short Ink Faint note.

### Family band
Three columns of sibling products divided by vertical hairlines; each is a display-type link (21px, hover to Alfalfa Light) over one muted sentence.

## Do's and Don'ts

### Do:
- **Do** keep the page dark only, on Carbon with Carbon Raised for every terminal surface.
- **Do** caption every output block with its command and its provenance, and show only real CLI output inside it.
- **Do** reserve Amber for actions waiting on a person's approval (The Amber Waits Rule).
- **Do** use JetBrains Mono only for commands, prompts, refs, paths and output (The Mono Is Evidence Rule).
- **Do** separate sections with a 1px Hairline top border and fluid vertical padding.
- **Do** let outputs animate once and only under `prefers-reduced-motion: no-preference`; with reduced motion, no JS or `?quieto`, show them complete.

### Don't:
- **Don't** use Amber as emphasis, decoration or a generic warning.
- **Don't** add drop shadows to output blocks, cards or the install table; only the help window lifts (The One Window Rule).
- **Don't** introduce a second UI accent hue; String Blue lives only inside outputs.
- **Don't** set prose, buttons or headings in mono.
- **Don't** put a command section on the page without a matching row in the help index.
