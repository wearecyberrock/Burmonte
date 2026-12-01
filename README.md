# Burmonte

Burmonte is a React and Vite trading-education website built for Google Ads policy-compliant preparation. Its interactive phone and market-study chart are illustrative learning visuals, not live financial data or trade instructions. See `PLAN.md` for the launch plan and `HANDOFF-COPILOT.md` for the original build brief.

## Pages

- `/` - independent education and starter course overview
- `/start/` - practice-account and course-enrolment journey
- `/about/` - agency identity and contact
- `/legal/` - privacy, terms, risk and disclosure notices

## Placeholders to replace

| Placeholder | Where | Required value |
|---|---|---|
| `WHATSAPP_NUMBER` | All pages | International WhatsApp number with country code, digits only |
| `hello@burmonte.com` | `about/index.html` | A real monitored email address |
| `[SUSPENSION REASON]` | `appeal/appeal-letter.md` | Exact reason shown in Google Ads |
| `[ACCOUNT ID]` | `appeal/appeal-letter.md` | Suspended account ID |

The supplied Deriv partner URL is already configured on `/start/`:

`https://t.deriv.link?t=EUKAYZS4EX2A`

Keep it marked `rel="sponsored nofollow"` and do not use it as a Google Ads final URL or tracking template.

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
