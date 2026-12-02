import { useEffect, useState } from "react";
import { getWhatsAppUrl } from "../config";

interface QuickTopic {
  label: string;
  message: string;
}

const QUICK_TOPICS: QuickTopic[] = [
  {
    label: "Free Deriv demo account setup",
    message:
      "Hi Burmonte team! Can you guide me on opening and practising with a free Deriv demo account?",
  },
  {
    label: "Deriv MT5 & Deriv Trader lessons",
    message:
      "Hi Burmonte team! I want to learn how Deriv Trader, Deriv MT5, and Deriv Go work step by step.",
  },
  {
    label: "Risk management & starter study plan",
    message:
      "Hi Burmonte team! Please share your beginner risk management study guide and course details.",
  },
];

function WhatsAppIcon({ size = 16 }: { size?: number }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true">
      <path
        fill="currentColor"
        d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91S17.5 2 12.04 2zm5.82 14.13c-.24.69-1.42 1.32-1.97 1.4-.5.07-1.14.1-1.84-.12-.43-.14-.98-.32-1.69-.63-2.97-1.28-4.91-4.27-5.06-4.47-.15-.2-1.21-1.61-1.21-3.07 0-1.46.76-2.18 1.03-2.48.27-.3.59-.37.79-.37h.57c.18 0 .43-.07.67.51.24.59.84 2.04.91 2.19.07.15.12.32.02.52-.1.2-.15.32-.3.5-.15.17-.31.39-.44.52-.15.15-.3.31-.13.61.17.3.76 1.26 1.64 2.04 1.13 1.01 2.08 1.32 2.38 1.47.3.15.47.12.64-.07.17-.2.74-.86.94-1.16.2-.3.4-.25.67-.15.27.1 1.73.82 2.03.97.3.15.49.22.57.34.07.12.07.72-.17 1.41z"
      />
    </svg>
  );
}

export function WhatsAppWidget3D() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen]);

  return (
    <aside className="wa3d-dock" aria-label="WhatsApp educational support widget">
      <div className="wa3d-phone-perspective">
        {!isOpen ? (
          <button
            type="button"
            className="wa3d-phone-trigger"
            aria-expanded="false"
            aria-label="Open Burmonte WhatsApp chat inside 3D phone"
            onClick={() => setIsOpen(true)}
          >
            <div className="wa3d-phone-shadow" aria-hidden="true" />
            <div className="wa3d-phone-body is-collapsed">
              <div className="wa3d-phone-edge-right" aria-hidden="true" />
              <div className="wa3d-phone-edge-bottom" aria-hidden="true" />
              <div className="wa3d-phone-bezel">
                <div className="wa3d-phone-notch" aria-hidden="true" />
                <div className="wa3d-phone-glare" aria-hidden="true" />
                <div className="wa3d-phone-screen is-preview">
                  <div className="wa3d-preview-head">
                    <span className="wa3d-mini-avatar">B</span>
                    <div className="wa3d-preview-title">
                      <strong>Burmonte</strong>
                      <small>
                        <i className="wa3d-online-dot" /> WhatsApp
                      </small>
                    </div>
                  </div>
                  <div className="wa3d-preview-body">
                    <div className="wa3d-preview-bubble">
                      Deriv demo or study questions?
                    </div>
                    <div className="wa3d-preview-cta">
                      <WhatsAppIcon size={11} />
                      <span>Tap to chat</span>
                    </div>
                  </div>
                  <div className="wa3d-home-bar" aria-hidden="true" />
                </div>
              </div>
            </div>
          </button>
        ) : (
          <div
            className="wa3d-phone-body is-expanded"
            role="dialog"
            aria-label="Burmonte WhatsApp learning assistant"
          >
            <div className="wa3d-phone-edge-right" aria-hidden="true" />
            <div className="wa3d-phone-edge-bottom" aria-hidden="true" />
            <div className="wa3d-phone-bezel is-expanded">
              <div className="wa3d-phone-notch is-expanded" aria-hidden="true" />
              <div className="wa3d-phone-screen is-expanded">
                <div className="wa3d-status-bar" aria-hidden="true">
                  <span>9:41</span>
                  <span>WhatsApp</span>
                </div>

                <div className="wa3d-screen-head">
                  <div className="wa3d-drawer-identity">
                    <span className="wa3d-avatar" aria-hidden="true">
                      B
                    </span>
                    <div>
                      <strong>Burmonte Study Desk</strong>
                      <small>
                        <i className="wa3d-online-dot" /> Educational support
                      </small>
                    </div>
                  </div>
                  <button
                    type="button"
                    className="wa3d-close"
                    aria-label="Minimize 3D WhatsApp phone"
                    onClick={() => setIsOpen(false)}
                  >
                    ×
                  </button>
                </div>

                <div className="wa3d-screen-body">
                  <span className="wa3d-date-chip">TODAY</span>
                  <div className="wa3d-bubble">
                    <p>
                      Hello! Have questions about Deriv platforms, free demo
                      practice, or our curriculum? Choose a topic below to open
                      WhatsApp:
                    </p>
                    <span className="wa3d-bubble-meta">
                      Education only · No trade calls or outcome promises
                    </span>
                  </div>

                  <div className="wa3d-topics">
                    {QUICK_TOPICS.map((topic) => (
                      <a
                        key={topic.label}
                        className="wa3d-topic-link"
                        href={getWhatsAppUrl(topic.message)}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <span>{topic.label}</span>
                        <span aria-hidden="true">↗</span>
                      </a>
                    ))}
                  </div>
                </div>

                <div className="wa3d-screen-foot">
                  <a
                    className="wa3d-direct-btn"
                    href={getWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <WhatsAppIcon size={16} />
                    <span>Message on WhatsApp</span>
                  </a>
                  <div className="wa3d-home-bar is-dark" aria-hidden="true" />
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </aside>
  );
}
