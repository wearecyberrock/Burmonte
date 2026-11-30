# Burmonte: plan

Burmonte is a client of Agentsar who earns a share from Deriv as an affiliate. His Google Ads were banned. The goal
is a website and an ad setup that follow Google's rules, so he can advertise again. Research:
`docs/google-ads-research.md`.

## 1. First: the ban (decides everything else)
- **Do not open new Google Ads accounts.** A new account after a suspension is "Circumventing Systems". Google links
  accounts by card, phone, device, business and domain, and bans the new account too, for good.
- **Appeal the original account,** after the new site is live, with:
  - proof of the business;
  - the fixed site;
  - a point-by-point list of what changed.
- **Expect a low success rate** (under 10% for Circumventing Systems and Misrepresentation suspensions). Get the
  exact suspension reason from the account first: the reason decides the appeal.

## 2. Deriv-specific rules
- **No binary or digital options anywhere.** Deriv's Options products (Rise/Fall, Digits, Touch and similar) are
  binary or digital options, which Google bans outright. Promote only:
  - CFDs and Multipliers on forex and commodities;
  - MT5;
  - education.
- **Financial Services verification.** Many countries (the UK, the EU, Australia and others) need it, and it needs
  a regulator licence. Run ads only in countries where Burmonte passes. Check each target country before launch.
- **Never** use "deriv" in the domain, or say "official", or show Deriv's logo as if Burmonte were Deriv.

## 3. The site (education first, comparison second)
- **Brand:** Burmonte Academy, an independent trading-education publisher.
- **Primary product:** a free starter course (risk management, price action, MT5 setup), so the page has real,
  original value.
- **Broker comparison:**
  - Deriv against two or three others, on regulation, minimum deposit, platforms, fees and markets;
  - an honest review with three pros and three cons;
  - real screenshots, and a link to Deriv's Trustpilot page.
- **Required on every page:**
  - a risk warning above the fold;
  - an affiliate disclosure near the top and next to the links;
  - a statement that Burmonte is not Deriv;
  - links to About, Contact, Privacy, Terms and Editorial Policy.
- **Links:**
  - affiliate links only inside lessons and comparison cards, marked `rel="sponsored nofollow"`, and labelled
    "partner link";
  - WhatsApp only as "questions about the course", never for signals or VIP groups.
- **Banned on the site:** "guaranteed profit", "passive income" and "$X a day"; fake testimonials; countdown
  timers; pop-ups; auto-redirects; cloaking.

## 4. Technical
- **Hosting:** Cloudflare (static, fast; Largest Contentful Paint under 2.5 s).
- **AdsBot:** Cloudflare must never challenge Google's ad crawler. Use a WAF skip rule for verified bots
  (`cf.client.bot`). Every visitor, the bot included, gets the same page.
- **Tracking:** the ad's final URL is a Burmonte page. No affiliate link in the final URL or tracking template, and
  no redirect chains.
- **Analytics:** Consent Mode v2 when ads run in the EEA or UK.

## 5. Build order
1. Site skeleton with the legal pages and the disclosures.
2. The course (3 modules), the comparison page, and the Deriv review.
3. A pre-launch checklist: crawl the site as AdsBot, then run the policy word scan.
4. The appeal letter, and the ad copy (compliant headlines and descriptions).
5. Launch in one approved country with a small budget; watch the policy status; then widen.

## Waiting on the client
- The exact suspension reason and the account ID.
- A business registration document.
- The target countries.
- Whether Burmonte holds any financial licence.
- His Deriv affiliate links and his brand assets.
