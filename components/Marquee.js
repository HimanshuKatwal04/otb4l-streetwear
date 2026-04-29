export default function Marquee() {
  const items = [
    { text: "OTB4L", red: false },
    { text: "★", red: true },
    { text: "ON THIS BITCH 4L", red: false },
    { text: "★", red: true },
    { text: "LIMITED DROPS", red: false },
    { text: "★", red: true },
    { text: "STREETWEAR", red: false },
    { text: "★", red: true },
    { text: "SS 2026", red: false },
    { text: "★", red: true },
    { text: "OTB4L", red: false },
    { text: "★", red: true },
    { text: "ON THIS BITCH 4L", red: false },
    { text: "★", red: true },
    { text: "LIMITED DROPS", red: false },
    { text: "★", red: true },
    { text: "STREETWEAR", red: false },
    { text: "★", red: true },
    { text: "SS 2026", red: false },
    { text: "★", red: true },
  ];

  return (
    <div className="marquee-wrap">
      <div className="marquee-track">
        {items.map((item, i) => (
          <span key={i} className={item.red ? "red" : ""}>{item.text}</span>
        ))}
        {items.map((item, i) => (
          <span key={"b" + i} className={item.red ? "red" : ""}>{item.text}</span>
        ))}
      </div>
    </div>
  );
}
