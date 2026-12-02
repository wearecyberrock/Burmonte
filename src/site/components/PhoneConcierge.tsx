import { useCallback, useEffect, useRef, useState } from "react";
import {
  BURMONTE_CONFIG,
  getWhatsAppUrl,
  type BlueprintTrack,
} from "../config";

export interface ChatMessage {
  id: string;
  sender: "bot" | "user";
  text: string;
  time: string;
  ctaType?: "deriv" | "whatsapp" | "both";
  whatsappPrompt?: string;
}

export interface ConciergeController {
  messages: ChatMessage[];
  isTyping: boolean;
  isDockExpanded: boolean;
  setIsDockExpanded: (open: boolean) => void;
  sendQuickReply: (key: QuickReplyKey) => void;
  selectTrack: (track: BlueprintTrack) => void;
}

export type QuickReplyKey = "deriv" | "tracks" | "jamaica" | "mentor";

const INITIAL_MESSAGES: ChatMessage[] = [
  {
    id: "welcome-1",
    sender: "bot",
    text: "Hi, welcome to BURMONTE. Ready to set up your Deriv account and find your Blueprint track?",
    time: "Now",
  },
];

const QUICK_REPLIES: { key: QuickReplyKey; label: string }[] = [
  { key: "deriv", label: "Open Deriv Account" },
  { key: "tracks", label: "Blueprint Tracks" },
  { key: "jamaica", label: "Jamaica (MT5 / NCB)" },
  { key: "mentor", label: "Ask a Mentor" },
];

export function useConciergeChat(): ConciergeController {
  const [messages, setMessages] = useState<ChatMessage[]>(INITIAL_MESSAGES);
  const [isTyping, setIsTyping] = useState(false);
  const [isDockExpanded, setIsDockExpanded] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  const pushConversation = useCallback(
    (userText: string, botReply: Omit<ChatMessage, "id" | "sender" | "time">) => {
      const nowTime = "Now";
      setMessages((prev) => [
        ...prev.slice(-4),
        {
          id: `u-${Date.now()}`,
          sender: "user",
          text: userText,
          time: nowTime,
        },
      ]);
      setIsTyping(true);
      if (timerRef.current) window.clearTimeout(timerRef.current);
      timerRef.current = window.setTimeout(() => {
        setIsTyping(false);
        setMessages((prev) => [
          ...prev,
          {
            id: `b-${Date.now()}`,
            sender: "bot",
            time: nowTime,
            ...botReply,
          },
        ]);
      }, 360);
    },
    [],
  );

  const sendQuickReply = useCallback(
    (key: QuickReplyKey) => {
      if (key === "deriv") {
        pushConversation("How do I open my Deriv account?", {
          text: "Tap below to register via our official BURMONTE Deriv link, select 'Try Real Trading' or Demo, and complete quick ID verification to unlock MT5 & Synthetics.",
          ctaType: "both",
          whatsappPrompt:
            "Hi BURMONTE, I want step-by-step help setting up and verifying my Deriv account.",
        });
      } else if (key === "tracks") {
        pushConversation("Tell me about Blueprint Academy tracks.", {
          text: "We offer 3 paths: Starter (self-paced foundation), Pro (USD 350 · guided setups & community), and Elite (JMD 90,000 / ~USD 560 · 1-on-1 live coaching). Message us on WhatsApp to match your goal.",
          ctaType: "whatsapp",
          whatsappPrompt:
            "Hi BURMONTE, help me choose between Blueprint Starter, Pro (USD 350), and Elite (JMD 90,000).",
        });
      } else if (key === "jamaica") {
        pushConversation("Does this work in Jamaica with NCB?", {
          text: "Yes! Our Kingston team walks you through connecting Deriv, MetaTrader 5, and TradingView smoothly with Jamaican banking options like NCB & Scotiabank.",
          ctaType: "both",
          whatsappPrompt:
            "Hi BURMONTE, I'm in Jamaica and want help setting up Deriv + MT5 with local banking.",
        });
      } else {
        pushConversation("I want to speak with a BURMONTE mentor.", {
          text: "Our Kingston concierge desk is live on WhatsApp right now. Tap below and tell us your current experience level so we can guide your next step.",
          ctaType: "whatsapp",
          whatsappPrompt: BURMONTE_CONFIG.whatsappDefaultMessage,
        });
      }
    },
    [pushConversation],
  );

  const selectTrack = useCallback(
    (track: BlueprintTrack) => {
      setIsDockExpanded(true);
      pushConversation(`Interested in ${track.name} (${track.price})`, {
        text: `Great choice — ${track.name} (${track.price}) is built for ${track.subPrice.toLowerCase()}. Tap below to message our concierge directly on WhatsApp or open your Deriv account first.`,
        ctaType: "both",
        whatsappPrompt: track.whatsappMessage,
      });
    },
    [pushConversation],
  );

  return {
    messages,
    isTyping,
    isDockExpanded,
    setIsDockExpanded,
    sendQuickReply,
    selectTrack,
  };
}

function WhatsAppGlyph({ size = 15 }: { size?: number }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true">
      <path
        fill="currentColor"
        d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91S17.5 2 12.04 2zm5.82 14.13c-.24.69-1.42 1.32-1.97 1.4-.5.07-1.14.1-1.84-.12-.43-.14-.98-.32-1.69-.63-2.97-1.28-4.91-4.27-5.06-4.47-.15-.2-1.21-1.61-1.21-3.07 0-1.46.76-2.18 1.03-2.48.27-.3.59-.37.79-.37h.57c.18 0 .43-.07.67.51.24.59.84 2.04.91 2.19.07.15.12.32.02.52-.1.2-.15.32-.3.5-.15.17-.31.39-.44.52-.15.15-.3.31-.13.61.17.3.76 1.26 1.64 2.04 1.13 1.01 2.08 1.32 2.38 1.47.3.15.47.12.64-.07.17-.2.74-.86.94-1.16.2-.3.4-.25.67-.15.27.1 1.73.82 2.03.97.3.15.49.22.57.34.07.12.07.72-.17 1.41z"
      />
    </svg>
  );
}

interface ScreenContentProps {
  concierge: ConciergeController;
  onMinimize?: () => void;
  compact?: boolean;
}

function InteractiveWhatsAppScreen({
  concierge,
  onMinimize,
  compact = false,
}: ScreenContentProps) {
  const threadRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (threadRef.current) {
      threadRef.current.scrollTop = threadRef.current.scrollHeight;
    }
  }, [concierge.messages, concierge.isTyping]);

  return (
    <div className={`wa-screen ${compact ? "is-compact" : ""}`}>
      <div className="wa-status-bar" aria-hidden="true">
        <span>9:41</span>
        <span className="wa-status-right">5G · 100%</span>
      </div>

      <div className="wa-header">
        <div className="wa-header-left">
          <span className="wa-brand-avatar" aria-hidden="true">
            B
          </span>
          <div>
            <strong>BURMONTE Concierge</strong>
            <small>
              <i className="wa-live-dot" /> Online · Blueprint Academy
            </small>
          </div>
        </div>
        {onMinimize ? (
          <button
            type="button"
            className="wa-minimize-btn"
            aria-label="Minimize 3D WhatsApp phone"
            onClick={onMinimize}
          >
            ×
          </button>
        ) : (
          <a
            className="wa-call-chip"
            href={getWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Launch WhatsApp directly"
          >
            <WhatsAppGlyph size={14} />
          </a>
        )}
      </div>

      <div className="wa-thread" ref={threadRef}>
        <span className="wa-day-pill">TODAY · ENCRYPTED CONCIERGE</span>
        {concierge.messages.map((msg) => (
          <div
            key={msg.id}
            className={`wa-msg ${msg.sender === "user" ? "is-user" : "is-bot"}`}
          >
            <p>{msg.text}</p>
            {msg.ctaType && (
              <div className="wa-msg-actions">
                {(msg.ctaType === "deriv" || msg.ctaType === "both") && (
                  <a
                    className="wa-inline-cta is-deriv"
                    href={BURMONTE_CONFIG.derivAffiliateUrl}
                    target="_blank"
                    rel="nofollow sponsored noopener noreferrer"
                  >
                    Open Deriv Account ↗
                  </a>
                )}
                {(msg.ctaType === "whatsapp" || msg.ctaType === "both") && (
                  <a
                    className="wa-inline-cta is-wa"
                    href={getWhatsAppUrl(msg.whatsappPrompt)}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Continue on WhatsApp ↗
                  </a>
                )}
              </div>
            )}
            <span className="wa-time">{msg.time}</span>
          </div>
        ))}
        {concierge.isTyping && (
          <div className="wa-typing" aria-label="BURMONTE is typing">
            <span />
            <span />
            <span />
          </div>
        )}
      </div>

      <div className="wa-quick-replies">
        {QUICK_REPLIES.map((item) => (
          <button
            key={item.key}
            type="button"
            className="wa-chip"
            onClick={() => concierge.sendQuickReply(item.key)}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="wa-bottom-bar">
        <a
          className="wa-bar-btn is-deriv"
          href={BURMONTE_CONFIG.derivAffiliateUrl}
          target="_blank"
          rel="nofollow sponsored noopener noreferrer"
        >
          Deriv Setup ↗
        </a>
        <a
          className="wa-bar-btn is-wa"
          href={getWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
        >
          <WhatsAppGlyph size={14} />
          <span>WhatsApp</span>
        </a>
      </div>
      <div className="wa-home-indicator" aria-hidden="true" />
    </div>
  );
}

/**
 * Centerpiece 3D animated WhatsApp smartphone right inside the Hero stage,
 * with mouse-tilt parallax, orbital gold/cyan rings, and floating telemetry cards.
 */
export function HeroPhone3D({ concierge }: { concierge: ConciergeController }) {
  const stageRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ rx: 6, ry: -14 });

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = stageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rx: Number((-ny * 16 + 4).toFixed(2)),
      ry: Number((nx * 22 - 10).toFixed(2)),
    });
  };

  const handlePointerLeave = () => {
    setTilt({ rx: 6, ry: -14 });
  };

  return (
    <div
      className="hero-phone-stage"
      ref={stageRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      <div className="hero-orbit orbit-gold" aria-hidden="true" />
      <div className="hero-orbit orbit-cyan" aria-hidden="true" />
      <div className="hero-phone-glow" aria-hidden="true" />

      <div
        className="hero-phone-3d"
        style={{
          transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
        }}
      >
        <div className="phone-3d-edge-right" aria-hidden="true" />
        <div className="phone-3d-edge-left" aria-hidden="true" />
        <div className="phone-3d-bezel">
          <div className="phone-3d-island" aria-hidden="true" />
          <div className="phone-3d-glare" aria-hidden="true" />
          <InteractiveWhatsAppScreen concierge={concierge} />
        </div>
      </div>

      <div className="hero-hud-card hud-top">
        <span className="hud-dot is-deriv" />
        <div>
          <small>DERIV ECOSYSTEM</small>
          <b>MT5 · Trader · Synthetics</b>
        </div>
      </div>

      <div className="hero-hud-card hud-bottom">
        <span className="hud-dot is-gold" />
        <div>
          <small>LIVE CONCIERGE</small>
          <b>Tap inside the 3D phone</b>
        </div>
      </div>
    </div>
  );
}

/**
 * Scroll-choreographed persistent 3D floating phone docked in the bottom-right corner
 * once the user scrolls past the Hero, keeping WhatsApp & Deriv constantly 1 tap away.
 */
export function DockedPhone3D({
  concierge,
  visible,
}: {
  concierge: ConciergeController;
  visible: boolean;
}) {
  useEffect(() => {
    if (!concierge.isDockExpanded) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") concierge.setIsDockExpanded(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [concierge]);

  const showDock = visible || concierge.isDockExpanded;

  return (
    <aside
      className={`dock3d-wrap ${showDock ? "is-visible" : ""}`}
      aria-label="Persistent BURMONTE 3D WhatsApp and Deriv dock"
    >
      <div className="dock3d-perspective">
        {!concierge.isDockExpanded ? (
          <div className="dock3d-collapsed-stack">
            <button
              type="button"
              className="dock3d-phone-btn"
              aria-expanded="false"
              aria-label="Open BURMONTE 3D WhatsApp phone concierge"
              onClick={() => concierge.setIsDockExpanded(true)}
            >
              <div className="dock3d-shadow" aria-hidden="true" />
              <div className="dock3d-phone-mini">
                <div className="phone-3d-edge-right is-mini" aria-hidden="true" />
                <div className="dock3d-bezel-mini">
                  <div className="dock3d-notch-mini" aria-hidden="true" />
                  <div className="dock3d-screen-mini">
                    <div className="dock3d-mini-head">
                      <span className="dock3d-mini-avatar">B</span>
                      <div>
                        <strong>BURMONTE</strong>
                        <small>
                          <i className="wa-live-dot" /> Live
                        </small>
                      </div>
                    </div>
                    <div className="dock3d-mini-body">
                      <span className="dock3d-mini-bubble">
                        Deriv &amp; Blueprint help?
                      </span>
                      <span className="dock3d-mini-cta">
                        <WhatsAppGlyph size={10} /> Chat Now
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </button>

            <a
              className="dock3d-deriv-pill"
              href={BURMONTE_CONFIG.derivAffiliateUrl}
              target="_blank"
              rel="nofollow sponsored noopener noreferrer"
            >
              <span className="deriv-spark" aria-hidden="true" />
              <span>Open Deriv</span>
              <span aria-hidden="true">↗</span>
            </a>
          </div>
        ) : (
          <div
            className="dock3d-phone-expanded"
            role="dialog"
            aria-label="BURMONTE WhatsApp Concierge Phone"
          >
            <div className="phone-3d-edge-right" aria-hidden="true" />
            <div className="phone-3d-bezel is-dock-expanded">
              <div className="phone-3d-island" aria-hidden="true" />
              <InteractiveWhatsAppScreen
                concierge={concierge}
                compact
                onMinimize={() => concierge.setIsDockExpanded(false)}
              />
            </div>
          </div>
        )}
      </div>
    </aside>
  );
}
