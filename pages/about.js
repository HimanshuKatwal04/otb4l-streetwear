import { motion } from "framer-motion";
import Marquee from "../components/Marquee";

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.7, delay },
});

export default function About() {
  return (
    <>
      <div style={{ paddingTop: "100px" }}>
        <Marquee />
      </div>

      <section>
        <motion.p className="section-label" {...fadeUp()}>Our Story</motion.p>
        <motion.h1 className="section-title" {...fadeUp(0.1)}>
          BORN FROM<br />THE BLOCK
        </motion.h1>

        <div className="about-inner">
          <div className="about-text">
            <motion.p {...fadeUp(0.2)}>
              <strong>OTB4L wasn't built in a boardroom.</strong> It was built on corners, in basements, on the backs of people who had nothing but their culture and their grind.
            </motion.p>
            <motion.p {...fadeUp(0.3)}>
              We started with one hoodie, one screen, and one rule: <strong>make it real or don't make it at all.</strong> No investors. No co-signs. No compromise.
            </motion.p>
            <motion.p {...fadeUp(0.4)}>
              Every piece we drop is a statement. A middle finger to fast fashion. A love letter to the streets that raised us. <strong>On This Bitch — 4L</strong> isn't just a name. It's a vow.
            </motion.p>
            <motion.p {...fadeUp(0.5)}>
              We don't do restocks. We don't do sales. When it's gone, it's gone. Because <strong>real things are rare.</strong>
            </motion.p>

            <motion.div className="about-stat-row" {...fadeUp(0.6)}>
              <div>
                <div className="about-stat-num">100</div>
                <div className="about-stat-label">Max pieces per drop</div>
              </div>
              <div>
                <div className="about-stat-num">0</div>
                <div className="about-stat-label">Restocks. Ever.</div>
              </div>
              <div>
                <div className="about-stat-num">4L</div>
                <div className="about-stat-label">For Life</div>
              </div>
            </motion.div>
          </div>

          <motion.div
            className="about-img-wrap"
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <img
              src="/bandana.jpg"
              alt="Hustle Dedication Family Over Everything Patience"
              style={{ width: "100%", display: "block", filter: "brightness(0.85) contrast(1.1)" }}
            />
          </motion.div>
        </div>
      </section>

      {/* Manifesto */}
      <section style={{
        position: "relative",
        borderTop: "1px solid var(--border)",
        borderBottom: "1px solid var(--border)",
        overflow: "hidden",
      }}>
        {/* Bandana texture background */}
        <div style={{
          position: "absolute", inset: 0,
          backgroundImage: "url('/bandana.jpg')",
          backgroundSize: "cover", backgroundPosition: "center",
          opacity: 0.06,
          filter: "grayscale(1)",
        }} />
        <motion.div
          style={{ maxWidth: "700px" }}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <p className="section-label">Manifesto</p>
          <div style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "clamp(1.1rem, 2.5vw, 1.5rem)", lineHeight: 1.8, color: "var(--dim)", fontStyle: "italic" }}>
            {[
              "We don't follow trends — we bury them.",
              "We don't dress for approval — we dress for ourselves.",
              "The block made us. The block keeps us.",
              "Every stitch is a story. Every drop is a chapter.",
              "OTB4L. On This Bitch. 4L.",
            ].map((line, i) => (
              <motion.p
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                style={{ marginBottom: "12px" }}
              >
                {i === 4 ? <strong style={{ color: "var(--white)", fontStyle: "normal" }}>{line}</strong> : line}
              </motion.p>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Values */}
      <section>
        <motion.p className="section-label" {...fadeUp()}>What We Stand For</motion.p>
        <motion.h2 className="section-title" {...fadeUp(0.1)}>THE CODE</motion.h2>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))", gap: "2px" }}>
          {[
            { icon: "🔥", title: "AUTHENTICITY", text: "No fake hype. No manufactured clout. Everything we make is real." },
            { icon: "⛓️", title: "LOYALTY", text: "4L means forever. We ride for the culture, always." },
            { icon: "🏚️", title: "ROOTS", text: "We never forget where we came from. The block is home." },
            { icon: "💀", title: "SCARCITY", text: "Limited runs. No restocks. Own a piece of history or miss it." },
          ].map((v, i) => (
            <motion.div
              key={i}
              style={{ background: "var(--charcoal)", padding: "40px", border: "1px solid var(--border)" }}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ borderColor: "var(--red)" }}
            >
              <div style={{ fontSize: "2rem", marginBottom: "16px" }}>{v.icon}</div>
              <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "1.3rem", letterSpacing: "0.1em", marginBottom: "12px" }}>
                {v.title}
              </div>
              <p style={{ fontSize: "0.85rem", color: "var(--dim)", lineHeight: 1.7 }}>{v.text}</p>
            </motion.div>
          ))}
        </div>
      </section>
    </>
  );
}
