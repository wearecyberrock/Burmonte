# Burmonte design language

Burmonte is one brand in the **Agentsar ecosystem**. The products share a design system (tokens, components, motion,
voice) and each keeps its own colours. Agentsar's Spider-Verse style is the family resemblance; Burmonte's logo is
its own face. Tokens: `brand/tokens.css`. Logo: `brand/logo.png`.

## The logo, and what it means
A white **B** on a deep navy rounded square, with a cyan **signal**: a dot and an arc, like a broadcast or a
radar ping. Burmonte reads the market's signal and teaches people to read it too.
- **Keep:** the navy tile, the white B, the cyan dot and arc, clear space of a quarter of the tile around it.
- **Never:** recolour the B, stretch it, add gradients to the tile, or put it on a busy photo.
- **Favicon and app icon:** the full tile. **Small sizes (under 24 px):** the B only.

## Colour
| Token | Hex | Use |
|---|---|---|
| `--bm-navy` | #061824 | page background (dark), the brand's base |
| `--bm-cyan` | #7BD8FF | links, focus rings, key numbers, the "signal" |
| `--bm-white` | #FFFFFF | headings and text on navy |
| `--av-red`, `--av-yellow` | #FF2E63, #FFD23F | Agentsar accents only: one sticker, one offset shadow, never large areas |
| `--bm-risk` | #FFB020 | the risk warning bar (calm amber, readable, not alarming) |

## The Spider-Verse layer (Agentsar family)
- **Comic panels:** cards have a 2 px border and a hard offset shadow (`--bm-shadow`). Primary buttons get the red
  offset (`--bm-shadow-hot`).
- **Halftone:** a faint dot pattern on the background, at 4-6% opacity.
- **Signal glitch:** the hero heading may flicker once every few seconds, as a cyan and red frame slip. Never on
  body text or the risk warning, and never while `prefers-reduced-motion` is on.
- **The signal arc** is the motion motif: a slow pulse on the logo's dot, and arcs that draw in on scroll.
- **Restraint:** finance needs trust. One playful element per screen; the content stays calm, factual and readable.

## Type
Headings: Space Grotesk, bold (it echoes the B). Body: Plus Jakarta Sans. Labels, numbers and the headings of
legal notices: JetBrains Mono. Body text 16-18 px, line height 1.55.

## Voice
Calm, plain and honest, like a good teacher. Say "learn", "practise", "manage risk". Never "guaranteed",
"passive income", "get rich", "$X a day", "signals" or "VIP".

## Components (shared across the ecosystem)
- Risk bar (top of every page).
- Disclosure line (next to partner links).
- Comic card.
- Primary button (cyan fill, navy text, red offset).
- Secondary button (outline).
- WhatsApp button.
- Footer with the legal links.

Build them once, from the tokens, so a new Agentsar brand only swaps `tokens.css`.
