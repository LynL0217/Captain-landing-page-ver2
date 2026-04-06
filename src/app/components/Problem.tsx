import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";

const ease = [0.16, 1, 0.3, 1] as const;
const vp = { once: true, margin: "-80px" } as const;


export function Problem() {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [iframeHeight, setIframeHeight] = useState(860);

  useEffect(() => {
    function onMessage(e: MessageEvent) {
      if (e.data?.type === "iframeHeight" && typeof e.data.height === "number") {
        setIframeHeight(e.data.height);
      }
    }
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, []);

  return (
    <section style={{ padding: "20px 32px 60px" }}>
      {/* Proof line + scroll arrow */}
      <div style={{ textAlign: "center", paddingBottom: "20px" }}>
        <p style={{ color: "#8AAD66", fontSize: "13px", marginBottom: "16px" }}>
          Built for teams of 3–15 using AI agents every day.
        </p>
        <div
          style={{
            display: "inline-flex",
            flexDirection: "column",
            alignItems: "center",
            animation: "scrollBounce 2s ease-in-out infinite",
            opacity: 0.55,
          }}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
            <path d="M6 9l6 6 6-6" stroke="#076653" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      </div>

      <div style={{ position: "relative", zIndex: 2, maxWidth: "1100px", margin: "0 auto" }}>
        {/* Label */}
        <motion.p
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={vp}
          transition={{ duration: 0.6, ease }}
          className="mono-label"
          style={{ color: "#076653", marginBottom: "28px" }}
        >
          The Bottleneck Isn't Execution
        </motion.p>

        {/* Headline */}
        <motion.h2
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={vp}
          transition={{ duration: 0.65, ease, delay: 0.1 }}
          style={{
            color: "#076653",
            fontSize: "clamp(28px, 3vw, 44px)",
            fontWeight: 700,
            letterSpacing: "-0.03em",
            lineHeight: 1.1,
            maxWidth: "680px",
            marginBottom: "56px",
          }}
        >
          Your team spends more time
          <br />
          talking about work than doing it.
        </motion.h2>

        {/* 3D pie chart */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={vp}
          transition={{ duration: 0.7, ease, delay: 0.3 }}
        >
          <iframe
            ref={iframeRef}
            src="/coordination_tax_animated.html"
            style={{
              width: "100%",
              height: `${iframeHeight}px`,
              border: "none",
              display: "block",
              overflow: "hidden",
            }}
            scrolling="no"
          />
        </motion.div>
      </div>

      <style>{`
        @keyframes scrollBounce {
          0%, 100% { transform: translateY(0); opacity: 0.55; }
          50% { transform: translateY(7px); opacity: 0.85; }
        }
      `}</style>
    </section>
  );
}
