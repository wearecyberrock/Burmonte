import { useEffect, useRef, type CSSProperties, type ReactNode, type RefObject } from "react";
import logoUrl from "../../brand/logo.png";

const partnerUrl = "https://t.deriv.link?t=EUKAYZS4EX2A";
const whatsappUrl = "https://wa.me/WHATSAPP_NUMBER";

function useScrollProgress<T extends HTMLElement>(ref: RefObject<T | null>) {
  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    const update = () => {
      frame = 0;
      const bounds = element.getBoundingClientRect();
      const progress = Math.min(1, Math.max(0, (window.innerHeight - bounds.top) / (window.innerHeight + bounds.height)));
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
    <div className="risk-bar">
      <span className="risk-dot" aria-hidden="true" />
      Leveraged trading is high risk. You can lose money rapidly.
      <a href="/legal/#risk">Read the risk notice</a>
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
          <img src={logoUrl} alt="" />
          <span>burmonte<span className="brand-period">.</span></span>
        </a>
        <button ref={buttonRef} className="menu-button" type="button" aria-expanded="false" onClick={toggleMenu}>
          <span />
          <span />
          <span className="visually-hidden">Toggle navigation</span>
        </button>
        <div ref={menuRef} className="nav-links">
          <a href="/#curriculum" onClick={closeMenu}>The method</a>
          <a href="/about/" onClick={closeMenu}>About</a>
          <a href="/legal/" onClick={closeMenu}>Disclosures</a>
          <a className="nav-cta" href="/start/" onClick={closeMenu}>Start learning <span aria-hidden="true">↗</span></a>
        </div>
      </nav>
    </header>
  );
}

function WhatsAppLink() {
  return (
    <a className="whatsapp-float" href={whatsappUrl} target="_blank" rel="noopener noreferrer">
      <span className="whatsapp-icon" aria-hidden="true">↗</span>
      <span>Questions about learning to trade? Message us.</span>
    </a>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-main">
        <a className="brand footer-brand" href="/">
          <img src={logoUrl} alt="" />
          <span>burmonte<span className="brand-period">.</span></span>
        </a>
        <p>Independent trading education.<br />Built for thoughtful practice.</p>
        <nav className="footer-links" aria-label="Legal navigation">
          <a href="/about/">About</a><a href="/about/#contact">Contact</a>
          <a href="/legal/#privacy">Privacy</a><a href="/legal/#terms">Terms</a><a href="/legal/#risk">Risk</a>
        </nav>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} Burmonte Academy</span>
        <span>Independent and not affiliated with Deriv.</span>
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
      <WhatsAppLink />
    </>
  );
}

function PhoneMockup() {
  const scrollRef = useRef<HTMLDivElement>(null);
  useScrollProgress(scrollRef);

  return (
    <div className="phone-scene" ref={scrollRef}>
      <div className="orbit orbit-one" />
      <div className="orbit orbit-two" />
      <div className="phone-shadow" />
      <div className="phone">
        <div className="phone-frame">
          <div className="phone-screen">
            <div className="phone-status"><span>9:41</span><span>••• 100%</span></div>
            <div className="phone-topline"><span className="phone-mark">B</span><span>Learning desk</span><span className="online-dot" /></div>
            <div className="phone-greeting"><span>YOUR PRACTICE PLAN</span><strong>Read the setup.<br />Respect the risk.</strong></div>
            <div className="phone-chart">
              <div className="phone-chart-meta"><span>MARKET STRUCTURE</span><span className="market-state">STUDY</span></div>
              <svg viewBox="0 0 220 92" role="img" aria-label="Illustrative market structure line">
                <path className="phone-chart-grid" d="M0 22H220M0 46H220M0 70H220" />
                <path className="phone-chart-line" d="M4 71 L28 66 L47 72 L65 48 L84 54 L103 36 L124 45 L143 26 L162 32 L181 15 L199 21 L216 8" />
              </svg>
              <div className="phone-chart-foot"><span>Price action · illustrative</span><span>↗</span></div>
            </div>
            <div className="phone-checklist"><span className="check-label">BEFORE YOU PRACTISE</span><span><i>01</i> Mark the invalidation</span><span><i>02</i> Define the position size</span><span><i>03</i> Review the conditions</span></div>
            <div className="phone-progress"><span>LESSON PROGRESS</span><b>02 <small>/ 03</small></b><div><i /></div></div>
            <div className="phone-bottom-nav"><span>⌂<small>Learn</small></span><span>◫<small>Journal</small></span><span>○<small>Profile</small></span></div>
          </div>
        </div>
        <div className="phone-edge" />
        <div className="phone-reflection" />
      </div>
      <div className="phone-float-card phone-card-top"><span className="float-icon">↗</span><span><small>PRICE CONTEXT</small><b>Structure first</b></span></div>
      <div className="phone-float-card phone-card-bottom"><span className="risk-ring">!</span><span><small>RISK CHECK</small><b>Plan the downside</b></span></div>
      <div className="scene-caption"><span className="caption-line" /> A learning interface, not a trading signal</div>
    </div>
  );
}

function Hero() {
  return (
    <section className="hero-section">
      <div className="hero-grid-pattern" aria-hidden="true" />
      <div className="hero-content">
        <div className="hero-copy">
          <div className="eyebrow"><span className="eyebrow-pulse" /> INDEPENDENT TRADING EDUCATION</div>
          <h1>Read the<br /><span className="headline-accent">market.</span></h1>
          <p className="hero-lede">A calmer way to understand price action, build a risk plan and practise with purpose.</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#curriculum">Explore the method <span aria-hidden="true">↓</span></a>
            <span className="hero-note">No signals. No shortcuts.<br />Just a better foundation.</span>
          </div>
          <div className="hero-proof"><span className="proof-line" /><span>EDUCATION BEFORE EXECUTION</span><span className="proof-index">01 — 03</span></div>
        </div>
        <PhoneMockup />
      </div>
      <div className="hero-bottom">
        <span>MARKET STRUCTURE</span><i />
        <span>RISK MANAGEMENT</span><i />
        <span>DELIBERATE PRACTICE</span>
      </div>
    </section>
  );
}

const candles = [
  { x: 54, y: 189, h: 31, up: true }, { x: 93, y: 171, h: 46, up: false },
  { x: 132, y: 179, h: 34, up: true }, { x: 171, y: 145, h: 49, up: true },
  { x: 210, y: 153, h: 39, up: false }, { x: 249, y: 121, h: 53, up: true },
  { x: 288, y: 128, h: 36, up: false }, { x: 327, y: 97, h: 51, up: true },
  { x: 366, y: 106, h: 37, up: false }, { x: 405, y: 83, h: 50, up: true },
  { x: 444, y: 92, h: 35, up: false }, { x: 483, y: 59, h: 51, up: true },
  { x: 522, y: 69, h: 34, up: false }, { x: 561, y: 43, h: 47, up: true },
];

function ChartStory() {
  const chartRef = useRef<HTMLDivElement>(null);
  useScrollProgress(chartRef);

  return (
    <section className="chart-section" id="curriculum">
      <div className="chart-section-inner">
        <div className="chart-heading">
          <div className="eyebrow"><span className="eyebrow-pulse" /> THE PROCESS, NOT A PROMISE</div>
          <h2>Every move has<br />a <span>reason.</span></h2>
          <p>Follow a setup from context to review. This animated illustration shows how a learner can think through a trade—not a live market or a recommendation.</p>
          <a className="text-link" href="/start/">See the learning path <span aria-hidden="true">↗</span></a>
        </div>
        <div className="chart-stage" ref={chartRef} data-scroll-step="0">
          <div className="chart-topbar"><div><span className="chart-avatar">B</span><span><b>MARKET STUDY</b><small>Illustrative price action · not live data</small></span></div><span className="chart-period">1H <i>⌄</i></span></div>
          <div className="chart-window">
            <div className="chart-y-labels"><span>1.0840</span><span>1.0820</span><span>1.0800</span><span>1.0780</span><span>1.0760</span></div>
            <svg className="candlestick-chart" viewBox="0 0 620 250" role="img" aria-label="Illustrative candlestick chart showing an educational setup progressing through buy and sell review markers">
              <defs>
                <linearGradient id="chartFill" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#80e4ff" stopOpacity=".24" /><stop offset="1" stopColor="#80e4ff" stopOpacity="0" /></linearGradient>
              </defs>
              <path className="chart-grid-lines" d="M0 38H620M0 88H620M0 138H620M0 188H620M0 238H620" />
              <path className="chart-area" d="M18 194 L54 185 L93 194 L132 173 L171 177 L210 153 L249 166 L288 133 L327 139 L366 112 L405 121 L444 94 L483 102 L522 72 L561 79 L602 48 L602 238 L18 238Z" />
              {candles.map((candle, index) => (
                <g className={`candle ${candle.up ? "candle-up" : "candle-down"}`} style={{ "--candle-index": index } as CSSProperties} key={candle.x}>
                  <line x1={candle.x + 7} x2={candle.x + 7} y1={candle.y - 12} y2={candle.y + candle.h + 12} />
                  <rect x={candle.x} y={candle.y} width="14" height={candle.h} rx="2" />
                </g>
              ))}
              <path className="chart-trace" pathLength="1" d="M18 194 L54 185 L93 194 L132 173 L171 177 L210 153 L249 166 L288 133 L327 139 L366 112 L405 121 L444 94 L483 102 L522 72 L561 79 L602 48" />
              <g className="chart-marker buy-marker" transform="translate(294 117)">
                <line x1="14" y1="33" x2="14" y2="51" />
                <rect x="0" y="0" width="57" height="28" rx="8" />
                <text x="28.5" y="18.5" textAnchor="middle">BUY</text>
              </g>
              <g className="chart-marker sell-marker" transform="translate(522 28)">
                <line x1="14" y1="28" x2="14" y2="46" />
                <rect x="0" y="0" width="57" height="28" rx="8" />
                <text x="28.5" y="18.5" textAnchor="middle">SELL</text>
              </g>
              <path className="chart-review-line" d="M351 172H540" />
            </svg>
            <div className="chart-x-labels"><span>09:00</span><span>10:00</span><span>11:00</span><span>12:00</span><span>13:00</span></div>
          </div>
          <div className="chart-timeline">
            <span className="timeline-dot is-context"><i>01</i><b>Context</b><small>Read the structure</small></span>
            <span className="timeline-rail"><i /></span>
            <span className="timeline-dot is-risk"><i>02</i><b>Risk</b><small>Define invalidation</small></span>
            <span className="timeline-rail"><i /></span>
            <span className="timeline-dot is-review"><i>03</i><b>Review</b><small>Learn from the plan</small></span>
          </div>
          <div className="chart-disclaimer"><span className="disclaimer-mark">i</span> Illustrative only. Markers are part of an educational animation, not trade instructions.</div>
        </div>
      </div>
    </section>
  );
}

function MethodSection() {
  const lessons = [
    { number: "01", label: "READ", title: "Context before candles", text: "Learn to frame trend, range and key levels before focusing on a single move.", icon: "⌁" },
    { number: "02", label: "PLAN", title: "Risk before entry", text: "Study position sizing, leverage and invalidation as part of one written plan.", icon: "◉" },
    { number: "03", label: "REVIEW", title: "Process over outcome", text: "Build a simple journal to review decisions without confusing luck with skill.", icon: "↗" },
  ];

  return (
    <section className="method-section">
      <div className="section-shell">
        <div className="method-heading"><div><div className="eyebrow">A useful foundation</div><h2>Three skills.<br /><span>One steady process.</span></h2></div><p>Trading education should make uncertainty easier to understand—not make risk disappear.</p></div>
        <div className="method-grid">
          {lessons.map((lesson) => (
            <article className="method-card" key={lesson.number}>
              <div className="method-card-top"><span>{lesson.number} / {lesson.label}</span><span className="method-icon" aria-hidden="true">{lesson.icon}</span></div>
              <h3>{lesson.title}</h3><p>{lesson.text}</p>
              <span className="method-card-rule" />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function DisclosureStrip() {
  return (
    <section className="disclosure-strip">
      <span className="disclosure-icon" aria-hidden="true">↗</span>
      <p><strong>Independent by design.</strong> Burmonte is not Deriv. We may receive compensation from broker referrals and third-party academy referrals.</p>
      <a href="/legal/#affiliate">How referrals work <span aria-hidden="true">↗</span></a>
    </section>
  );
}

function HomePage() {
  return (
    <PageFrame>
      <Hero />
      <ChartStory />
      <MethodSection />
      <DisclosureStrip />
      <section className="closing-section">
        <div className="closing-orb" aria-hidden="true" />
        <div className="eyebrow">START WITH THE BASICS</div>
        <h2>Practice the process.<br /><span>Not the pressure.</span></h2>
        <p>Explore a free starter path on market structure, risk management and platform practice.</p>
        <a className="button button-primary" href="/start/">See how to get started <span aria-hidden="true">↗</span></a>
      </section>
    </PageFrame>
  );
}

function StartPage() {
  return (
    <PageFrame>
      <section className="interior-hero">
        <div className="eyebrow">YOUR FIRST STEPS</div>
        <h1>Practise first.<br /><span>Learn deliberately.</span></h1>
        <p>Use a demo environment to study execution and platform settings before considering any live account.</p>
      </section>
      <DisclosureStrip />
      <section className="start-grid section-shell">
        <article className="start-card partner-card">
          <div className="step-kicker"><span>STEP 01</span><span className="step-icon">↗</span></div>
          <h2>Open a practice account</h2>
          <p>A demo account can help you learn platform functions without real-money exposure. Check the provider's terms, products and regional availability first.</p>
          <div className="partner-disclosure"><b>PARTNER LINK</b><span>Burmonte may receive a commission from eligible account sign-ups. We are independent and not Deriv.</span></div>
          <a className="button button-primary" href={partnerUrl} rel="sponsored nofollow" target="_blank">Visit the provider <span aria-hidden="true">↗</span></a>
        </article>
        <article className="start-card message-card">
          <div className="step-kicker"><span>STEP 02</span><span className="step-icon">◎</span></div>
          <h2>Ask about learning</h2>
          <p>Message the team with questions about the course, study path or third-party academy referral. We do not provide trade signals or promises of results.</p>
          <div className="partner-disclosure"><b>REFERRAL DISCLOSURE</b><span>We may receive compensation for referring learners to a separate academy.</span></div>
          <a className="button button-secondary" href={whatsappUrl} target="_blank" rel="noopener noreferrer">Questions about learning to trade? Message us.</a>
        </article>
      </section>
      <section className="prep-section">
        <div className="section-shell"><div className="eyebrow">BEFORE ANY LIVE TRADING</div><h2>Make room for a plan.</h2>
          <ol className="prep-list">
            <li><span>01</span><p><strong>Understand the instrument</strong>Review product terms, leverage, margin and potential costs.</p></li>
            <li><span>02</span><p><strong>Set a risk limit</strong>Only consider money you can afford to lose. A demo result cannot predict a live result.</p></li>
            <li><span>03</span><p><strong>Review the process</strong>Study several practice sessions rather than drawing conclusions from one outcome.</p></li>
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
        <div className="eyebrow">INDEPENDENT & TRANSPARENT</div>
        <h1>Education first.<br /><span>Referrals disclosed.</span></h1>
        <p>Burmonte is an independent trading-education and referral agency. We share educational context and connect interested learners with tools or third-party learning providers.</p>
      </section>
      <DisclosureStrip />
      <section className="about-grid section-shell">
        <article><span>01 / EDUCATION</span><h2>Teach the process</h2><p>Our material focuses on market structure, risk, platform practice and record keeping—not trade recommendations.</p></article>
        <article><span>02 / TRANSPARENCY</span><h2>Explain relationships</h2><p>Partner links and academy referrals are disclosed. Burmonte may receive compensation for eligible referrals.</p></article>
        <article><span>03 / BOUNDARIES</span><h2>Keep decisions personal</h2><p>We are not a broker, investment adviser or fund manager. Users are responsible for researching products and risks.</p></article>
      </section>
      <section className="contact-section" id="contact"><div className="section-shell contact-inner">
        <div><div className="eyebrow">GET IN TOUCH</div><h2>Questions about<br />the course?</h2><p>Contact us about learning and enrolment—not trade calls or market signals.</p></div>
        <div className="contact-card"><span>COURSE ENQUIRIES</span><a href="mailto:hello@burmonte.com">hello@burmonte.com <b>↗</b></a><a href={whatsappUrl} target="_blank" rel="noopener noreferrer">Message on WhatsApp <b>↗</b></a></div>
      </div></section>
    </PageFrame>
  );
}

function LegalPage() {
  return (
    <PageFrame>
      <section className="interior-hero legal-hero"><div className="eyebrow">CLEAR INFORMATION, UP FRONT</div><h1>Risk, terms<br /><span>& disclosures.</span></h1><p>Take a moment to understand how our educational content and referral relationships work.</p></section>
      <DisclosureStrip />
      <article className="legal-content section-shell">
        <section id="risk"><span>01 / IMPORTANT</span><h2>Risk warning</h2><p>Trading leveraged products such as CFDs and foreign-exchange contracts involves a high level of risk. Losses can occur rapidly and may exceed the funds in a trading account. Products and availability differ by region and provider.</p><p>Content is educational and is not investment advice, a personal recommendation or a promise of future results. Do not trade with money you cannot afford to lose. Review the provider's legal documents and seek independent advice if needed.</p></section>
        <section id="affiliate"><span>02 / COMMERCIAL RELATIONSHIPS</span><h2>Affiliate & referral disclosure</h2><p>Burmonte is independent and not owned, operated or endorsed by Deriv. The practice-account link on the Start page is a partner link and may generate a commission when an eligible account is opened.</p><p>Burmonte may also receive compensation from referrals to a third-party trading academy. A referral does not mean a provider is suitable for everyone or regulated in your jurisdiction.</p></section>
        <section id="privacy"><span>03 / YOUR INFORMATION</span><h2>Privacy</h2><p>We aim to collect only information needed to operate this educational website and respond to contact requests. Information sent by email or WhatsApp is handled through the selected messaging provider and is subject to that provider's terms.</p><p>Do not send passwords, payment details or sensitive identity documents. If analytics or consent tools are added, this notice must be updated before they are activated.</p></section>
        <section id="terms"><span>04 / SITE USE</span><h2>Terms of use</h2><p>Website content is provided for general education. It does not constitute financial, investment, legal or tax advice. You are responsible for deciding whether information is appropriate to your circumstances and local law.</p><p>Nothing on this website is a trade signal, financial guarantee or claim of consistent performance. External websites are governed by their own policies and terms.</p></section>
        <section id="editorial"><span>05 / OUR STANDARD</span><h2>Editorial policy</h2><p>Educational content should distinguish general information from user decisions. It must avoid profit claims, urgency, fabricated testimonials and pressure to fund an account. Compensation relationships must remain disclosed near relevant links.</p></section>
      </article>
    </PageFrame>
  );
}

export default function App() {
  const pathname = window.location.pathname.replace(/\/+$/, "") || "/";

  useEffect(() => {
    const titles: Record<string, string> = {
      "/": "Burmonte Academy | Learn to read the market",
      "/start": "Start learning | Burmonte Academy",
      "/about": "About | Burmonte Academy",
      "/legal": "Risk, terms and disclosures | Burmonte Academy",
    };
    document.title = titles[pathname] ?? titles["/"];
  }, [pathname]);

  if (pathname === "/start") return <StartPage />;
  if (pathname === "/about") return <AboutPage />;
  if (pathname === "/legal") return <LegalPage />;
  return <HomePage />;
}
