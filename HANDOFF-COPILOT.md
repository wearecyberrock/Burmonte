# Handoff for GitHub Copilot: build Burmonte

Read `PLAN.md` first (sections 1 to 6), `docs/google-ads-research.md` for the Google Ads rules, and **`DESIGN.md`**
for the look. Use `brand/tokens.css` for every colour, font and shadow, and `brand/logo.png` as the logo and favicon.
Do everything below. The owner is not technical: deliver finished work, not questions about web design.

## Build
1. **Website** (plain HTML and CSS; static; fast; works on phones). Create `index.html`, `start/index.html`,
   `about/index.html` and `legal/index.html`, as in PLAN.md section 6.
   - Write all the copy yourself: trading-education focus, calm and factual, no profit claims, no binary options.
   - On every page:
     - a risk warning near the top;
     - an affiliate disclosure covering the Deriv link AND the academy referral;
     - "Burmonte is independent and not Deriv";
     - footer links to About, Contact, Privacy, Terms and Risk.
   - Deriv partner link (placeholder `DERIV_PARTNER_LINK`) only on `/start`, with `rel="sponsored nofollow"`, and
     labelled "partner link".
   - WhatsApp button (placeholder `WHATSAPP_NUMBER`), labelled "Questions about learning to trade? Message us."
   - `robots.txt` that allows everything, including AdsBot-Google.
2. **Cloudflare:** add `wrangler.jsonc` (static assets, like `wearecyberrock/Caribbean-Education-Database`). Write
   in README how to connect the repo in Cloudflare and make sure bots are never challenged.
3. **`ads/` folder:**
   - `keywords.md`: educational keywords only, never brand names;
   - `ads.md`: 15 headlines and 4 descriptions, each within Google's length limits;
   - `checklist.md`: the pre-launch checks from PLAN.md.
4. **`appeal/appeal-letter.md`:** the account appeal, with a point-by-point list of what changed. Leave
   `[SUSPENSION REASON]` and `[ACCOUNT ID]` blanks for the client.
5. **`whatsapp/scripts.md`:** greeting, qualifying, Deriv sign-up step, academy referral step. Honest; no promised
   results; no signals.

## Waiting on the client
- Deriv partner link, WhatsApp number, the Google suspension email, a domain (or start on the free Cloudflare
  address).
- He submits the appeal and starts the ads himself, in his own Google account.
- Never open a new Google Ads account.

## Done when
- The site is live on Cloudflare and every page passes the checklist.
- The ads, appeal and WhatsApp files are written.
- Placeholders are listed in README for the client to fill in.
