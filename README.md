# Burmonte

Burmonte is a React and Vite trading-education website built for Google Ads policy-compliant preparation. It uses a light educational theme (`brand/tokens.css`), authentic learner photography, structured Deriv platform modules (Deriv Trader, Deriv MT5, Deriv Go), a persistent 3D animated WhatsApp phone widget, and prominent risk and affiliate disclosures. Its interactive market-study chart is an illustrative learning visual, not live financial data or trade instructions. See `PLAN.md` for the launch plan and `HANDOFF-COPILOT.md` for the original build brief.

## Pages

- `/` - educational landing page, Deriv platform modules, curriculum overview, illustrative study chart, and dual conversion funnel
- `/start/` - practice-account and WhatsApp study-guidance journey
- `/about/` - independent educational identity and contact channels
- `/legal/` - risk disclosure, affiliate transparency, privacy policy, terms of service, and editorial policy

## Configuration (`src/site/config.ts`)

Update `BURMONTE_CONFIG` in `src/site/config.ts` before launch:

| Key | Where | Required value |
|---|---|---|
| `whatsappNumber` | `src/site/config.ts` | International WhatsApp number with country code, digits only (replaces `WHATSAPP_NUMBER`) |
| `contactEmail` | `src/site/config.ts` | A real monitored email address (replaces `hello@burmonte.com`) |
| `derivAffiliateUrl` | `src/site/config.ts` | Configured as `https://t.deriv.link?t=EUKAYZS4EX2A` |
| `[SUSPENSION REASON]` | `appeal/appeal-letter.md` | Exact reason shown in Google Ads |
| `[ACCOUNT ID]` | `appeal/appeal-letter.md` | Suspended account ID |

Keep external affiliate links marked `rel="nofollow sponsored noopener noreferrer"` and do not use the partner link as a Google Ads final URL or tracking template.

## Local development

Install dependencies and run the Vite development server from the repository root:

```powershell
npm install
npm run dev
```

Open the URL Vite prints (usually `http://localhost:5173/`). The production bundle is generated in `dist/`:

```powershell
npm run build
npm run preview
```

## Cloudflare deployment

1. Push this repository to GitHub.
2. In Cloudflare, open **Workers & Pages** and create an application.
3. Connect the GitHub repository and select the `main` branch.
4. Configure the Worker deploy command as `npx wrangler deploy`.
5. `wrangler.jsonc` runs `npm run build` before deployment and serves Vite's `dist/` output. Do not configure a separate static Pages output directory for this Worker.
6. Add the custom domain only after confirming all routes and HTTPS work.

### Bots and challenges

- Do not block AdsBot-Google or AdsBot-Google-Mobile.
- Do not add bot-specific redirects or content.
- In Cloudflare Security rules, skip managed challenges and Bot Fight challenge actions for verified Google Ads bots.
- `robots.txt` explicitly allows AdsBot-Google and AdsBot-Google-Mobile.
- Review the Cloudflare dashboard after deployment to verify AdsBot requests receive the normal HTTP 200 page.

## Compliance files

- `ads/keywords.md`
- `ads/ads.md`
- `ads/checklist.md`
- `appeal/appeal-letter.md`
- `whatsapp/scripts.md`

Do not open a replacement Google Ads account after suspension. Use the original account appeal process and obtain the exact suspension reason first.
