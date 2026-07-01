 import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { fetchAllOrders, fetchProducts } from "../../utils/api";
import { useLang } from "../../context/LangContext";
import "./AdminDashboard.css";

const STATUS_STYLES = {
  Pending:"badge-amber", Processing:"badge-amber",
  Shipped:"badge-muted", Delivered:"badge-green", Cancelled:"badge-red",
};

const AdminDashboard = () => {
  const [orders,   setOrders]   = useState([]);
  const [products, setProducts] = useState([]);
  const [loading,  setLoading]  = useState(true);
  const { t } = useLang();
  const ad = t.admin;

  useEffect(() => {
    Promise.all([fetchAllOrders(), fetchProducts({})])
      .then(([oRes, pRes]) => { setOrders(oRes.data); setProducts(pRes.data); })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="spinner-wrap page"><div className="spinner"/></div>;

  const totalRevenue  = orders.filter(o=>o.status!=="Cancelled").reduce((s,o)=>s+o.totalAmount,0);
  const pendingOrders = orders.filter(o=>o.status==="Pending").length;
  const lowStock      = products.filter(p=>p.stock<20).length;

  const stats = [
    { label: ad.stats[0], value: `₹${totalRevenue.toLocaleString("en-IN")}`, icon:"💰", color:"green" },
    { label: ad.stats[1], value: orders.length,   icon:"📦", color:"blue"   },
    { label: ad.stats[2], value: pendingOrders,   icon:"⏳", color:"amber"  },
    { label: ad.stats[3], value: products.length, icon:"🥦", color:"purple" },
    { label: ad.stats[4], value: lowStock,        icon:"⚠️", color:"red"    },
    { label: ad.stats[5], value: products.filter(p=>p.isAvailable).length, icon:"✅", color:"green" },
  ];

  return (
    <div className="admin-dash">
      <div className="dash-greeting">
        <div>
          <h1 className="dash-title">{ad.dashboard}</h1>
          <p className="dash-sub">{ad.dashSub}</p>
        </div>
        <div className="dash-actions">
          <Link to="/admin/products/new" className="btn btn-primary">{ad.addProduct}</Link>
          <Link to="/admin/products"     className="btn btn-ghost">{ad.manageProducts}</Link>
        </div>
      </div>

      <div className="stats-grid">
        {stats.map((s) => (
          <div key={s.label} className={`stat-card stat-card--${s.color} glass`}>
            <div className="stat-card__icon">{s.icon}</div>
            <div className="stat-card__body">
              <span className="stat-card__value">{s.value}</span>
              <span className="stat-card__label">{s.label}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="dash-section">
        <div className="dash-section__header">
          <h2 className="dash-section__title">{ad.recentOrders}</h2>
          <Link to="/admin/orders" className="btn btn-ghost btn-sm">{ad.viewAll}</Link>
        </div>
        <div className="admin-table glass">
         <div className="table-scroll"> 
          <table>
            <thead>
              <tr>{ad.tableHeaders.map(h=><th key={h}>{h}</th>)}</tr>
            </thead>
            <tbody>
              {orders.slice(0,8).map((order) => (
                <tr key={order._id}>
                  <td><code className="order-code">#{order._id.slice(-8).toUpperCase()}</code></td>
                  <td>
                    <div className="customer-cell">
                      <span className="customer-avatar">{order.user?.name?.[0]||"?"}</span>
                      <div>
                        <span className="customer-name">{order.user?.name||"Unknown"}</span>
                        <span className="customer-email">{order.user?.email||""}</span>
                      </div>
                    </div>
                  </td>
                  <td><span className="amount-cell">₹{order.totalAmount}</span></td>
                  <td><span className={`badge ${STATUS_STYLES[order.status]}`}>{order.status}</span></td>
                  <td className="date-cell">
                    {new Date(order.createdAt).toLocaleDateString("en-IN",{day:"numeric",month:"short"})}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          </div>
          {orders.length===0 && <div className="table-empty">No orders yet.</div>}
        </div>
      </div>

      {lowStock > 0 && (
        <div className="dash-section">
          <div className="dash-section__header">
            <h2 className="dash-section__title">{ad.lowStock}</h2>
            <Link to="/admin/products" className="btn btn-ghost btn-sm">{ad.manage}</Link>
          </div>
          <div className="low-stock-grid">
            {products.filter(p=>p.stock<20).map((p) => (
              <div key={p._id} className="low-stock-item glass">
                <img src={p.image} alt={p.name} className="low-stock-img"
                  onError={(e)=>(e.target.src="https://images.unsplash.com/photo-1542838132-92c53300491e?w=80")}
                />
                <div className="low-stock-info">
                  <span className="low-stock-name">{p.name}</span>
                  <span className="badge badge-amber">{p.stock} left</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
