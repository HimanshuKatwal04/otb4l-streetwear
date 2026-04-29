import Link from "next/link";
import { motion } from "framer-motion";

export default function Nav({ cartCount, onCartOpen }) {
  return (
    <motion.nav
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.2 }}
    >
      <Link href="/">
        <img src="/logo.png" alt="OTB4L" className="nav-logo" />
      </Link>

      <ul className="nav-links">
        <li><Link href="/">Home</Link></li>
        <li><Link href="/shop">Shop</Link></li>
        <li><Link href="/drops">Drops</Link></li>
        <li><Link href="/about">About</Link></li>
      </ul>

      <div className="nav-right">
        <button className="cart-btn" onClick={onCartOpen}>
          CART
          {cartCount > 0 && <span className="cart-count">{cartCount}</span>}
        </button>
      </div>
    </motion.nav>
  );
}
