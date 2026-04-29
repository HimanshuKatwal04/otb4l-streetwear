import { motion } from "framer-motion";
import Countdown from "../components/Countdown";
import Marquee from "../components/Marquee";
import { useState } from "react";

const DROPS = [
  {
    id: "001",
    name: "SHADOW COLLECTION",
    date: "2026-06-01T00:00:00",
    pieces: 100,
    status: "upcoming",
    desc: "All-black everything. Washed, distressed, and built for the night.",
  },
  {
    id: "002",
    name: "BLOOD MONEY CAPSULE",
    date: "2026-08-15T00:00:00",
    pieces: 50,
    status: "upcoming",
    desc: "Deep red and charcoal. Only 50 pieces. No restock. No exceptions.",
  },
  {
    id: "000",
    name: "GENESIS DROP",
    date: "2025-12-01T00:00:00",
    pieces: 75,
    status: "sold_out",
    desc: "Where it all started. The original OTB4L drop. Gone forever.",
  },
];

export default function Drops() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleNotify = (e) => {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
      setEmail("");
    }
  };

  return (
    <>
      <div style={{ paddingTop: "100px" }}>
        <Marquee />
      </div>

      <section>
        <motion.p
          className="section-label"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          Limited Releases
        </motion.p>
        <motion.h1
          className="section-title"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          DROPS
        </motion.h1>

        <div className="drops-grid">
          {DROPS.map((drop, i) => (
            <motion.div
              key={drop.id}
              className="drop-card"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
            >
              <div className="drop-number">{drop.id}</div>
              <div className="drop-label">
                {drop.status === "sold_out" ? "SOLD OUT" : "UPCOMING DROP"}
              </div>
              <div className="drop-name">{drop.name}</div>

              {drop.status === "upcoming" ? (
                <>
                  <Countdown targetDate={drop.date} />
                  <p style={{ fontSize: "0.8rem", color: "var(--dim)", lineHeight: 1.6, marginBottom: "24px" }}>
                    {drop.desc}
                  </p>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <span style={{ fontSize: "0.7rem", letterSpacing: "0.2em", color: "var(--red)" }}>
                      ONLY {drop.pieces} PIECES
                    </span>
                    <button className="btn-primary" style={{ fontSize: "0.75rem", padding: "10px 24px" }}>
                      NOTIFY ME
                    </button>
                  </div>
                </>
              ) : (
                <>
                  <p style={{ fontSize: "0.8rem", color: "var(--dim)", lineHeight: 1.6, marginBottom: "24px" }}>
                    {drop.desc}
                  </p>
                  <div style={{
                    display: "inline-block",
                    border: "1px solid var(--dim)",
                    padding: "8px 20px",
                    fontFamily: "'Bebas Neue', sans-serif",
                    fontSize: "0.8rem",
                    letterSpacing: "0.2em",
                    color: "var(--dim)",
                  }}>
                    SOLD OUT — GONE FOREVER
                  </div>
                </>
              )}
            </motion.div>
          ))}
        </div>

        {/* VIP Early Access */}
        <motion.div
          style={{
            marginTop: "80px",
            border: "1px solid var(--red)",
            padding: "48px",
            textAlign: "center",
            background: "var(--red-dim)",
          }}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <p className="section-label" style={{ textAlign: "center" }}>Exclusive Access</p>
          <h2 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "clamp(2rem, 5vw, 3.5rem)", letterSpacing: "0.05em", marginBottom: "16px" }}>
            VIP EARLY ACCESS
          </h2>
          <p style={{ fontSize: "0.85rem", color: "var(--dim)", maxWidth: "500px", margin: "0 auto 32px", lineHeight: 1.7 }}>
            Get first access to every drop before it goes public. No cap, no bots. Real ones only.
          </p>

          {submitted ? (
            <motion.p
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "1.2rem", color: "var(--red)", letterSpacing: "0.2em" }}
            >
              YOU'RE ON THE LIST. STAY READY. ✓
            </motion.p>
          ) : (
            <form onSubmit={handleNotify} style={{ display: "flex", gap: "0", maxWidth: "440px", margin: "0 auto" }}>
              <input
                type="email"
                placeholder="YOUR EMAIL"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                style={{
                  flex: 1, padding: "14px 20px",
                  background: "var(--black)", border: "1px solid var(--border)",
                  borderRight: "none", color: "var(--white)",
                  fontFamily: "'Bebas Neue', sans-serif",
                  fontSize: "0.85rem", letterSpacing: "0.2em",
                  outline: "none",
                }}
              />
              <button type="submit" className="btn-primary" style={{ padding: "14px 28px" }}>
                JOIN
              </button>
            </form>
          )}
        </motion.div>
      </section>
    </>
  );
}
