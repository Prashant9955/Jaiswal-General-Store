import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import { useLang } from "../context/LangContext";
import toast from "react-hot-toast";
import "./CartPage.css";

const CartPage = () => {
  const { cartItems, addToCart, removeFromCart, deleteFromCart, clearCart, totalItems, totalPrice } = useCart();
  const { user }    = useAuth();
  const { t }       = useLang();
  const navigate    = useNavigate();
  const c           = t.cart;

  const handleCheckout = () => {
    if (!user) { toast.error(t.auth.loginTitle); navigate("/login"); return; }
    navigate("/checkout");
  };

  if (cartItems.length === 0) {
    return (
      <div className="page container">
        <div className="empty-state">
          <div className="empty-icon">🛍</div>
          <h3>{c.emptyTitle}</h3>
          <p>{c.emptySub}</p>
          <Link to="/products" className="btn btn-primary">{c.browseProducts}</Link>
        </div>
      </div>
    );
  }

  const deliveryFee = totalPrice >= 499 ? 0 : 49;
  const finalTotal  = totalPrice + deliveryFee;

  return (
    <div className="cart-page page container">
      <div className="page-header">
        <h1>{c.title} <span style={{color:"#4ade80"}}>({totalItems} {c.items})</span></h1>
      </div>

      <div className="cart-layout">
        <div className="cart-items">
          <div className="cart-items__header">
            <span className="cart-items__count">{cartItems.length} {c.products}</span>
            <button onClick={() => { clearCart(); toast.success(c.cartCleared); }} className="btn btn-danger btn-sm">
              {c.clearAll}
            </button>
          </div>

          {cartItems.map((item) => (
            <div key={item._id} className="cart-item glass">
              <img src={item.image} alt={item.name} className="cart-item__img"
                onError={(e) => (e.target.src = "https://images.unsplash.com/photo-1542838132-92c53300491e?w=200")}
              />
              <div className="cart-item__info">
                <h3 className="cart-item__name">{item.name}</h3>
                <span className="badge badge-muted">{t.home.catNames[item.category] || item.category}</span>
              </div>
              <div className="cart-item__qty">
                <button onClick={() => removeFromCart(item._id)} className="qty-btn">−</button>
                <span className="qty-num">{item.qty}</span>
                <button onClick={() => addToCart(item)} className="qty-btn">+</button>
              </div>
              <div className="cart-item__subtotal">
                <span className="subtotal-price">₹{(item.price * item.qty).toFixed(0)}</span>
                <span className="subtotal-unit">₹{item.price}/{item.unit}</span>
              </div>
              <button onClick={() => deleteFromCart(item._id)} className="cart-item__remove" title="Remove">✕</button>
            </div>
          ))}
        </div>

        <div className="cart-summary glass">
          <h3 className="cart-summary__title">{c.orderSummary}</h3>
          <div className="summary-rows">
            <div className="summary-row">
              <span>{c.subtotal} ({totalItems} {c.items})</span>
              <span>₹{totalPrice.toFixed(0)}</span>
            </div>
            <div className="summary-row">
              <span>{c.delivery}</span>
              <span className={deliveryFee === 0 ? "text-green" : ""}>
                {deliveryFee === 0 ? c.freeDelivery : `₹${deliveryFee}`}
              </span>
            </div>
            {totalPrice < 499 && (
              <p className="summary-free-note">
                {c.addMore}{(499 - totalPrice).toFixed(0)} {c.freeNote}
              </p>
            )}
          </div>
          <div className="summary-divider" />
          <div className="summary-total">
            <span>{c.total}</span>
            <span className="total-amount">₹{finalTotal.toFixed(0)}</span>
          </div>
          <button onClick={handleCheckout} className="btn btn-primary btn-lg summary-btn">{c.checkout}</button>
          <Link to="/products" className="btn btn-ghost btn-sm summary-continue">{c.continueShopping}</Link>
        </div>
      </div>
    </div>
  );
};

export default CartPage;
