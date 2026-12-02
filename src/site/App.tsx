import { useEffect, useRef, useState, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import logoUrl from "../../brand/logo.png";
import {
  BLUEPRINT_TRACKS,
  BURMONTE_CONFIG,
  SCROLL_POPUPS,
  getWhatsAppUrl,
  type ScrollPopupNote,
} from "./config";
import { MarketTerrain3D } from "./components/MarketTerrain3D";
import {
  DockedPhone3D,
  HeroPhone3D,
  useConciergeChat,
  type ConciergeController,
} from "./components/PhoneConcierge";
import { DisciplineSimulator } from "./components/DisciplineSimulator";
import { MagneticButton } from "./components/MagneticButton";

gsap.registerPlugin(ScrollTrigger);

function Navigation({ onOpenConcierge }: { onOpenConcierge: () => void }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="site-header">
      <nav className="nav-shell" aria-label="Primary navigation">
        <a className="brand-lockup" href="/" aria-label="BURMONTE Blueprint Academy">
          <img src={logoUrl} alt="BURMONTE logo" />
          <div className="brand-wordmark">
            <span className="brand-primary">
              BURMONTE<span className="brand-dot">.</span>
            </span>
            <span className="brand-sub">× BLUEPRINT ACADEMY</span>
          </div>
        </a>

        <button
          type="button"
          className="menu-toggle"
          aria-expanded={menuOpen}
          aria-label="Toggle navigation"
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          <span />
          <span />
        </button>

        <div className={`nav-links ${menuOpen ? "is-open" : ""}`}>
          <a href="/#chapter-deriv" onClick={() => setMenuOpen(false)}>
            Deriv Setup
          </a>
          <a href="/#chapter-method" onClick={() => setMenuOpen(false)}>
            Methodology
          </a>
          <a href="/#chapter-tracks" onClick={() => setMenuOpen(false)}>
            Tracks
          </a>
          <a href="/about/" onClick={() => setMenuOpen(false)}>
            About
          </a>
          <button
            type="button"
            className="nav-wa-pill"
            onClick={() => {
              setMenuOpen(false);
              onOpenConcierge();
            }}
          >
            <span className="wa-live-dot" /> WhatsApp Desk
          </button>
          <a
            className="nav-gold-cta"
            href={BURMONTE_CONFIG.derivAffiliateUrl}
            target="_blank"
            rel="nofollow sponsored noopener noreferrer"
            onClick={() => setMenuOpen(false)}
          >
            Open Deriv ↗
          </a>
        </div>
      </nav>
    </header>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-left">
          <span className="footer-brand">
            © {new Date().getFullYear()} {BURMONTE_CONFIG.brandName} •{" "}
            {BURMONTE_CONFIG.location}
          </span>
          <span className="footer-risk-single">
            Trading involves risk. Learn before you trade. Independent Deriv
            affiliate partner.
          </span>
        </div>
        <nav className="footer-nav" aria-label="Footer links">
          <a href="/start/">Deriv Guide</a>
          <a href="/about/">About</a>
          <a href="/legal/">Disclosures</a>
          <a
            href={getWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
          >
            WhatsApp
          </a>
        </nav>
      </div>
    </footer>
  );
}

function TerrainTelemetryPopup({
  progress,
  dismissed,
  onDismiss,
}: {
  progress: number;
  dismissed: boolean;
  onDismiss: () => void;
}) {
  if (dismissed) return null;

  const activeNote: ScrollPopupNote | undefined = SCROLL_POPUPS.find(
    (note) => progress >= note.minProgress && progress <= note.maxProgress,
  );

  if (!activeNote) return null;

  return (
    <div
      className={`terrain-popup accent-${activeNote.accent}`}
      role="status"
      aria-live="polite"
    >
      <div className="terrain-popup-top">
        <span className="terrain-popup-chapter">{activeNote.chapter}</span>
        <button
          type="button"
          className="terrain-popup-close"
          aria-label="Hide scroll guide messages"
          onClick={onDismiss}
        >
          ×
        </button>
      </div>
      <strong>{activeNote.title}</strong>
      <p>{activeNote.body}</p>
    </div>
  );
}

function ScrollTelemetryBar({ progress }: { progress: number }) {
  const pct = Math.round(progress * 100);
  const label =
    progress < 0.18
      ? "00 · HERO STAGE"
      : progress < 0.42
        ? "01 · BROKER FOUNDATION"
        : progress < 0.68
          ? "02 · BLUEPRINT METHODOLOGY"
          : progress < 0.88
            ? "03 · ACADEMY PATHWAYS"
            : "04 · LAUNCH STAGE";

  const clarityPct = Math.min(100, Math.round(progress * 118));

  return (
    <div className="telemetry-rail" aria-hidden="true">
      <div className="telemetry-bar-fill" style={{ width: `${pct}%` }} />
      <div className="telemetry-meta">
        <span>{label}</span>
        <span>STRUCTURE CLARITY · {clarityPct}%</span>
      </div>
    </div>
  );
}

function TiltBentoCard({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const cardRef = useRef<HTMLElement>(null);

  const onMove = (e: React.MouseEvent<HTMLElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const rx = ((y / rect.height) - 0.5) * -7;
    const ry = ((x / rect.width) - 0.5) * 7;
    el.style.setProperty("--mx", `${x}px`);
    el.style.setProperty("--my", `${y}px`);
    el.style.transform = `perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-3px)`;
  };

  const onLeave = () => {
    if (cardRef.current) {
      cardRef.current.style.transform =
        "perspective(900px) rotateX(0deg) rotateY(0deg) translateY(0)";
    }
  };

  return (
    <article
      ref={cardRef}
      className={`bento-card ${className}`}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
    >
      {children}
    </article>
  );
}

function HomeExperience({
  concierge,
  scrollProgress,
}: {
  concierge: ConciergeController;
  scrollProgress: number;
}) {
  const [popupDismissed, setPopupDismissed] = useState(false);

  return (
    <>
      <ScrollTelemetryBar progress={scrollProgress} />

      {/* HERO STAGE */}
      <section className="hero-stage" id="hero">
        <div className="hero-portrait-layer" aria-hidden="true">
          <img
            src="/images/hero-mentor.jpg"
            alt=""
            className="hero-portrait-img"
            loading="eager"
          />
          <div className="hero-portrait-vignette" />
        </div>

        <div className="hero-grid">
          <div className="hero-copy-col reveal-stagger">
            <div className="prestige-eyebrow">
              <span className="deriv-spark" />
              <span>BURMONTE × BLUEPRINT ACADEMY · KINGSTON, JAMAICA</span>
            </div>

            <h1 className="hero-title">
              Master Deriv
              <span className="gold-gradient-text"> Markets</span>
              <br />
              With Structure.
            </h1>

            <p className="hero-subtitle">
              Built for everyday people building something outside the 9–5—one
              disciplined setup at a time. Get structured Deriv platform mastery,
              real risk discipline, and direct Kingston mentorship.
            </p>

            <blockquote className="discipline-vow">
              “With consistency and discipline, you may earn profit...{" "}
              <span>are you willing to put in the work?</span>”
            </blockquote>

            <div className="hero-cta-row">
              <MagneticButton
                className="btn-gold-shimmer"
                href={BURMONTE_CONFIG.derivAffiliateUrl}
                target="_blank"
                rel="nofollow sponsored noopener noreferrer"
              >
                <span>Sign Up to Learn More</span>
                <span className="btn-arrow" aria-hidden="true">
                  ↗
                </span>
              </MagneticButton>

              <MagneticButton
                className="btn-deriv-outline"
                href={BURMONTE_CONFIG.derivAffiliateUrl}
                target="_blank"
                rel="nofollow sponsored noopener noreferrer"
              >
                <span className="deriv-spark" />
                <span>Open Deriv Account</span>
              </MagneticButton>
            </div>

            <div className="hero-metrics">
              <div>
                <strong>24/7</strong>
                <span>Synthetic &amp; Forex Access</span>
              </div>
              <i aria-hidden="true" />
              <div>
                <strong>MT5 · NCB</strong>
                <span>Jamaica-Ready Setup</span>
              </div>
              <i aria-hidden="true" />
              <div>
                <strong>1-on-1</strong>
                <span>WhatsApp Concierge</span>
              </div>
            </div>
          </div>

          <div className="hero-phone-col">
            <HeroPhone3D concierge={concierge} />
          </div>
        </div>

        <div className="scroll-cue" aria-hidden="true">
          <span>SCROLL TO ENTER THE 3D MARKET TERRAIN</span>
          <div className="scroll-cue-line" />
        </div>
      </section>

      {/* CHAPTER 01 — BROKER FOUNDATION (DERIV SETUP) */}
      <section className="story-chapter" id="chapter-deriv">
        <div className="chapter-shell">
          <div className="chapter-header reveal-up">
            <span className="chapter-kicker">
              CHAPTER 01 · BROKER FOUNDATION
            </span>
            <h2>
              Your <span className="deriv-accent">Deriv</span> Launchpad—
              <br />
              Set Up Right From Day One.
            </h2>
            <p>
              Before entering live sessions or Blueprint Academy modules, start
              with clean execution infrastructure: Deriv Trader, Deriv MT5, and
              24/7 Synthetic Indices verified properly.
            </p>
          </div>

          <div className="setup-timeline reveal-up">
            <article className="setup-step-card">
              <span className="step-num">01</span>
              <h3>Register via BURMONTE</h3>
              <p>
                Open your account through our official BURMONTE Deriv setup link
                to unlock seamless Demo &amp; Real account onboarding.
              </p>
            </article>
            <article className="setup-step-card">
              <span className="step-num">02</span>
              <h3>Select “Try Real Trading”</h3>
              <p>
                Practice risk-free on virtual funds first, then activate your
                Real USD account smoothly when your discipline checklist is
                ready.
              </p>
            </article>
            <article className="setup-step-card">
              <span className="step-num">03</span>
              <h3>Quick ID Verification</h3>
              <p>
                Complete standard identity verification inside Deriv so
                deposits, withdrawals, and NCB / Scotiabank workflows run
                smoothly.
              </p>
            </article>
            <article className="setup-step-card">
              <span className="step-num">04</span>
              <h3>Connect MT5 &amp; Charts</h3>
              <p>
                Link Deriv MT5 alongside Deriv Trader and TradingView to execute
                clean Forex, Commodities, and Synthetic Indices setups.
              </p>
            </article>
          </div>

          <div className="deriv-showcase-strip reveal-up">
            <div className="deriv-strip-left">
              <div className="platform-chips">
                <span>Deriv Trader</span>
                <span>Deriv MT5</span>
                <span>Synthetic Indices 24/7</span>
                <span>TradingView · NCB Ready</span>
              </div>
              <h3>Ready to unlock your Deriv workspace?</h3>
              <p>
                Takes less than 2 minutes—and if you get stuck on verification,
                tap our 3D WhatsApp concierge phone anytime.
              </p>
            </div>
            <div className="deriv-strip-actions">
              <MagneticButton
                className="btn-gold-shimmer"
                href={BURMONTE_CONFIG.derivAffiliateUrl}
                target="_blank"
                rel="nofollow sponsored noopener noreferrer"
              >
                <span>Open Deriv Account</span>
                <span aria-hidden="true">↗</span>
              </MagneticButton>
            </div>
          </div>
        </div>
      </section>

      {/* CHAPTER 02 — THE BLUEPRINT METHODOLOGY */}
      <section className="story-chapter" id="chapter-method">
        <div className="chapter-shell">
          <div className="chapter-header reveal-up">
            <span className="chapter-kicker">
              CHAPTER 02 · THE BLUEPRINT METHODOLOGY
            </span>
            <h2>
              Broker Access Isn’t Enough.
              <br />
              <span className="gold-gradient-text">Structure Is the Edge.</span>
            </h2>
            <p>
              Most traders fail because they enter charts on emotion. Our
              framework transforms raw volatility into four repeatable pillars.
            </p>
          </div>

          <div className="bento-grid reveal-up">
            <TiltBentoCard className="bento-wide">
              <span className="mono-chip">01 · MARKET STRUCTURE</span>
              <h3>Read Liquidity Before Every Candle</h3>
              <p>
                Stop chasing random spikes. Learn how to map higher-timeframe
                bias, key support &amp; resistance channels, and liquidity
                sweeps across Deriv Forex and Synthetic Indices.
              </p>
              <div className="bento-foot-tag">
                <span>Noise → Clean Channels</span>
                <span className="cyan-text">Deriv MT5 Ready</span>
              </div>
            </TiltBentoCard>

            <TiltBentoCard>
              <span className="mono-chip">02 · EXECUTION TIMING</span>
              <h3>Precision Entry Confirmation</h3>
              <p>
                Wait for price to come to your zone. Execute only when structure
                confirms—eliminating impulsive clicks and over-trading.
              </p>
            </TiltBentoCard>

            <TiltBentoCard>
              <span className="mono-chip">03 · RISK MANAGEMENT</span>
              <h3>Protect Capital First</h3>
              <p>
                Define invalidation and exact lot sizing before placing an
                order. One bad session never blows a disciplined account.
              </p>
            </TiltBentoCard>

            <TiltBentoCard className="bento-wide">
              <span className="mono-chip">04 · TRADING PSYCHOLOGY</span>
              <h3>Built for Real People Outside the 9–5</h3>
              <p>
                Losing a challenge or hitting a drawdown isn’t the end—repeating
                the same mistakes is. Build calm routines, honest journaling,
                and repeatable habits that compound over time.
              </p>
              <div className="bento-foot-tag">
                <span>Process Over Emotion</span>
                <span className="gold-text">Blueprint Standard</span>
              </div>
            </TiltBentoCard>
          </div>

          <div className="reveal-up">
            <DisciplineSimulator />
          </div>
        </div>
      </section>

      {/* CHAPTER 03 — BLUEPRINT ACADEMY PATHWAYS */}
      <section className="story-chapter" id="chapter-tracks">
        <div className="chapter-shell">
          <div className="chapter-header reveal-up">
            <span className="chapter-kicker">
              CHAPTER 03 · BLUEPRINT ACADEMY PATHWAYS
            </span>
            <h2>
              Choose Your{" "}
              <span className="gold-gradient-text">Mentorship Track.</span>
            </h2>
            <p>
              Whether you are starting from zero or ready for direct 1-on-1 live
              coaching, tap any track to connect directly with our WhatsApp
              concierge.
            </p>
          </div>

          <div className="tracks-grid reveal-up">
            {BLUEPRINT_TRACKS.map((track) => (
              <article
                key={track.id}
                className={`track-card ${track.highlighted ? "is-featured" : ""}`}
              >
                <div className="track-top">
                  <span className="mono-chip">{track.badge}</span>
                  {track.highlighted && (
                    <span className="featured-pill">RECOMMENDED</span>
                  )}
                </div>

                <h3>{track.name}</h3>
                <div className="track-pricing">
                  <strong>{track.price}</strong>
                  <span>{track.subPrice}</span>
                </div>
                <p className="track-tagline">{track.tagline}</p>

                <ul className="track-list">
                  {track.features.map((feat) => (
                    <li key={feat}>
                      <span className="check-gold" aria-hidden="true">
                        ✦
                      </span>
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                <div className="track-actions">
                  <button
                    type="button"
                    className={`track-btn ${track.highlighted ? "is-gold" : ""}`}
                    onClick={() => concierge.selectTrack(track)}
                  >
                    Preview in 3D Concierge
                  </button>
                  <a
                    className="track-wa-direct"
                    href={getWhatsAppUrl(track.whatsappMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Message on WhatsApp ↗
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CHAPTER 04 — FINAL CONVERSION STAGE */}
      <section className="final-stage" id="chapter-launch">
        <div className="final-banner reveal-up">
          <div className="final-glow" aria-hidden="true" />
          <span className="chapter-kicker">CHAPTER 04 · YOUR MOVE</span>
          <h2>
            The Market Doesn’t Care Where You Start.
            <br />
            <span className="gold-gradient-text">
              Start With Structure Today.
            </span>
          </h2>
          <p>
            With consistency and discipline, you may earn profit—are you willing
            to put in the work? Open your Deriv account or chat directly with
            BURMONTE on WhatsApp now.
          </p>

          <div className="final-cta-pair">
            <MagneticButton
              className="btn-gold-shimmer"
              href={BURMONTE_CONFIG.derivAffiliateUrl}
              target="_blank"
              rel="nofollow sponsored noopener noreferrer"
            >
              <span>Create Your Deriv Account</span>
              <span aria-hidden="true">↗</span>
            </MagneticButton>

            <MagneticButton
              className="btn-emerald-wa"
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>Chat with BURMONTE on WhatsApp</span>
              <span aria-hidden="true">↗</span>
            </MagneticButton>
          </div>
        </div>
      </section>

      <TerrainTelemetryPopup
        progress={scrollProgress}
        dismissed={popupDismissed}
        onDismiss={() => setPopupDismissed(true)}
      />
    </>
  );
}

function StartPage() {
  return (
    <section className="interior-page">
      <div className="chapter-shell">
        <span className="chapter-kicker">FAST-TRACK ONBOARDING</span>
        <h1 className="interior-title">
          Open Deriv.{" "}
          <span className="gold-gradient-text">Connect With Mentors.</span>
        </h1>
        <p className="interior-lede">
          Two simple steps to get your Deriv trading environment ready and start
          building structured consistency with BURMONTE Blueprint Academy.
        </p>

        <div className="interior-cards-two">
          <article className="glass-panel">
            <span className="mono-chip">STEP 01 · BROKER SETUP</span>
            <h2>Create Your Deriv Account</h2>
            <p>
              Register via our official BURMONTE partner link, practise on a
              free Demo account, or select “Try Real Trading” and complete ID
              verification to unlock Deriv MT5 and Synthetic Indices.
            </p>
            <MagneticButton
              className="btn-gold-shimmer"
              href={BURMONTE_CONFIG.derivAffiliateUrl}
              target="_blank"
              rel="nofollow sponsored noopener noreferrer"
            >
              Create Your Deriv Account ↗
            </MagneticButton>
          </article>

          <article className="glass-panel">
            <span className="mono-chip">STEP 02 · WHATSAPP CONCIERGE</span>
            <h2>Match Your Blueprint Track</h2>
            <p>
              Message our Kingston team directly on WhatsApp to confirm your
              Deriv setup and pick Starter, Pro (USD 350), or Elite (JMD
              90,000 / ~USD 560).
            </p>
            <MagneticButton
              className="btn-emerald-wa"
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
            >
              Chat on WhatsApp ↗
            </MagneticButton>
          </article>
        </div>
      </div>
    </section>
  );
}

function AboutPage() {
  return (
    <section className="interior-page">
      <div className="chapter-shell">
        <span className="chapter-kicker">KINGSTON, JAMAICA · GLOBAL</span>
        <h1 className="interior-title">
          BURMONTE{" "}
          <span className="gold-gradient-text">× Blueprint Academy.</span>
        </h1>
        <p className="interior-lede">
          We exist for ambitious everyday learners building skill outside the
          9–5. Through disciplined market education, honest risk management, and
          hands-on Deriv mentorship, we replace guesswork with structure.
        </p>

        <div className="interior-cards-three">
          <article className="glass-panel">
            <span className="mono-chip">01 · EDUCATION FIRST</span>
            <h3>Real Skill Over Hype</h3>
            <p>
              No shortcuts. We teach chart structure, execution discipline, and
              journaling across Deriv Trader and Deriv MT5.
            </p>
          </article>
          <article className="glass-panel">
            <span className="mono-chip">02 · JAMAICA TO THE WORLD</span>
            <h3>Built for Practical Access</h3>
            <p>
              From Kingston banking guidance (NCB &amp; Scotiabank) to global
              online sessions, we meet learners where they are.
            </p>
          </article>
          <article className="glass-panel">
            <span className="mono-chip">03 · DIRECT SUPPORT</span>
            <h3>Live WhatsApp Concierge</h3>
            <p>
              Reach our team directly on WhatsApp at +1 (876) 809-0451 or email{" "}
              <a className="gold-link" href={`mailto:${BURMONTE_CONFIG.contactEmail}`}>
                {BURMONTE_CONFIG.contactEmail}
              </a>
              .
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}

function LegalPage() {
  return (
    <section className="interior-page">
      <div className="chapter-shell legal-shell">
        <span className="chapter-kicker">TRANSPARENCY &amp; DISCLOSURES</span>
        <h1 className="interior-title">
          Risk, Terms &amp;{" "}
          <span className="gold-gradient-text">Privacy.</span>
        </h1>

        <div className="glass-panel legal-stack">
          <section id="risk">
            <h3>Risk Notice</h3>
            <p>
              Trading CFDs and derivatives involves significant risk to capital
              and may not be suitable for every investor. BURMONTE Blueprint
              Academy provides trading education and mentorship—not personalized
              investment advice. Demo practice results do not predict live
              trading performance.
            </p>
          </section>
          <section id="affiliate">
            <h3>Affiliate Partnership</h3>
            <p>
              BURMONTE is an independent educational academy and Deriv affiliate
              partner. Opening a Deriv account through our links may generate an
              affiliate commission at no additional cost to you.
            </p>
          </section>
          <section id="privacy">
            <h3>Privacy &amp; Terms</h3>
            <p>
              Messages sent via WhatsApp or email are used strictly to assist
              with Deriv setup and academy enrolment. Never share passwords or
              payment credentials in chat.
            </p>
          </section>
        </div>
      </div>
    </section>
  );
}

export default function App() {
  const pathname = window.location.pathname.replace(/\/+$/, "") || "/";
  const concierge = useConciergeChat();
  const scrollProgressRef = useRef(0);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [dockVisible, setDockVisible] = useState(pathname !== "/");
  const spotlightRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const titles: Record<string, string> = {
      "/": "BURMONTE Blueprint Academy | Master Deriv Markets",
      "/start": "Start | BURMONTE Blueprint Academy",
      "/about": "About | BURMONTE Blueprint Academy",
      "/legal": "Legal & Disclosures | BURMONTE Blueprint Academy",
    };
    document.title = titles[pathname] ?? titles["/"];
  }, [pathname]);

  // Lenis Smooth Scrolling + GSAP ScrollTrigger Choreography
  useEffect(() => {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    let lenis: Lenis | null = null;
    let rafId = 0;

    if (!reduceMotion) {
      lenis = new Lenis({
        duration: 1.15,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
      });

      lenis.on("scroll", ScrollTrigger.update);

      const raf = (time: number) => {
        lenis?.raf(time);
        rafId = window.requestAnimationFrame(raf);
      };
      rafId = window.requestAnimationFrame(raf);
    }

    const handleScroll = () => {
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight,
      );
      const progress = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      scrollProgressRef.current = progress;
      setScrollProgress(progress);

      if (pathname === "/") {
        setDockVisible(window.scrollY > window.innerHeight * 0.62);
      } else {
        setDockVisible(true);
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);

    // GSAP Reveal Animations
    const ctx = gsap.context(() => {
      if (!reduceMotion) {
        gsap.from(".reveal-stagger > *", {
          y: 26,
          opacity: 0,
          duration: 0.85,
          stagger: 0.09,
          ease: "power3.out",
          clearProps: "transform",
        });

        gsap.utils.toArray<HTMLElement>(".reveal-up").forEach((el) => {
          gsap.from(el, {
            y: 34,
            opacity: 0,
            duration: 0.8,
            ease: "power3.out",
            clearProps: "transform",
            scrollTrigger: {
              trigger: el,
              start: "top 86%",
              once: true,
            },
          });
        });
      }
    });

    // Subtle ambient gold spotlight following cursor on desktop
    const handlePointer = (e: PointerEvent) => {
      if (spotlightRef.current) {
        spotlightRef.current.style.transform = `translate3d(${e.clientX - 240}px, ${e.clientY - 240}px, 0)`;
      }
    };
    window.addEventListener("pointermove", handlePointer, { passive: true });

    return () => {
      ctx.revert();
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
      window.removeEventListener("pointermove", handlePointer);
      if (rafId) window.cancelAnimationFrame(rafId);
      lenis?.destroy();
    };
  }, [pathname]);

  return (
    <div className="app-shell">
      <MarketTerrain3D scrollProgressRef={scrollProgressRef} />
      <div className="cursor-spotlight" ref={spotlightRef} aria-hidden="true" />

      <Navigation onOpenConcierge={() => concierge.setIsDockExpanded(true)} />

      <main className="main-stage">
        {pathname === "/start" ? (
          <StartPage />
        ) : pathname === "/about" ? (
          <AboutPage />
        ) : pathname === "/legal" ? (
          <LegalPage />
        ) : (
          <HomeExperience
            concierge={concierge}
            scrollProgress={scrollProgress}
          />
        )}
      </main>

      <Footer />
      <DockedPhone3D concierge={concierge} visible={dockVisible} />
    </div>
  );
}
