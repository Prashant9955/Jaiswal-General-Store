import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useLang } from "../context/LangContext";
import { placeOrder } from "../utils/api";
import toast from "react-hot-toast";
import "./CheckoutPage.css";

const CheckoutPage = () => {
  const { cartItems, totalPrice, clearCart } = useCart();
  const { t }   = useLang();
  const ck      = t.checkout;
  const navigate = useNavigate();

  const [form, setForm]       = useState({ street:"", city:"", pincode:"", phone:"" });
  const [loading, setLoading] = useState(false);
  const [error, setError]     = useState("");

  const deliveryFee = totalPrice >= 499 ? 0 : 49;
  const finalTotal  = totalPrice + deliveryFee;

  const handleChange = (e) => setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    if (cartItems.length === 0) { toast.error(ck.emptyCart); return; }
    setLoading(true);
    try {
      await placeOrder({
        items: cartItems.map((item) => ({
          product: item._id, name: item.name, image: item.image,
          price: item.price, quantity: item.qty,
        })),
        shippingAddress: form,
        totalAmount: finalTotal,
      });
      clearCart();
      toast.success(ck.orderSuccess);
      navigate("/orders");
    } catch (err) {
      setError(err.response?.data?.message || "Failed to place order.");
    } finally {
      setLoading(false);
    }
  };

  if (cartItems.length === 0) { navigate("/cart"); return null; }

  return (
    <div className="checkout-page page container">
      <div className="page-header"><h1>{ck.title}</h1></div>

      <div className="checkout-layout">
        <div className="checkout-form-section">
          <h2 className="checkout-section-title">{ck.shippingAddress}</h2>
          {error && <div className="alert-error">{error}</div>}

          <form onSubmit={handleSubmit} className="checkout-form glass">
            <div className="form-row">
              <div className="form-group">
                <label className="form-label">{ck.street}</label>
                <input name="street" className="input" placeholder={ck.streetPlaceholder} value={form.street} onChange={handleChange} required />
              </div>
            </div>
            <div className="form-row form-row--2">
              <div className="form-group">
                <label className="form-label">{ck.city}</label>
                <input name="city" className="input" placeholder={ck.cityPlaceholder} value={form.city} onChange={handleChange} required />
              </div>
              <div className="form-group">
                <label className="form-label">{ck.pincode}</label>
                <input name="pincode" className="input" placeholder={ck.pincodePlaceholder} value={form.pincode} onChange={handleChange} required maxLength={6} />
              </div>
            </div>
            <div className="form-group">
              <label className="form-label">{ck.phone}</label>
              <input name="phone" className="input" placeholder={ck.phonePlaceholder} value={form.phone} onChange={handleChange} required />
            </div>

            <div className="checkout-payment">
              <h3 className="checkout-section-title" style={{fontSize:"1rem",marginBottom:"0.75rem"}}>{ck.paymentMethod}</h3>
              <div className="payment-option payment-option--active">
                <span className="payment-icon">💵</span>
                <div>
                  <strong>{ck.cod}</strong>
                  <p>{ck.codSub}</p>
                </div>
                <span className="payment-check">✓</span>
              </div>
            </div>

            <button type="submit" className="btn btn-primary btn-lg checkout-submit" disabled={loading}>
              {loading ? <><span className="btn-spinner"/>{ck.placingOrder}</> : `${ck.placeOrder} · ₹${finalTotal.toFixed(0)}`}
            </button>
          </form>
        </div>

        <div className="checkout-summary glass">
          <h2 className="checkout-section-title">{ck.orderSummary}</h2>
          <div className="checkout-items">
            {cartItems.map((item) => (
              <div key={item._id} className="checkout-item">
                <img src={item.image} alt={item.name} className="checkout-item__img"
                  onError={(e) => (e.target.src="https://images.unsplash.com/photo-1542838132-92c53300491e?w=100")}
                />
                <div className="checkout-item__info">
                  <span className="checkout-item__name">{item.name}</span>
                  <span className="checkout-item__qty">× {item.qty}</span>
                </div>
                <span className="checkout-item__price">₹{(item.price * item.qty).toFixed(0)}</span>
              </div>
            ))}
          </div>
          <div className="checkout-divider" />
          <div className="checkout-totals">
            <div className="checkout-total-row"><span>{ck.subtotal}</span><span>₹{totalPrice.toFixed(0)}</span></div>
            <div className="checkout-total-row">
              <span>{ck.delivery}</span>
              <span style={{color: deliveryFee===0?"#4ade80":"inherit"}}>{deliveryFee===0 ? ck.free : `₹${deliveryFee}`}</span>
            </div>
            <div className="checkout-total-row checkout-total-row--final"><span>{ck.total}</span><span>₹{finalTotal.toFixed(0)}</span></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;
