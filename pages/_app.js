import { useState, useEffect } from "react";
import { AnimatePresence } from "framer-motion";
import "../styles/globals.css";
import Cursor from "../components/Cursor";
import Loader from "../components/Loader";
import Nav from "../components/Nav";
import CartPanel from "../components/CartPanel";
import Footer from "../components/Footer";
import MusicPlayer from "../components/MusicPlayer";

export default function App({ Component, pageProps, router }) {
  const [loading, setLoading] = useState(true);
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);

  const addToCart = (item) => {
    setCart((prev) => [...prev, item]);
    setCartOpen(true);
  };

  const removeFromCart = (index) => {
    setCart((prev) => prev.filter((_, i) => i !== index));
  };

  // Hide loader after animation
  const handleLoaderDone = () => {
    setTimeout(() => setLoading(false), 300);
  };

  return (
    <>
      <Cursor />
      <div className="noise" />
      <div className="scanlines" />

      <AnimatePresence>
        {loading && <Loader onDone={handleLoaderDone} />}
      </AnimatePresence>

      {!loading && (
        <>
          <Nav cartCount={cart.length} onCartOpen={() => setCartOpen(true)} />
          <CartPanel
            isOpen={cartOpen}
            onClose={() => setCartOpen(false)}
            cart={cart}
            onRemove={removeFromCart}
          />
          <MusicPlayer src="/music/otb4l-track.mp3" />
          <Component {...pageProps} addToCart={addToCart} />
          <Footer />
        </>
      )}
    </>
  );
}
