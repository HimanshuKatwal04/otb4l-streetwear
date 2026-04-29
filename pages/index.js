import { motion } from "framer-motion";
import Link from "next/link";
import Marquee from "../components/Marquee";
import { useEffect, useRef, useState } from "react";

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 40 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease: "easeOut" },
});

export default function Home() {
  const [graffiti, setGraffiti] = useState([]);
  const tags = ["OTB", "4L", "BLOCK", "REAL", "STREET", "NO CAP", "RAW"];

  // Graffiti tags appear on scroll
  useEffect(() => {
    const onScroll = () => {
      if (Math.random() > 0.7) {
        const tag = {
          id: Date.now(),
          text: tags[Math.floor(Math.random() * tags.length)],
          x: Math.random() * 80 + 10,
          y: Math.random() * 80 + 10,
        };
        setGraffiti((prev) => [...prev.slice(-5), tag]);
        setTimeout(() => setGraffiti((prev) => prev.filter((g) => g.id !== tag.id)), 2000);
      }
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* ── HERO ── */}
      <section className="hero">
        <div className="hero-bg" />
        <div className="hero-grid-lines" />

        {/* Floating graffiti tags */}
        {graffiti.map((g) => (
          <motion.span
            key={g.id}
            initial={{ opacity: 0, scale: 0.5, rotate: -15 }}
            animate={{ opacity: 0.15, scale: 1, rotate: Math.random() * 20 - 10 }}
            exit={{ opacity: 0 }}
            style={{
              position: "absolute",
              left: g.x + "%",
              top: g.y + "%",
              fontFamily: "'Bebas Neue', sans-serif",
              fontSize: "3rem",
              color: "var(--red)",
              pointerEvents: "none",
              zIndex: 1,
              userSelect: "none",
            }}
          >
            {g.text}
          </motion.span>
        ))}

        <motion.div className="hero-logo-wrap" {...fadeUp(0.1)}>
          <img src="/logo.png" alt="OTB4L" className="hero-logo vhs" />
        </motion.div>

        <motion.h1
          className="hero-title glitch-text"
          data-text="BUILT FROM THE STREETS"
          {...fadeUp(0.3)}
        >
          BUILT FROM<br /><span>THE STREETS</span>
        </motion.h1>

        <motion.p className="hero-sub" {...fadeUp(0.5)}>
          OTB4L — ON THIS BITCH 4L — SS 2026
        </motion.p>

        <motion.div className="hero-ctas" {...fadeUp(0.7)}>
          <Link href="/shop">
            <button className="btn-primary">SHOP NOW</button>
          </Link>
          <Link href="/drops">
            <button className="btn-outline">EXPLORE DROPS</button>
          </Link>
        </motion.div>

        <div className="hero-scroll-hint">
          <div className="scroll-line" />
          <span>SCROLL</span>
        </div>
      </section>

      {/* ── MARQUEE ── */}
      <Marquee />

      {/* ── FEATURED PRODUCTS ── */}
      <section>
        <motion.p
          className="section-label"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          New Arrivals
        </motion.p>
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          FRESH DROP
        </motion.h2>

        <div className="shop-grid">
          {[
            { name: "DAMN I HATE BEING SOBER TEE", price: 1799, img: "/images/image1.png", tag: "HOT" },
            { name: "TREAT HER RIGHT TEE", price: 1799, img: "/images/image6.jpg", tag: "NEW" },
            { name: "CROSSNATION FRONT TEE", price: 1899, img: "/images/image4.png", tag: "NEW" },
            { name: "GANG BANDANA BACK TEE", price: 1999, img: "/images/image3.png", tag: "LIMITED" },
          ].map((p, i) => (
            <motion.div
              key={i}
              className="product-card"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <div className="product-card-img">
                <img
                  src={p.img}
                  alt={p.name}
                  style={{ width: "100%", height: "100%", objectFit: "cover", transition: "transform 0.6s ease" }}
                />
                <div className="product-card-overlay">
                  <span style={{ fontFamily: "'Bebas Neue'", fontSize: "0.8rem", letterSpacing: "0.2em", color: "var(--white)" }}>
                    QUICK VIEW
                  </span>
                </div>
                {p.tag && <div className="sold-out-badge">{p.tag}</div>}
              </div>
              <div className="product-card-info">
                <div className="product-name">{p.name}</div>
                <div className="product-price">₹{p.price.toLocaleString()}</div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          style={{ textAlign: "center", marginTop: "48px" }}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <Link href="/shop">
            <button className="btn-outline">VIEW ALL PRODUCTS</button>
          </Link>
        </motion.div>
      </section>

      {/* ── BRAND STATEMENT ── */}
      <section style={{ background: "var(--charcoal)", borderTop: "1px solid var(--border)", borderBottom: "1px solid var(--border)" }}>
        <motion.div
          style={{ maxWidth: "800px", margin: "0 auto", textAlign: "center" }}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <p style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "clamp(1.5rem, 4vw, 3rem)", lineHeight: 1.3, letterSpacing: "0.05em", color: "var(--dim)" }}>
            "NOT MADE FOR EVERYONE.<br />
            <span style={{ color: "var(--white)" }}>MADE FOR THE ONES</span><br />
            <span style={{ color: "var(--red)" }}>WHO NEVER LEFT THE BLOCK."</span>
          </p>
        </motion.div>
      </section>

      {/* ── CROSSNATION COLLAB ── */}
      <section style={{
        position: "relative", overflow: "hidden",
        background: "var(--black)",
        borderTop: "1px solid var(--border)",
        borderBottom: "1px solid var(--border)",
        padding: "80px 48px",
      }}>
        {/* Bandana texture bg */}
        <div style={{
          position: "absolute", inset: 0,
          backgroundImage: "url('/bandana.jpg')",
          backgroundSize: "cover", backgroundPosition: "center",
          opacity: 0.05, filter: "grayscale(1)",
          pointerEvents: "none",
        }} />

        <motion.p
          className="section-label"
          style={{ textAlign: "center", position: "relative", zIndex: 1 }}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          Collaboration
        </motion.p>

        <motion.div
          style={{
            display: "flex", flexDirection: "column",
            alignItems: "center", gap: "32px",
            position: "relative", zIndex: 1,
          }}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div style={{
            display: "flex", alignItems: "center", gap: "32px",
            flexWrap: "wrap", justifyContent: "center",
          }}>
            <img src="/logo.png" alt="OTB4L" style={{ width: "100px", filter: "invert(1)", opacity: 0.9 }} />
            <span style={{
              fontFamily: "'Bebas Neue', sans-serif",
              fontSize: "2rem", color: "var(--dim)", letterSpacing: "0.2em",
            }}>×</span>
            <img src="/crossnation.jpg" alt="CrossNation" style={{ width: "260px", opacity: 0.9 }} />
          </div>

          <p style={{
            fontFamily: "'Barlow Condensed', sans-serif",
            fontSize: "0.8rem", letterSpacing: "0.3em",
            color: "var(--dim)", textAlign: "center", maxWidth: "400px",
          }}>
            TWO MOVEMENTS. ONE VISION. COMING SOON.
          </p>

          <button className="btn-outline" style={{ fontSize: "0.75rem" }}>
            STAY TUNED
          </button>
        </motion.div>
      </section>

      {/* ── UPCOMING DROP TEASER ── */}
      <section>
        <motion.p
          className="section-label"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          Limited Release
        </motion.p>
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          NEXT DROP
        </motion.h2>

        <motion.div
          style={{
            border: "1px solid var(--border)",
            padding: "48px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: "32px",
            background: "var(--charcoal)",
          }}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div>
            <div style={{ fontFamily: "'Bebas Neue'", fontSize: "2.5rem", letterSpacing: "0.05em" }}>
              DROP 001 — SHADOW COLLECTION
            </div>
            <div style={{ fontSize: "0.75rem", color: "var(--dim)", letterSpacing: "0.2em", marginTop: "8px" }}>
              ONLY 100 PIECES. NO RESTOCKS. EVER.
            </div>
          </div>
          <Link href="/drops">
            <button className="btn-primary">GET NOTIFIED</button>
          </Link>
        </motion.div>
      </section>
    </>
  );
}
