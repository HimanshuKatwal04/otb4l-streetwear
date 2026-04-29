import Link from "next/link";

export default function Footer() {
  return (
    <footer>
      <div className="footer-top">
        <img src="/logo.png" alt="OTB4L" className="footer-logo" />
        <div className="footer-links">
          <div className="footer-col">
            <h4>Navigate</h4>
            <Link href="/">Home</Link>
            <Link href="/shop">Shop</Link>
            <Link href="/drops">Drops</Link>
            <Link href="/about">About</Link>
          </div>
          <div className="footer-col">
            <h4>Info</h4>
            <a href="#">Sizing Guide</a>
            <a href="#">Shipping</a>
            <a href="#">Returns</a>
            <a href="#">FAQ</a>
          </div>
          <div className="footer-col">
            <h4>Connect</h4>
            <a href="#">Instagram</a>
            <a href="#">Twitter / X</a>
            <a href="#">TikTok</a>
            <a href="#">Discord</a>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <span className="footer-copy">© 2026 OTB4L. ALL RIGHTS RESERVED.</span>
        <span className="footer-tagline">ON THIS BITCH — 4L</span>
      </div>
    </footer>
  );
}
