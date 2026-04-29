import { motion, AnimatePresence } from "framer-motion";

export default function CartPanel({ isOpen, onClose, cart, onRemove }) {
  const total = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            className="cart-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <motion.div
            className="cart-panel"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "tween", duration: 0.35, ease: "easeInOut" }}
          >
            <div className="cart-header">
              <span className="cart-title">YOUR CART</span>
              <button className="cart-close" onClick={onClose}>✕</button>
            </div>

            {cart.length === 0 ? (
              <div className="cart-empty">
                <div className="cart-empty-icon">🛒</div>
                <p style={{ fontSize: "0.8rem", letterSpacing: "0.2em" }}>YOUR CART IS EMPTY</p>
              </div>
            ) : (
              <>
                <div style={{ flex: 1 }}>
                  {cart.map((item, i) => (
                    <div className="cart-item" key={i}>
                      <div className="cart-item-img">{item.emoji || "👕"}</div>
                      <div>
                        <div className="cart-item-name">{item.name}</div>
                        <div className="cart-item-price">₹{item.price.toLocaleString()}</div>
                      </div>
                      <button className="cart-item-remove" onClick={() => onRemove(i)}>✕</button>
                    </div>
                  ))}
                </div>
                <div className="cart-footer">
                  <div className="cart-total">
                    <span>TOTAL</span>
                    <span>₹{total.toLocaleString()}</span>
                  </div>
                  <button className="checkout-btn">CHECKOUT</button>
                </div>
              </>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
