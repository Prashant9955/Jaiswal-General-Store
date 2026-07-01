import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { fetchProducts, deleteProduct, updateProduct } from "../../utils/api";
import { useLang } from "../../context/LangContext";
import toast from "react-hot-toast";
import "./AdminProducts.css";

const AdminProducts = () => {
  const [products, setProducts] = useState([]);
  const [loading,  setLoading]  = useState(true);
  const [search,   setSearch]   = useState("");
  const [deleting, setDeleting] = useState(null);
  const { t } = useLang();
  const ad = t.admin;

  const load = () => {
    setLoading(true);
    fetchProducts({}).then((res)=>setProducts(res.data)).catch(console.error).finally(()=>setLoading(false));
  };
  useEffect(()=>{ load(); },[]);

  const handleDelete = async (id, name) => {
    if (!window.confirm(`Delete "${name}"?`)) return;
    setDeleting(id);
    try {
      await deleteProduct(id);
      toast.success(`${name} deleted.`);
      setProducts((prev)=>prev.filter(p=>p._id!==id));
    } catch { toast.error("Failed to delete."); }
    finally { setDeleting(null); }
  };

  const toggleAvailability = async (product) => {
    try {
      const res = await updateProduct(product._id, { isAvailable: !product.isAvailable });
      setProducts((prev)=>prev.map(p=>p._id===product._id ? res.data : p));
      toast.success(`${product.name} ${res.data.isAvailable?"enabled":"disabled"}.`);
    } catch { toast.error("Update failed."); }
  };

  const filtered = products.filter(p=>p.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="admin-products">
      <div className="dash-greeting">
        <div>
          <h1 className="dash-title">{ad.productsTitle}</h1>
          <p className="dash-sub">{products.length} {ad.productsSub}</p>
        </div>
        <Link to="/admin/products/new" className="btn btn-primary">{ad.addNew}</Link>
      </div>

      <div className="ap-controls">
        <input type="text" className="input" placeholder={ad.searchProducts}
          value={search} onChange={(e)=>setSearch(e.target.value)} style={{maxWidth:360}} />
        <span className="ap-count">{filtered.length} {ad.results}</span>
      </div>

      {loading ? (
        <div className="spinner-wrap"><div className="spinner"/></div>
      ) : (
        <div className="admin-table glass">
          <div className="table-scroll">  
          <table>
            <thead><tr>{ad.tableProducts.map(h=><th key={h}>{h}</th>)}</tr></thead>
            <tbody>
              {filtered.map((p) => (
                <tr key={p._id} className={!p.isAvailable?"row-disabled":""}>
                  <td>
                    <div className="product-cell">
                      <img src={p.image} alt={p.name} className="product-cell__img"
                        onError={(e)=>(e.target.src="https://images.unsplash.com/photo-1542838132-92c53300491e?w=60")}
                      />
                      <div>
                        <span className="product-cell__name">{p.name}</span>
                        <span className="product-cell__unit">per {p.unit}</span>
                      </div>
                    </div>
                  </td>
                  <td><span className="badge badge-muted">{t.home.catNames[p.category]||p.category}</span></td>
                  <td><span className="amount-cell">₹{p.price}</span></td>
                  <td><span className={`badge ${p.stock<20?"badge-amber":"badge-green"}`}>{p.stock}</span></td>
                  <td>
                    <button onClick={()=>toggleAvailability(p)}
                      className={`toggle-btn ${p.isAvailable?"toggle-btn--on":"toggle-btn--off"}`}>
                      {p.isAvailable ? "● Live" : "○ Off"}
                    </button>
                  </td>
                  <td>
                    <div className="action-btns">
                      <Link to={`/admin/products/edit/${p._id}`} className="btn btn-ghost btn-sm">{ad.edit}</Link>
                      <button onClick={()=>handleDelete(p._id,p.name)} className="btn btn-danger btn-sm"
                        disabled={deleting===p._id}>{deleting===p._id?"…":"🗑"}</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          </div>
          {filtered.length===0 && <div className="table-empty">No products found.</div>}
        </div>
      )}
    </div>
  );
};

export default AdminProducts;
