import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { fetchMyOrders } from "../utils/api";
import { useLang } from "../context/LangContext";
import "./OrdersPage.css";

const STATUS_STYLES = {
  Pending:"badge-amber", Processing:"badge-amber",
  Shipped:"badge-muted", Delivered:"badge-green", Cancelled:"badge-red",
};

const OrdersPage = () => {
  const [orders,  setOrders]  = useState([]);
  const [loading, setLoading] = useState(true);
  const [openId,  setOpenId]  = useState(null);
  const { t } = useLang();
  const o = t.orders;

  useEffect(() => {
    fetchMyOrders()
      .then((res) => setOrders(res.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="spinner-wrap page"><div className="spinner"/></div>;

  return (
    <div className="orders-page page container">
      <div className="page-header">
        <h1>{o.title}</h1>
        <p style={{color:"#64748b",marginTop:"0.25rem"}}>
          {orders.length} {orders.length !== 1 ? o.ordersPlaced : o.orderPlaced}
        </p>
      </div>

      {orders.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">📦</div>
          <h3>{o.noOrders}</h3>
          <p>{o.noOrdersSub}</p>
          <Link to="/products" className="btn btn-primary">{o.shopNow}</Link>
        </div>
      ) : (
        <div className="orders-list">
          {orders.map((order) => {
            const isOpen      = openId === order._id;
            const stepIndex   = o.statusSteps.indexOf(
              // Map English status to translated step index
              order.status === "Pending" ? o.statusSteps[0]
              : order.status === "Processing" ? o.statusSteps[1]
              : order.status === "Shipped" ? o.statusSteps[2]
              : o.statusSteps[3]
            );
            const isCancelled = order.status === "Cancelled";

            return (
              <div key={order._id} className="order-card glass">
                <div className="order-header" onClick={() => setOpenId(isOpen ? null : order._id)}>
                  <div className="order-header__left">
                    <span className="order-id">#{order._id.slice(-8).toUpperCase()}</span>
                    <span className={`badge ${STATUS_STYLES[order.status]}`}>{order.status}</span>
                  </div>
                  <div className="order-header__right">
                    <span className="order-date">
                      {new Date(order.createdAt).toLocaleDateString("en-IN",{day:"numeric",month:"short",year:"numeric"})}
                    </span>
                    <span className="order-total">₹{order.totalAmount}</span>
                    <span className="order-toggle">{isOpen ? "▲" : "▼"}</span>
                  </div>
                </div>

                {isOpen && (
                  <div className="order-body">
                    {!isCancelled && (
                      <div className="status-tracker">
                        {o.statusSteps.map((step, i) => (
                          <div key={step} className={`tracker-step ${i <= stepIndex ? "tracker-step--done" : ""}`}>
                            <div className="tracker-dot" />
                            {i < o.statusSteps.length - 1 && <div className="tracker-line" />}
                            <span className="tracker-label">{step}</span>
                          </div>
                        ))}
                      </div>
                    )}

                    <div className="order-items">
                      <h4 className="order-section-label">{o.itemsOrdered}</h4>
                      {order.items.map((item, idx) => (
                        <div key={idx} className="order-item">
                          <img src={item.image} alt={item.name} className="order-item__img"
                            onError={(e)=>(e.target.src="https://images.unsplash.com/photo-1542838132-92c53300491e?w=80")}
                          />
                          <span className="order-item__name">{item.name}</span>
                          <span className="order-item__qty">× {item.quantity}</span>
                          <span className="order-item__price">₹{(item.price * item.quantity).toFixed(0)}</span>
                        </div>
                      ))}
                    </div>

                    <div className="order-footer-grid">
                      <div className="order-address">
                        <h4 className="order-section-label">{o.deliveryAddress}</h4>
                        <p>{order.shippingAddress.street}</p>
                        <p>{order.shippingAddress.city} – {order.shippingAddress.pincode}</p>
                        <p>📞 {order.shippingAddress.phone}</p>
                      </div>
                      <div className="order-payment">
                        <h4 className="order-section-label">{o.payment}</h4>
                        <p>💵 {order.paymentMethod}</p>
                        <p className="order-grand-total">{o.total}: <strong>₹{order.totalAmount}</strong></p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default OrdersPage;
