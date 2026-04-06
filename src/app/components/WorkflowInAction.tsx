import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import projectDemo from "../../assets/project-demo.mov";
import newProjectDemo from "../../assets/new-project-demo.mov";

const ease = [0.16, 1, 0.3, 1] as const;
const vp = { once: true, margin: "-60px" } as const;

const videos = [
  { src: newProjectDemo, label: "Create Project" },
  { src: projectDemo,    label: "Project Detail" },
];

export function WorkflowInAction() {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);

  function go(next: number) {
    setDirection(next > index ? 1 : -1);
    setIndex(next);
  }

  return (
    <section
      id="workflow"
      style={{ position: "relative", overflow: "hidden", padding: "80px 32px 80px" }}
    >
      <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
        {/* Label */}
        <motion.p
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={vp}
          transition={{ duration: 0.6, ease }}
          className="mono-label"
          style={{ color: "#076653", marginBottom: "28px" }}
        >
          See It In Action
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
            maxWidth: "620px",
            marginBottom: "56px",
          }}
        >
          One input. A complete plan.
          <br />
          Automatic execution.
        </motion.h2>

        {/* Carousel */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={vp}
          transition={{ duration: 0.7, ease, delay: 0.2 }}
          style={{ position: "relative" }}
        >
          {/* Video frame */}
          <div
            style={{
              position: "relative",
              borderRadius: "24px",
              overflow: "hidden",
              boxShadow: "0 16px 64px rgba(7,102,83,0.2)",
              border: "1px solid rgba(255,255,255,0.7)",
              aspectRatio: "16/9",
            }}
          >
            <AnimatePresence mode="wait" custom={direction}>
              <motion.video
                key={index}
                src={videos[index].src}
                autoPlay
                loop
                muted
                playsInline
                custom={direction}
                initial={{ opacity: 0, x: direction * 60 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: direction * -60 }}
                transition={{ duration: 0.45, ease }}
                style={{ width: "100%", height: "100%", display: "block", objectFit: "cover", position: "absolute", inset: 0 }}
              />
            </AnimatePresence>
          </div>

          {/* Controls row */}
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: "24px" }}>
            {/* Dot indicators */}
            <div style={{ display: "flex", gap: "8px" }}>
              {videos.map((v, i) => (
                <button
                  key={i}
                  onClick={() => go(i)}
                  style={{
                    width: i === index ? "28px" : "8px",
                    height: "8px",
                    borderRadius: "4px",
                    background: i === index ? "#076653" : "rgba(7,102,83,0.25)",
                    border: "none",
                    padding: 0,
                    cursor: "pointer",
                    transition: "all 0.3s ease",
                  }}
                />
              ))}
            </div>

            {/* Label */}
            <AnimatePresence mode="wait">
              <motion.span
                key={index}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.25, ease }}
                style={{
                  fontFamily: "'Space Mono', monospace",
                  fontSize: "11px",
                  color: "rgba(7,102,83,0.55)",
                  letterSpacing: "0.08em",
                }}
              >
                {index + 1} / {videos.length} — {videos[index].label}
              </motion.span>
            </AnimatePresence>

            {/* Arrow buttons */}
            <div style={{ display: "flex", gap: "10px" }}>
              <button
                onClick={() => go((index - 1 + videos.length) % videos.length)}
                style={{
                  width: "40px",
                  height: "40px",
                  borderRadius: "50%",
                  background: "rgba(255,255,255,0.7)",
                  backdropFilter: "blur(12px)",
                  WebkitBackdropFilter: "blur(12px)",
                  border: "1px solid rgba(255,255,255,0.8)",
                  boxShadow: "0 2px 12px rgba(7,102,83,0.1)",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  transition: "box-shadow 0.2s ease, transform 0.2s ease",
                }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.transform = "scale(1.08)"; (e.currentTarget as HTMLElement).style.boxShadow = "0 6px 20px rgba(7,102,83,0.18)"; }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.transform = "scale(1)"; (e.currentTarget as HTMLElement).style.boxShadow = "0 2px 12px rgba(7,102,83,0.1)"; }}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                  <path d="M15 18l-6-6 6-6" stroke="#076653" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
              <button
                onClick={() => go((index + 1) % videos.length)}
                style={{
                  width: "40px",
                  height: "40px",
                  borderRadius: "50%",
                  background: "#076653",
                  border: "none",
                  boxShadow: "0 2px 12px rgba(7,102,83,0.3)",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  transition: "box-shadow 0.2s ease, transform 0.2s ease",
                }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.transform = "scale(1.08)"; (e.currentTarget as HTMLElement).style.boxShadow = "0 6px 20px rgba(7,102,83,0.4)"; }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.transform = "scale(1)"; (e.currentTarget as HTMLElement).style.boxShadow = "0 2px 12px rgba(7,102,83,0.3)"; }}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                  <path d="M9 18l6-6-6-6" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
