import { motion } from "motion/react";
import stepDescribe from "../../assets/step-describe.png";
import stepPlan from "../../assets/step-plan.png";
import stepExecute from "../../assets/step-execute.png";

const ease = [0.16, 1, 0.3, 1] as const;
const vp = { once: true, margin: "-80px" } as const;

const steps = [
  {
    number: "01",
    image: stepDescribe,
    title: "Describe what you need",
    description: "Type a task in plain language. No tickets, no subtasks. Just say what done looks like.",
  },
  {
    number: "02",
    image: stepPlan,
    title: "Captain builds the plan",
    description: "Captain generates a step-by-step workflow, assigning each step to the right AI agent or human — automatically.",
  },
  {
    number: "03",
    image: stepExecute,
    title: "Humans and AI execute together",
    description: "AI steps run automatically. Human steps land in their inbox with full context. Nothing is missed.",
  },
];

const cardDelays = [0.1, 0.25, 0.4];

export function HowItWorks() {
  return (
    <section
      id="how-it-works"
      style={{ padding: "80px 32px", maxWidth: "1100px", margin: "0 auto" }}
    >
      {/* Label */}
      <motion.p
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={vp}
        transition={{ duration: 0.6, ease }}
        className="mono-label"
        style={{ color: "#076653", marginBottom: "28px" }}
      >
        How Captain Works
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
          marginBottom: "72px",
        }}
      >
        One input. A complete plan.
        <br />
        Automatic execution.
      </motion.h2>

      {/* Cards — image pops out above card top */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(3, 1fr)",
        gap: "20px",
        alignItems: "end",
        paddingTop: "100px", // room for overflowing images
      }}>
        {steps.map((step, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={vp}
            transition={{ duration: 0.7, ease, delay: cardDelays[i] }}
            whileHover={{ y: -6, boxShadow: "0 24px 64px rgba(7,102,83,0.18)" }}
            style={{
              position: "relative",
              background: "rgba(255,255,255,0.5)",
              backdropFilter: "blur(16px)",
              WebkitBackdropFilter: "blur(16px)",
              border: "1px solid rgba(255,255,255,0.75)",
              borderRadius: "20px",
              overflow: "visible", // allow image to overflow above
              boxShadow: "0 8px 40px rgba(7,102,83,0.1)",
              cursor: "default",
              paddingTop: "100px", // space for the overflowing image inside
            }}
          >
            {/* Image — floats above the card */}
            <div style={{
              position: "absolute",
              top: "-90px",
              left: "50%",
              transform: "translateX(-50%)",
              width: "200px",
              height: "200px",
              display: "flex",
              alignItems: "flex-end",
              justifyContent: "center",
              pointerEvents: "none",
            }}>
              <img
                src={step.image}
                alt={step.title}
                style={{
                  width: "190px",
                  height: "190px",
                  objectFit: "contain",
                  display: "block",
                  filter: "drop-shadow(0 16px 32px rgba(7,102,83,0.22))",
                }}
              />
            </div>

            {/* Card text */}
            <div style={{ padding: "0 28px 32px" }}>
              <div style={{
                fontFamily: "'Space Mono', monospace",
                fontSize: "11px",
                fontWeight: 400,
                color: "rgba(138,173,102,0.6)",
                letterSpacing: "0.1em",
                marginBottom: "16px",
              }}>
                {step.number}
              </div>
              <h3 style={{
                color: "#076653",
                fontSize: "18px",
                fontWeight: 700,
                letterSpacing: "-0.02em",
                lineHeight: 1.3,
                marginBottom: "12px",
              }}>
                {step.title}
              </h3>
              <p style={{ color: "#0C342C", fontSize: "14px", lineHeight: 1.75, margin: 0 }}>
                {step.description}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
