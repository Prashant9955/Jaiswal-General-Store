import { useState, useEffect } from "react";
import { fetchAllOrders, updateOrderStatus } from "../../utils/api";
import { useLang } from "../../context/LangContext";
import toast from "react-hot-toast";
import "./AdminOrders.css";

const STATUSES = ["Pending","Processing","Shipped","Delivered","Cancelled"];
const STATUS_STYLES = {
  Pending:"badge-amber", Processing:"badge-amber",
  Shipped:"badge-muted", Delivered:"badge-green", Cancelled:"badge-red",
};

const AdminOrders = () => {
  const [orders,  setOrders]  = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter,  setFilter]  = useState("All");
  const [openId,  setOpenId]  = useState(null);
  const { t } = useLang();
  const ad = t.admin;

  useEffect(() => {
    fetchAllOrders().then((res)=>setOrders(res.data)).catch(console.error).finally(()=>setLoading(false));
  }, []);

  const handleStatusChange = async (orderId, newStatus) => {
    try {
      const res = await updateOrderStatus(orderId, newStatus);
      setOrders((prev)=>prev.map(o=>o._id===orderId?{...o,status:res.data.status}:o));
      toast.success(`Order → ${newStatus}`);
    } catch { toast.error("Failed to update."); }
  };

  const filtered = filter==="All" ? orders : orders.filter(o=>o.status===filter);

  return (
    <div className="admin-orders page">
      <div className="dash-greeting">
        <div>
          <h1 className="dash-title">{ad.ordersTitle}</h1>
          <p className="dash-sub">{orders.length} {ad.ordersSub}</p>
        </div>
      </div>

      <div className="orders-filter-tabs">
        {["All",...STATUSES].map((s) => (
          <button key={s} onClick={()=>setFilter(s)}
            className={`filter-tab ${filter===s?"filter-tab--active":""}`}>
            {s}
            <span className="filter-tab__count">
              {s==="All" ? orders.length : orders.filter(o=>o.status===s).length}
            </span>
          </button>
        ))}
      </div>

      {loading ? (
        <div className="spinner-wrap"><div className="spinner"/></div>
      ) : (
        <div className="admin-table glass">
         <div className="table-scroll">  
          <table>
            <thead><tr>{ad.tableOrders.map(h=><th key={h}>{h}</th>)}</tr></thead>
            <tbody>
              {filtered.map((order) => (
                <>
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
                    <td><span className="badge badge-muted">{order.items.length} {ad.items}</span></td>
                    <td><span className="amount-cell">₹{order.totalAmount}</span></td>
                    <td className="date-cell">
                      {new Date(order.createdAt).toLocaleDateString("en-IN",{day:"numeric",month:"short",year:"numeric"})}
                    </td>
                    <td>
                      <select value={order.status} onChange={(e)=>handleStatusChange(order._id,e.target.value)}
                        className={`status-select status-select--${order.status.toLowerCase()}`}>
                        {STATUSES.map(s=><option key={s}>{s}</option>)}
                      </select>
                    </td>
                    <td>
                      <button onClick={()=>setOpenId(openId===order._id?null:order._id)} className="btn btn-ghost btn-sm">
                        {openId===order._id ? ad.hide : ad.view}
                      </button>
                    </td>
                  </tr>
                  {openId===order._id && (
                    <tr key={order._id+"_d"} className="detail-row">
                      <td colSpan={7}>
                        <div className="order-detail-expand">
                          <div className="ode-items">
                            <h4 className="ode-label">{ad.items}</h4>
                            {order.items.map((item,i)=>(
                              <div key={i} className="ode-item">
                                <span className="ode-item-name">{item.name}</span>
                                <span className="ode-item-qty">× {item.quantity}</span>
                                <span className="ode-item-price">₹{item.price*item.quantity}</span>
                              </div>
                            ))}
                          </div>
                          <div className="ode-address">
                            <h4 className="ode-label">{ad.shippingAddress}</h4>
                            <p>{order.shippingAddress.street}</p>
                            <p>{order.shippingAddress.city} – {order.shippingAddress.pincode}</p>
                            <p>📞 {order.shippingAddress.phone}</p>
                          </div>
                        </div>
                      </td>
                    </tr>
                  )}
                </>
              ))}
            </tbody>
          </table>
          </div>
          {filtered.length===0 && <div className="table-empty">No orders.</div>}
        </div>
      )}
    </div>
  );
};

export default AdminOrders;
