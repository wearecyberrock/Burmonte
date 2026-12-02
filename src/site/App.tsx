import {
  useEffect,
  useRef,
  type CSSProperties,
  type ReactNode,
  type RefObject,
} from "react";
import logoUrl from "../../brand/logo.png";
import { BURMONTE_CONFIG, getWhatsAppUrl } from "./config";
import { WhatsAppWidget3D } from "./components/WhatsAppWidget3D";

function useScrollProgress<T extends HTMLElement>(ref: RefObject<T | null>) {
  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    const update = () => {
      frame = 0;
      const bounds = element.getBoundingClientRect();
      const progress = Math.min(
        1,
        Math.max(
          0,
          (window.innerHeight - bounds.top) /
            (window.innerHeight + bounds.height),
        ),
      );
      element.style.setProperty("--scroll-progress", progress.toFixed(3));
      element.dataset.scrollStep = String(Math.min(4, Math.floor(progress * 5)));
    };
    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    const disableMotion = (event: MediaQueryListEvent) => {
      if (event.matches) {
        element.style.setProperty("--scroll-progress", "1");
        element.dataset.scrollStep = "4";
      } else {
        schedule();
      }
    };

    if (reduceMotion.matches) {
      element.style.setProperty("--scroll-progress", "1");
      element.dataset.scrollStep = "4";
    } else {
      update();
      window.addEventListener("scroll", schedule, { passive: true });
      window.addEventListener("resize", schedule);
    }
    reduceMotion.addEventListener("change", disableMotion);

    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      reduceMotion.removeEventListener("change", disableMotion);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [ref]);
}

function RiskBar() {
  return (
    <div className="risk-bar" role="region" aria-label="Risk warning">
      <span className="risk-dot" aria-hidden="true" />
      <span>
        Trading derivatives and CFDs carries a high level of risk to your
        capital and may not be suitable for all investors.
      </span>
      <a href="/legal/#risk">Read Risk Disclosure</a>
    </div>
  );
}

function Navigation() {
  const menuRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  function closeMenu() {
    menuRef.current?.classList.remove("is-open");
    buttonRef.current?.setAttribute("aria-expanded", "false");
  }

  function toggleMenu() {
    const open = menuRef.current?.classList.toggle("is-open") ?? false;
    buttonRef.current?.setAttribute("aria-expanded", String(open));
  }

  return (
    <header className="site-header">
      <nav className="nav-shell" aria-label="Main navigation">
        <a className="brand" href="/" aria-label="Burmonte Academy home">
          <img src={logoUrl} alt="Burmonte Academy logo" />
          <span>
            burmonte<span className="brand-period">.</span>
          </span>
        </a>
        <button
          ref={buttonRef}
          className="menu-button"
          type="button"
          aria-expanded="false"
          onClick={toggleMenu}
        >
          <span />
          <span />
          <span className="visually-hidden">Toggle navigation</span>
        </button>
        <div ref={menuRef} className="nav-links">
          <a href="/#platforms" onClick={closeMenu}>
            Deriv Platforms
          </a>
          <a href="/#curriculum" onClick={closeMenu}>
            Curriculum
          </a>
          <a href="/about/" onClick={closeMenu}>
            About
          </a>
          <a href="/legal/" onClick={closeMenu}>
            Disclosures
          </a>
          <a className="nav-cta" href="/start/" onClick={closeMenu}>
            Start Learning <span aria-hidden="true">↗</span>
          </a>
        </div>
      </nav>
    </header>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-risk-box">
        <p>
          <strong>Risk Disclaimer:</strong> Trading derivatives and CFDs carries
          a high level of risk to your capital and may not be suitable for all
          investors. Losses can occur rapidly on leveraged products. Burmonte
          provides educational resources only and does not offer personalized
          financial or investment advice. Demo account practice results do not
          guarantee or predict live trading outcomes.
        </p>
        <p className="footer-affiliate-note">
          <strong>Affiliate &amp; Partnership Disclosure:</strong>{" "}
          {BURMONTE_CONFIG.brandName} is an independent educational platform and
          an official Deriv affiliate partner. We may receive a commission when
          eligible learners sign up via our partner links or enrol in a
          third-party academy, at no extra cost to you.
        </p>
      </div>

      <div className="footer-main">
        <div>
          <a className="brand footer-brand" href="/">
            <img src={logoUrl} alt="Burmonte Academy logo" />
            <span>
              burmonte<span className="brand-period">.</span>
            </span>
          </a>
          <p className="footer-tagline">
            Independent Deriv trading education, market literacy, and
            risk-first study guidance.
          </p>
        </div>
        <div className="footer-contact-mini">
          <span className="footer-col-label">CONTACT &amp; IDENTITY</span>
          <a href={`mailto:${BURMONTE_CONFIG.contactEmail}`}>
            {BURMONTE_CONFIG.contactEmail}
          </a>
          <span>{BURMONTE_CONFIG.companyLocation}</span>
        </div>
        <nav className="footer-links" aria-label="Legal navigation">
          <a href="/about/">About Us</a>
          <a href="/about/#contact">Contact</a>
          <a href="/legal/#privacy">Privacy Policy</a>
          <a href="/legal/#terms">Terms of Service</a>
          <a href="/legal/#risk">Risk Disclosure</a>
          <a href="/legal/#affiliate">Affiliate Disclosure</a>
        </nav>
      </div>

      <div className="footer-bottom">
        <span>
          © {new Date().getFullYear()} {BURMONTE_CONFIG.brandName}
        </span>
        <span>
          Independent educational platform — not owned by or an official desk of
          Deriv.
        </span>
      </div>
    </footer>
  );
}

function PageFrame({ children }: { children: ReactNode }) {
  return (
    <>
      <RiskBar />
      <Navigation />
      <main>{children}</main>
      <Footer />
      <WhatsAppWidget3D />
    </>
  );
}

function Hero() {
  return (
    <section className="hero-section">
      <div className="hero-backdrop" aria-hidden="true" />
      <div className="hero-content">
        <div className="hero-copy">
          <div className="eyebrow">
            <span className="eyebrow-pulse" />
            INDEPENDENT DERIV TRADING EDUCATION
          </div>
          <h1>
            Master Deriv Trading{" "}
            <span className="headline-accent">Step by Step.</span>
          </h1>
          <p className="hero-lede">
            Learn how to navigate Deriv markets with confidence. Build a calm,
            structured foundation in chart literacy, risk management, and demo
            account practice before risking real capital.
          </p>
          <div className="hero-actions">
            <a
              className="button button-primary"
              href={BURMONTE_CONFIG.derivAffiliateUrl}
              rel="nofollow sponsored noopener noreferrer"
              target="_blank"
            >
              Sign Up to Learn More <span aria-hidden="true">↗</span>
            </a>
            <a className="button button-secondary" href="#curriculum">
              Explore Curriculum <span aria-hidden="true">↓</span>
            </a>
          </div>
          <p className="hero-disclosure">
            <strong>Partner Disclosure:</strong> Official Deriv affiliate link
            — Burmonte may earn a commission at no extra cost to you.{" "}
            <a href="/legal/#affiliate">Learn how referrals work</a>.
          </p>
          <div className="hero-highlights">
            <span>
              <b>01</b> Free Demo Practice First
            </span>
            <span>
              <b>02</b> Risk-Before-Entry Method
            </span>
            <span>
              <b>03</b> 1-on-1 WhatsApp Study Support
            </span>
          </div>
        </div>

        <div className="hero-visual">
          <figure className="hero-photo-card">
            <img
              src="/images/hero-learner.jpg"
              alt="Smiling Caribbean learner studying financial market charts and educational notes on a laptop in a sunlit workspace"
              loading="eager"
            />
            <figcaption className="hero-photo-caption">
              <span className="caption-badge">STRUCTURED LEARNING</span>
              <span>
                Real skill-building on Deriv platforms—starting safely in a
                virtual demo environment.
              </span>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}

function DerivPlatformsSection() {
  const platforms = [
    {
      code: "PLATFORM 01",
      name: "Deriv Trader",
      summary:
        "A clean web trading workspace designed for learning how markets move, tracking price action, and practising Multipliers and CFDs with clear risk boundaries.",
      focus: "Best for beginners learning core chart structure",
    },
    {
      code: "PLATFORM 02",
      name: "Deriv MT5 (MetaTrader 5)",
      summary:
        "Industry-standard multi-asset CFD platform where students practise technical analysis, stop-loss placement, position sizing, and structured order execution.",
      focus: "Best for technical analysis & disciplined trade journaling",
    },
    {
      code: "PLATFORM 03",
      name: "Deriv Go",
      summary:
        "Lightweight mobile interface tailored for reviewing market conditions and managing demo practice setups cleanly when away from your desk.",
      focus: "Best for mobile chart review and structured practice",
    },
  ];

  return (
    <section className="platforms-section" id="platforms">
      <div className="section-shell">
        <div className="section-heading-row">
          <div>
            <div className="eyebrow">TOOLS WE TEACH</div>
            <h2>
              Understand the Deriv{" "}
              <span className="headline-accent">platforms first.</span>
            </h2>
          </div>
          <p className="section-subcopy">
            Before placing a single live trade, every learner should understand
            how each Deriv interface handles orders, leverage, and risk limits.
          </p>
        </div>

        <div className="platforms-grid">
          {platforms.map((platform) => (
            <article className="edu-card" key={platform.code}>
              <div className="edu-card-top">
                <span className="mono-tag">{platform.code}</span>
                <span className="platform-pill">Demo Supported</span>
              </div>
              <h3>{platform.name}</h3>
              <p>{platform.summary}</p>
              <div className="edu-card-foot">{platform.focus}</div>
            </article>
          ))}
        </div>

        <div className="demo-callout">
          <div>
            <span className="mono-tag">RECOMMENDED FIRST STEP</span>
            <h3>Practice on a Free Deriv Demo Account</h3>
            <p>
              Test Deriv Trader, Deriv MT5, and Deriv Go using virtual practice
              funds so you can build platform familiarity without financial
              exposure.
            </p>
          </div>
          <div className="demo-callout-actions">
            <a
              className="button button-primary"
              href={BURMONTE_CONFIG.derivAffiliateUrl}
              rel="nofollow sponsored noopener noreferrer"
              target="_blank"
            >
              Start with a Free Deriv Demo Account{" "}
              <span aria-hidden="true">↗</span>
            </a>
            <small>
              Partner link · Trading CFDs involves risk when switching to live
              funds.
            </small>
          </div>
        </div>
      </div>
    </section>
  );
}

const candles = [
  { x: 54, y: 189, h: 31, up: true },
  { x: 93, y: 171, h: 46, up: false },
  { x: 132, y: 179, h: 34, up: true },
  { x: 171, y: 145, h: 49, up: true },
  { x: 210, y: 153, h: 39, up: false },
  { x: 249, y: 121, h: 53, up: true },
  { x: 288, y: 128, h: 36, up: false },
  { x: 327, y: 97, h: 51, up: true },
  { x: 366, y: 106, h: 37, up: false },
  { x: 405, y: 83, h: 50, up: true },
  { x: 444, y: 92, h: 35, up: false },
  { x: 483, y: 59, h: 51, up: true },
  { x: 522, y: 69, h: 34, up: false },
  { x: 561, y: 43, h: 47, up: true },
];

function CurriculumAndChartSection() {
  const chartRef = useRef<HTMLDivElement>(null);
  useScrollProgress(chartRef);

  const modules = [
    {
      number: "01",
      label: "FUNDAMENTALS",
      title: "Market structure & price action",
      text: "Learn how to identify trend direction, support and resistance zones, and market sessions before analysing individual candles.",
    },
    {
      number: "02",
      label: "PLATFORMS",
      title: "Deriv demo & MT5 workspace",
      text: "Set up a free Deriv demo account, connect Deriv MT5, configure clean charts, and verify contract specifications.",
    },
    {
      number: "03",
      label: "RISK CONTROL",
      title: "Position sizing & invalidation",
      text: "Calculate lot size from a predefined risk percentage, set clear stop-loss levels, and understand margin and leverage.",
    },
    {
      number: "04",
      label: "JOURNALING",
      title: "Review process over outcomes",
      text: "Record every demo setup in a structured study log so you improve decision quality without chasing short-term outcomes.",
    },
  ];

  return (
    <section className="curriculum-section" id="curriculum">
      <div className="section-shell">
        <div className="section-heading-row">
          <div>
            <div className="eyebrow">STRUCTURED LEARNING MODULES</div>
            <h2>
              Four core pillars of{" "}
              <span className="headline-accent">market literacy.</span>
            </h2>
          </div>
          <p className="section-subcopy">
            No hype, no shortcuts, and no trade alerts—just a clear educational
            framework you can study at your own pace.
          </p>
        </div>

        <div className="modules-grid">
          {modules.map((mod) => (
            <article className="module-card" key={mod.number}>
              <span className="mono-tag">
                {mod.number} / {mod.label}
              </span>
              <h3>{mod.title}</h3>
              <p>{mod.text}</p>
            </article>
          ))}
        </div>

        <div className="chart-story-grid">
          <div className="chart-heading">
            <div className="eyebrow">THE PROCESS, NOT A PROMISE</div>
            <h3>
              Every setup starts with{" "}
              <span className="headline-accent">written risk rules.</span>
            </h3>
            <p>
              This illustrative chart study demonstrates how learners break down
              a scenario into context, risk invalidation, and post-session
              review. It is an educational visual—not live market data or a
              trade recommendation.
            </p>
            <a className="text-link" href="/start/">
              View the step-by-step onboarding guide{" "}
              <span aria-hidden="true">↗</span>
            </a>
          </div>

          <div className="chart-stage" ref={chartRef} data-scroll-step="0">
            <div className="chart-topbar">
              <div>
                <span className="chart-avatar">B</span>
                <span>
                  <b>EDUCATIONAL MARKET STUDY</b>
                  <small>Illustrative price action · not live data</small>
                </span>
              </div>
              <span className="chart-period">1H STUDY</span>
            </div>

            <div className="chart-window">
              <div className="chart-y-labels">
                <span>1.0840</span>
                <span>1.0820</span>
                <span>1.0800</span>
                <span>1.0780</span>
                <span>1.0760</span>
              </div>
              <svg
                className="candlestick-chart"
                viewBox="0 0 620 250"
                role="img"
                aria-label="Illustrative educational candlestick chart showing context, risk boundary, and review stages"
              >
                <defs>
                  <linearGradient id="chartFill" x1="0" x2="0" y1="0" y2="1">
                    <stop offset="0" stopColor="#0b7ea8" stopOpacity=".18" />
                    <stop offset="1" stopColor="#0b7ea8" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <path
                  className="chart-grid-lines"
                  d="M0 38H620M0 88H620M0 138H620M0 188H620M0 238H620"
                />
                <path
                  className="chart-area"
                  d="M18 194 L54 185 L93 194 L132 173 L171 177 L210 153 L249 166 L288 133 L327 139 L366 112 L405 121 L444 94 L483 102 L522 72 L561 79 L602 48 L602 238 L18 238Z"
                />
                {candles.map((candle, index) => (
                  <g
                    className={`candle ${candle.up ? "candle-up" : "candle-down"}`}
                    style={{ "--candle-index": index } as CSSProperties}
                    key={candle.x}
                  >
                    <line
                      x1={candle.x + 7}
                      x2={candle.x + 7}
                      y1={candle.y - 12}
                      y2={candle.y + candle.h + 12}
                    />
                    <rect
                      x={candle.x}
                      y={candle.y}
                      width="14"
                      height={candle.h}
                      rx="2"
                    />
                  </g>
                ))}
                <path
                  className="chart-trace"
                  pathLength="1"
                  d="M18 194 L54 185 L93 194 L132 173 L171 177 L210 153 L249 166 L288 133 L327 139 L366 112 L405 121 L444 94 L483 102 L522 72 L561 79 L602 48"
                />
                <g className="chart-marker buy-marker" transform="translate(278 117)">
                  <line x1="28" y1="28" x2="28" y2="51" />
                  <rect x="0" y="0" width="78" height="26" rx="6" />
                  <text x="39" y="16.5" textAnchor="middle">
                    PLAN ENTRY
                  </text>
                </g>
                <g className="chart-marker sell-marker" transform="translate(505 24)">
                  <line x1="28" y1="26" x2="28" y2="48" />
                  <rect x="0" y="0" width="76" height="26" rx="6" />
                  <text x="38" y="16.5" textAnchor="middle">
                    REVIEW
                  </text>
                </g>
              </svg>
              <div className="chart-x-labels">
                <span>09:00</span>
                <span>10:00</span>
                <span>11:00</span>
                <span>12:00</span>
                <span>13:00</span>
              </div>
            </div>

            <div className="chart-timeline">
              <span className="timeline-dot is-context">
                <i>01</i>
                <b>Context</b>
                <small>Read structure</small>
              </span>
              <span className="timeline-rail">
                <i />
              </span>
              <span className="timeline-dot is-risk">
                <i>02</i>
                <b>Risk</b>
                <small>Set invalidation</small>
              </span>
              <span className="timeline-rail">
                <i />
              </span>
              <span className="timeline-dot is-review">
                <i>03</i>
                <b>Review</b>
                <small>Log the lesson</small>
              </span>
            </div>

            <div className="chart-disclaimer">
              <span className="disclaimer-mark">i</span> Illustrative learning
              diagram only. Markers show study concepts, not live trade calls or
              investment advice.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function DisclosureStrip() {
  return (
    <section className="disclosure-strip" aria-label="Affiliate disclosure">
      <span className="disclosure-icon" aria-hidden="true">
        i
      </span>
      <p>
        <strong>Independent Educational Platform:</strong> Burmonte is not owned
        or operated by Deriv. We are an official Deriv affiliate partner and
        education referral agency that may earn a commission at no extra cost to
        you.
      </p>
      <a href="/legal/#affiliate">
        Full disclosure <span aria-hidden="true">↗</span>
      </a>
    </section>
  );
}

function DualFunnelSection() {
  return (
    <section className="dual-funnel-section">
      <div className="section-shell">
        <div className="dual-funnel-grid">
          <article className="funnel-card funnel-card-whatsapp">
            <span className="mono-tag">NEED PERSONAL GUIDANCE?</span>
            <h3>Ask the Burmonte team on WhatsApp</h3>
            <p>
              Have questions about getting started, choosing between Deriv Trader
              and Deriv MT5, or finding structured lessons? Tap the sticky 3D
              WhatsApp phone or use the button below to chat directly with us.
            </p>
            <a
              className="button button-whatsapp"
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
            >
              Message Us on WhatsApp <span aria-hidden="true">↗</span>
            </a>
            <small className="funnel-note">
              Educational guidance only · We never send trade alerts or promise
              returns.
            </small>
          </article>

          <article className="funnel-card funnel-card-deriv">
            <span className="mono-tag">READY TO PRACTISE?</span>
            <h3>Create Your Free Deriv Practice Account</h3>
            <p>
              Explore Deriv platforms hands-on with virtual practice funds so
              you can apply risk management concepts in a realistic chart
              environment before making any live deposit decisions.
            </p>
            <a
              className="button button-primary"
              href={BURMONTE_CONFIG.derivAffiliateUrl}
              rel="nofollow sponsored noopener noreferrer"
              target="_blank"
            >
              Sign Up to Learn More <span aria-hidden="true">↗</span>
            </a>
            <small className="funnel-note">
              Official Deriv partner link · CFDs carry high risk to capital on
              live accounts.
            </small>
          </article>
        </div>
      </div>
    </section>
  );
}

function HomePage() {
  return (
    <PageFrame>
      <Hero />
      <DisclosureStrip />
      <DerivPlatformsSection />
      <CurriculumAndChartSection />
      <DualFunnelSection />
    </PageFrame>
  );
}

function StartPage() {
  return (
    <PageFrame>
      <section className="interior-hero">
        <div className="eyebrow">YOUR FIRST STEPS</div>
        <h1>
          Practise first.
          <br />
          <span>Learn deliberately.</span>
        </h1>
        <p>
          Use a free Deriv demo environment to study platform mechanics, risk
          sizing, and chart structure before considering any live account.
        </p>
      </section>
      <DisclosureStrip />
      <section className="start-grid section-shell">
        <article className="start-card partner-card">
          <div className="step-kicker">
            <span>STEP 01 · DIRECT FUNNEL</span>
            <span className="step-icon">↗</span>
          </div>
          <h2>Open a free Deriv demo account</h2>
          <p>
            A virtual demo account helps you learn Deriv Trader, Deriv MT5, and
            Deriv Go without real-money exposure. Always review the provider's
            terms, regional eligibility, and product risks first.
          </p>
          <div className="partner-disclosure">
            <b>AFFILIATE DISCLOSURE</b>
            <span>
              Burmonte is an independent Deriv affiliate partner and may receive
              a commission from eligible sign-ups at no extra cost to you.
            </span>
          </div>
          <a
            className="button button-primary"
            href={BURMONTE_CONFIG.derivAffiliateUrl}
            rel="nofollow sponsored noopener noreferrer"
            target="_blank"
          >
            Start with a Free Deriv Demo Account{" "}
            <span aria-hidden="true">↗</span>
          </a>
        </article>

        <article className="start-card message-card">
          <div className="step-kicker">
            <span>STEP 02 · WHATSAPP SUPPORT</span>
            <span className="step-icon">◎</span>
          </div>
          <h2>Ask about our study path</h2>
          <p>
            Message the Burmonte team on WhatsApp with questions about Deriv
            platform setup, beginner risk rules, or optional third-party
            academy enrolment. We do not provide trade alerts or profit
            promises.
          </p>
          <div className="partner-disclosure">
            <b>REFERRAL DISCLOSURE</b>
            <span>
              We may receive compensation for referring learners to a separate
              third-party trading academy.
            </span>
          </div>
          <a
            className="button button-whatsapp"
            href={getWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
          >
            Chat with Burmonte on WhatsApp <span aria-hidden="true">↗</span>
          </a>
        </article>
      </section>

      <section className="prep-section">
        <div className="section-shell">
          <div className="eyebrow">BEFORE ANY LIVE TRADING</div>
          <h2>Checklist for responsible practice.</h2>
          <ol className="prep-list">
            <li>
              <span>01</span>
              <p>
                <strong>Understand the product &amp; leverage</strong>
                Review contract specifications, margin requirements, spreads,
                and potential downside before placing demo or live orders.
              </p>
            </li>
            <li>
              <span>02</span>
              <p>
                <strong>Set a strict risk limit</strong>
                Only ever consider funds you can afford to lose. Virtual demo
                outcomes do not predict or guarantee live account performance.
              </p>
            </li>
            <li>
              <span>03</span>
              <p>
                <strong>Keep a written study journal</strong>
                Review dozens of practice setups objectively to build consistency
                in risk control rather than reacting to single outcomes.
              </p>
            </li>
          </ol>
        </div>
      </section>
    </PageFrame>
  );
}

function AboutPage() {
  return (
    <PageFrame>
      <section className="interior-hero">
        <div className="eyebrow">INDEPENDENT &amp; TRANSPARENT</div>
        <h1>
          Education first.
          <br />
          <span>Partnerships disclosed.</span>
        </h1>
        <p>
          Burmonte Academy is an independent trading-education publisher and
          Deriv affiliate partner. We teach market literacy and platform skills
          without hype or unrealistic promises.
        </p>
      </section>
      <DisclosureStrip />
      <section className="about-grid section-shell">
        <article>
          <span>01 / EDUCATION</span>
          <h2>Teach the process</h2>
          <p>
            Our curriculum covers market structure, Deriv platform mechanics,
            risk management, and trade journaling—never trade calls or promised
            returns.
          </p>
        </article>
        <article>
          <span>02 / TRANSPARENCY</span>
          <h2>Explain partnerships</h2>
          <p>
            All Deriv affiliate links and third-party academy referrals are
            clearly disclosed. Burmonte may earn a commission at no extra cost
            to learners.
          </p>
        </article>
        <article>
          <span>03 / BOUNDARIES</span>
          <h2>Keep decisions personal</h2>
          <p>
            Burmonte is not a broker, investment adviser, or asset manager.
            Learners remain solely responsible for evaluating products and
            risks.
          </p>
        </article>
      </section>
      <section className="contact-section" id="contact">
        <div className="section-shell contact-inner">
          <div>
            <div className="eyebrow">GET IN TOUCH</div>
            <h2>
              Questions about
              <br />
              our learning path?
            </h2>
            <p>
              Reach our team regarding study materials, Deriv demo setup help,
              or legal enquiries—never for trade calls or market alerts.
            </p>
          </div>
          <div className="contact-card">
            <span>OFFICIAL CONTACT CHANNELS</span>
            <a href={`mailto:${BURMONTE_CONFIG.contactEmail}`}>
              {BURMONTE_CONFIG.contactEmail} <b>↗</b>
            </a>
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
            >
              Message on WhatsApp <b>↗</b>
            </a>
            <div className="contact-location">
              {BURMONTE_CONFIG.companyLocation}
            </div>
          </div>
        </div>
      </section>
    </PageFrame>
  );
}

function LegalPage() {
  return (
    <PageFrame>
      <section className="interior-hero legal-hero">
        <div className="eyebrow">CLEAR INFORMATION, UP FRONT</div>
        <h1>
          Risk disclosure,
          <br />
          <span>terms &amp; privacy.</span>
        </h1>
        <p>
          Review how our educational content, CFD risk warnings, and affiliate
          relationships operate before using external links.
        </p>
      </section>
      <DisclosureStrip />
      <article className="legal-content section-shell">
        <section id="risk">
          <span>01 / IMPORTANT</span>
          <h2>Risk Disclosure</h2>
          <p>
            Trading derivatives and CFDs carries a high level of risk to your
            capital and may not be suitable for all investors. Leveraged
            products can amplify losses rapidly and may result in losing all
            invested funds. Product availability and regulatory protections vary
            by jurisdiction and broker entity.
          </p>
          <p>
            Burmonte provides educational resources only and does not offer
            personalized financial, investment, tax, or legal advice. Past
            performance and virtual demo account practice results do not
            indicate future live trading results. Never trade with money you
            cannot afford to lose.
          </p>
        </section>

        <section id="affiliate">
          <span>02 / COMMERCIAL RELATIONSHIPS</span>
          <h2>Affiliate &amp; Partnership Disclosure</h2>
          <p>
            Burmonte is an independent educational platform and an official
            Deriv affiliate partner. Burmonte is not owned, operated, or
            regulated as Deriv. When you click our partner links (marked{" "}
            <code>rel="nofollow sponsored"</code>) and open an eligible Deriv
            account, Burmonte may receive an affiliate commission at no extra
            cost to you.
          </p>
          <p>
            Burmonte may also receive referral compensation when introducing
            learners to third-party trading academies. A partner link or
            referral does not constitute an endorsement of suitability for your
            financial situation or local regulations.
          </p>
        </section>

        <section id="privacy">
          <span>03 / YOUR INFORMATION</span>
          <h2>Privacy Policy</h2>
          <p>
            We collect only the minimal information required to operate this
            educational site and respond when you voluntarily contact us by
            email or WhatsApp. Conversations initiated via WhatsApp or email are
            processed through those external services under their respective
            privacy policies.
          </p>
          <p>
            Do not send account passwords, payment card details, or sensitive
            identity verification documents through our contact channels. If
            analytics or advertising consent tools are activated, this policy
            will reflect consent controls prior to data collection.
          </p>
        </section>

        <section id="terms">
          <span>04 / SITE USE</span>
          <h2>Terms of Service</h2>
          <p>
            All content on Burmonte Academy is provided strictly for general
            educational purposes. Nothing on this website constitutes a trade
            call, investment recommendation, promise of income, or assurance of
            trading performance.
          </p>
          <p>
            You are responsible for verifying local laws, broker licensing, and
            product suitability in your country before opening any brokerage
            account. External partner websites are governed by their own legal
            agreements and terms of service.
          </p>
        </section>

        <section id="editorial">
          <span>05 / OUR STANDARD</span>
          <h2>Editorial &amp; Advertising Compliance Policy</h2>
          <p>
            Burmonte maintains strict editorial separation between educational
            materials and partner compensation. We prohibit outcome promises,
            deceptive urgency timers, fabricated testimonials, fixed-return
            contract promotion, and unverified financial claims across all pages
            and communications.
          </p>
        </section>
      </article>
    </PageFrame>
  );
}

export default function App() {
  const pathname = window.location.pathname.replace(/\/+$/, "") || "/";

  useEffect(() => {
    const titles: Record<string, string> = {
      "/": "Burmonte Academy | Learn Deriv Trading Step by Step",
      "/start": "Start Learning | Burmonte Academy",
      "/about": "About | Burmonte Academy",
      "/legal": "Risk Disclosure, Terms & Privacy | Burmonte Academy",
    };
    document.title = titles[pathname] ?? titles["/"];
  }, [pathname]);

  if (pathname === "/start") return <StartPage />;
  if (pathname === "/about") return <AboutPage />;
  if (pathname === "/legal") return <LegalPage />;
  return <HomePage />;
}
