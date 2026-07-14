# Mũgambo — HCI Case Study Portfolio Website
## Project Context for Claude Code

This is a single-page portfolio website documenting our HCI semester
project at Strathmore University SCES, Group 5, supervised by
Ms. Jennifer Gachukia.

## The Project
A discreet GBV (Gender Based Violence) anonymous reporting system called
Mũgambo (formerly named SafeVoice during early drafts), designed for
Kibera and Kikuyu communities in Kenya. Primary users are GBV victims who
use shared feature phones with zero internet. Core intervention: a
disguised USSD code (*123#) that mimics a carrier menu, with a dummy SMS
confirmation to leave no trace on borrowed phones.

## Team
- 190004 · Chingwena Mukundi Witness
- 189588 · Mutungi Travis Njenga
- 183523 · Karanei Kimutai Michael
- 189984 · Muriuki Alvin Murithi
- 189595 · Natalie Chelagat

## File Structure
The site was split out of a single monolithic `index.html` into separate
concerns:

- `index.html` — markup only (708 lines)
- `css/style.css` — all styles, previously an inline `<style>` block
- `js/main.js` — tab switching, accordion, scroll-fade, active-nav-pill
  logic, previously an inline `<script>` block
- `assets/images/` — the four images actually referenced by the page
- `HCI GROUPWORK- Group 5.pdf` — original source document in the project
  root (not split into per-page assets beyond what's in `assets/images/`)

The raw `images/` folder (8 unprocessed phone/scanner photos, image1–8)
that used to hold source material for the four cropped assets below has
been deleted; the cropped versions in `assets/images/` are the only
copies that remain.

## Website Structure (index.html)
The site documents the full double-diamond design process:

01 EMPATHIZE: Wall of Voices (quotes from Grace, Patrick, Noline Sepetu)
              + Phase 2 storyboard image (in place)

02 DEFINE: Two HMW statements, tabbed Draft/Final concept note,
           three innovation layers (Disguised USSD, Proxy Reporting,
           Trusted Community Nodes)

03 IDEATE: Requirements audit, two design alternatives
           (A: USSD-first, B: Web-based) with sketch images, interaction
           type rationale

04 PROTOTYPE: Three tabs — Lo-Fi (USSD flow + sketch image),
              Mid-Fi (Figma embed, public link fixed),
              Hi-Fi (Figma embed, public)

05 TEST: Peer evaluation table, stress-test accordion Q&A,
         iteration note (added "0 to go back" / "00 instant exit")

RESEARCH: Social media & mental health survey (Activity 3),
          KoboToolbox link: https://ee.kobotoolbox.org/x/tfw3LuGd

PERSONA: Ethan Chengaways persona card + 5-stage journey map table
         + emotion curve SVG (Stage 4 = Crisis = design intervention point)
         Note: this thread covers a separate research topic (social media
         and student mental health), not the Mũgambo GBV system itself.

## Figma Links
- Mid-Fi: https://www.figma.com/design/DSvtf8AwQv5IcnY91XwHY2/GBV-USSD-Mid-Fidelity-Wireframes?m=auto&t=J1yDcJaTOYBqoH8W-1
- Hi-Fi: https://www.figma.com/design/aTeFa5OvzGShe7PQyO1GNQ/GBV-USSD-High-Fidelity-Wireframes?node-id=0-1&t=plVh38lbFD42j8ZV-1

## Design System
- Fonts: Cormorant Garamond (display/quotes) + Inter (body) via Google Fonts
- Colors: cream #F6F2EC, ink #1A1714, crimson #B92B2B, teal #1A6B9A,
          sage #3B7A52, amber #B8720E
- Sticky process nav, fade-in on scroll (IntersectionObserver),
  large watermark text behind each section
- Style rule: no em dashes anywhere in site copy — use commas, colons,
  semicolons, or the `·` middle dot (already the site's separator
  character) instead

## Images
Only four images exist now, all in `assets/images/`, all wired into
`index.html`:

- `assets/images/storyboard_phase2.jpg` (the stick-figure storyboard: "let
  me tell XYZ about it" → "He assaulted me" → "let me use *xyz# to report"
  → "Now I can report anonymously")
- `assets/images/lofi_sketch.png` (the clean annotated lo-fi USSD flow:
  dial → disguise → hidden menu → incident type → wiped confirmation,
  this is the exact source the ASCII USSD-screen recreation in the Lo-Fi
  tab was digitised from)
- `assets/images/sketch_a.jpg` (Alternative A: USSD steps)
- `assets/images/sketch_b.jpg` (Alternative B: web map steps)

The raw unprocessed source photos that these were cropped from
(`images/image1.jpg` … `image8.png`) have been deleted since the final
crops above are the only versions the site needs. If a second supporting
image is ever wanted (e.g. the "press A to call 911" branch, or the
"Quick Exit" web sketch), it will need to be re-extracted from
`HCI GROUPWORK- Group 5.pdf` in the project root.

## What Needs Fixing / Open Items
1. Persona section (Ethan Chengaways) has no transition sentence
   explaining it's a separate Activity 3/4 research thread, not part of
   the Mũgambo GBV flow — could confuse a reader skimming top to bottom.
2. Any additional pages (e.g. a separate activities breakdown) can be
   added if wanted.
