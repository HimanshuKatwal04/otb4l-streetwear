import { motion } from "framer-motion";
import { useState } from "react";
import Marquee from "../components/Marquee";

const PRODUCTS = [
  {
    id: 1,
    name: "DAMN I HATE BEING SOBER TEE",
    price: 1799,
    img: "/images/image1.png",
    hoverImg: "/images/image2.png",
    tag: "HOT",
    desc: "All-over skull print. Heavyweight cotton. Statement piece.",
    color: "#0a1a00",
  },
  {
    id: 2,
    name: "GANG BANDANA BACK TEE",
    price: 1999,
    img: "/images/image3.png",
    hoverImg: "/images/image3.png",
    tag: "LIMITED",
    desc: "GANG on chest. Full bandana back print. The CrossNation collab.",
    color: "#0a0a0a",
  },
  {
    id: 3,
    name: "CROSSNATION FRONT TEE",
    price: 1899,
    img: "/images/image4.png",
    hoverImg: "/images/image4.png",
    tag: "NEW",
    desc: "Gothic Crossnation chest print. OTB4L co-branded. Rated R.",
    color: "#0a0a0a",
  },
  {
    id: 4,
    name: "TREAT HER RIGHT TEE",
    price: 1799,
    img: "/images/image6.jpg",
    hoverImg: "/images/image5.png",
    tag: "NEW",
    desc: "Sketch art graphic. Oversized fit. OTB4L sleeve logo.",
    color: "#f0f0f0",
  },
  {
    id: 5,
    name: "OTB CARGO PANTS",
    price: 4299,
    img: null,
    hoverImg: null,
    tag: "LIMITED",
    desc: "Multi-pocket cargo. Relaxed fit. Woven OTB4L label.",
    color: "#111",
  },
  {
    id: 6,
    name: "SHADOW HOODIE",
    price: 3999,
    img: null,
    hoverImg: null,
    tag: "SOLD OUT",
    desc: "Washed black. Distressed print. Ultra-limited run.",
    color: "#111",
  },
];

const FILTERS = ["ALL", "NEW", "HOT", "LIMITED", "SOLD OUT"];

export default function Shop({ addToCart }) {
  const [filter, setFilter] = useState("ALL");
  const [added, setAdded] = useState(null);
  const [hovered, setHovered] = useState(null);

  const filtered = filter === "ALL" ? PRODUCTS : PRODUCTS.filter((p) => p.tag === filter);

  const handleAdd = (product) => {
    if (product.tag === "SOLD OUT") return;
    addToCart({ name: product.name, price: product.price, emoji: "👕" });
    setAdded(product.id);
    setTimeout(() => setAdded(null), 1200);
  };

  return (
    <>
      <div style={{ paddingTop: "100px" }}>
        <Marquee />
      </div>

      <section>
        <motion.p className="section-label" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          OTB4L Store
        </motion.p>
        <motion.h1
          className="section-title"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          SHOP ALL
        </motion.h1>

        {/* Filters */}
        <div style={{ display: "flex", gap: "8px", marginBottom: "48px", flexWrap: "wrap" }}>
          {FILTERS.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              style={{
                fontFamily: "'Bebas Neue', sans-serif",
                fontSize: "0.8rem", letterSpacing: "0.2em",
                padding: "8px 20px", background: filter === f ? "var(--red)" : "transparent",
                border: "1px solid",
                borderColor: filter === f ? "var(--red)" : "var(--border)",
                color: filter === f ? "var(--white)" : "var(--dim)",
                cursor: "none", transition: "all 0.2s",
              }}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="shop-grid">
          {filtered.map((p, i) => (
            <motion.div
              key={p.id}
              className="product-card"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: i * 0.07 }}
              layout
              onMouseEnter={() => setHovered(p.id)}
              onMouseLeave={() => setHovered(null)}
            >
              <div className="product-card-img">
                {p.img ? (
                  <>
                    {/* Primary image */}
                    <img
                      src={p.img}
                      alt={p.name}
                      style={{
                        width: "100%", height: "100%",
                        objectFit: "cover",
                        position: "absolute", inset: 0,
                        transition: "opacity 0.4s ease",
                        opacity: hovered === p.id && p.hoverImg !== p.img ? 0 : 1,
                        filter: p.tag === "SOLD OUT" ? "grayscale(1) brightness(0.4)" : "none",
                      }}
                    />
                    {/* Hover image */}
                    {p.hoverImg && p.hoverImg !== p.img && (
                      <img
                        src={p.hoverImg}
                        alt={p.name + " detail"}
                        style={{
                          width: "100%", height: "100%",
                          objectFit: "cover",
                          position: "absolute", inset: 0,
                          transition: "opacity 0.4s ease",
                          opacity: hovered === p.id ? 1 : 0,
                        }}
                      />
                    )}
                  </>
                ) : (
                  <div style={{
                    width: "100%", height: "100%",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    background: p.color || "#111", fontSize: "4rem",
                    filter: p.tag === "SOLD OUT" ? "grayscale(1) brightness(0.4)" : "none",
                  }}>
                    👕
                  </div>
                )}

                <div className="product-card-overlay">
                  <span style={{ fontFamily: "'Bebas Neue'", fontSize: "0.75rem", letterSpacing: "0.15em", color: "var(--white)", lineHeight: 1.5 }}>
                    {p.desc}
                  </span>
                </div>

                {p.tag && (
                  <div className="sold-out-badge" style={{
                    borderColor: p.tag === "SOLD OUT" ? "var(--dim)" : "var(--red)",
                    color: p.tag === "SOLD OUT" ? "var(--dim)" : "var(--red)",
                  }}>
                    {p.tag}
                  </div>
                )}
              </div>

              <div className="product-card-info">
                <div className="product-name">{p.name}</div>
                <div className="product-price">₹{p.price.toLocaleString()}</div>
                <button
                  className="product-add"
                  onClick={() => handleAdd(p)}
                  disabled={p.tag === "SOLD OUT"}
                  style={{
                    background: p.tag === "SOLD OUT" ? "#222" : added === p.id ? "#1a7a1a" : "var(--red)",
                    color: p.tag === "SOLD OUT" ? "var(--dim)" : "var(--white)",
                  }}
                >
                  {p.tag === "SOLD OUT" ? "SOLD OUT" : added === p.id ? "ADDED ✓" : "ADD TO CART"}
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </>
  );
}
