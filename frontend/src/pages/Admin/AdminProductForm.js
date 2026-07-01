import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { createProduct, fetchProductById, updateProduct } from "../../utils/api";
import { useLang } from "../../context/LangContext";
import toast from "react-hot-toast";
import "./AdminProductForm.css";



// Empty form shape matches Product model
const EMPTY_FORM = {
  name: "", name_hi: "", description: "", description_hi: "", price: "", category: "Fruits", category_hi: "फल",
  image: "", stock: "", unit: "kg", isAvailable: true,
};



const AdminProductForm = () => {
  const { id }           = useParams(); // present when editing
  const isEdit           = Boolean(id);
  const navigate         = useNavigate();
  const [form, setForm]  = useState(EMPTY_FORM);
  const [loading, setLoading] = useState(false);
  const [fetchLoading, setFetchLoading] = useState(isEdit);
  const [error, setError]  = useState("");
  const { lang, toggleLang, t } = useLang();
  const ad = t.admin;


  const CATEGORIES =["Fruits", "Vegetables", "Dairy", "Bakery", "Beverages", "Snacks", "Meat", "Frozen"];
  const CATEGORIES_Hindi=["फल", "सब्जियां", "डेयरी", "बेकरी", "पेय पदार्थ", "स्नैक्स", "मांस", "जमे हुए"];  
  
  const UNITS =
  lang === "en"
    ? ["kg", "piece", "litre", "dozen", "bundle", "pack", "250g", "500g", "50 bags"]
    : ["किलो", "पिस", "लीटर", "दर्जन", "बंडल", "पैक", "250 ग्राम", "500 ग्राम", "50 बैग"];



  // If editing, load existing product data
  useEffect(() => {
    if (!isEdit) return;
    fetchProductById(id)
      .then((res) => {
        const p = res.data;
        setForm({
          name: p.name, name_hi: p.name_hi, 
          description: p.description, description_hi: p.description_hi,
          category: p.category, category_hi: p.category_hi,
          price: p.price, 
          image: p.image, stock: p.stock,
          unit: p.unit, isAvailable: p.isAvailable,
        });
      })
      .catch(() => toast.error("Failed to load product."))
      .finally(() => setFetchLoading(false));
  }, [id, isEdit]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({ ...prev, [name]: type === "checkbox" ? checked : value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      if (isEdit) {
        await updateProduct(id, form);
        toast.success("Product updated! ✅");
      } else {
        await createProduct(form);
        toast.success("Product created! 🎉");
      }
      navigate("/admin/products");
    } catch (err) {
      setError(err.response?.data?.message || "Save failed.");
    } finally {
      setLoading(false);
    }
  };

  if (fetchLoading) return <div className="spinner-wrap page"><div className="spinner" /></div>;

  return (
    <div className="apf-page page container">
      <div className="page-header">
        <h1 className="dash-title">{isEdit ? "✏️ Edit Product" : "➕ Add New Product"}</h1>
        <p className="dash-sub">{isEdit ? "Update product details below." : "Fill in the details to list a new product."}</p>
      </div>

      {error && <div className="alert-error">{error}</div>}

      <div className="apf-layout">
        {/* ── Form ── */}
        <form onSubmit={handleSubmit} className="apf-form glass">
          <div className="form-row-2">
            <div className="form-group">
              <label className="form-label">Product Name *</label>
              <input name="name" className="input" placeholder="e.g. Fresh Apples" value={form.name} onChange={handleChange} required />
            </div>
             <div className="form-group">
              <label className="form-label">Product Name In Hindi *</label>
              <input name="name_hi" className="input" placeholder="उदाहरण के लिए ताजे सेब" value={form.name_hi} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label className="form-label">Category *</label>
              <select name="category" className="input" value={form.category} onChange={handleChange} required>
                {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
              </select>
            </div>
             <div className="form-group">
              <label className="form-label">Category In Hindi *</label>
              <select name="category_hi" className="input" value={form.category_hi} onChange={handleChange} required>
                {CATEGORIES_Hindi.map((c) => <option key={c}>{c}</option>)}
              </select>
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Description *</label>
            <textarea
              name="description"
              className="input apf-textarea"
              placeholder="Describe the product…"
              value={form.description}
              onChange={handleChange}
              rows={3}
              required
            />
            <label className="form-label">Description In Hindi *</label>
            <textarea
              name="description_hi"
              className="input apf-textarea"
              placeholder="उत्पाद का वर्णन करें..."
              value={form.description_hi}
              onChange={handleChange}
              rows={3}
              required
            />
          </div>

          <div className="form-row-2">
            <div className="form-group">
              <label className="form-label">Price (₹) *</label>
              <input name="price" type="number" min="0" step="0.01" className="input" placeholder="e.g. 120" value={form.price} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label className="form-label">Unit *</label>
              <select name="unit" className="input" value={form.unit} onChange={handleChange}>
                {UNITS.map((u) => <option key={u}>{u}</option>)}
              </select>
            </div>
          </div>

          <div className="form-row-2">
            <div className="form-group">
              <label className="form-label">Stock Quantity *</label>
              <input name="stock" type="number" min="0" className="input" placeholder="e.g. 100" value={form.stock} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label className="form-label">Available</label>
              <label className="apf-toggle">
                <input type="checkbox" name="isAvailable" checked={form.isAvailable} onChange={handleChange} />
                <span className="apf-toggle__track" />
                <span className="apf-toggle__label">{form.isAvailable ? "Listed & visible" : "Hidden from shop"}</span>
              </label>
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Image URL *</label>
            <input name="image" type="url" className="input" placeholder="https://images.unsplash.com/…" value={form.image} onChange={handleChange} required />
          </div>

          <div className="apf-actions">
            <button type="button" onClick={() => navigate("/admin/products")} className="btn btn-ghost">Cancel</button>
            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? "Saving…" : isEdit ? "Update Product" : "Create Product"}
            </button>
          </div>
        </form>

        {/* ── Live Preview ── */}
        <div className="apf-preview glass">
          <h3 className="apf-preview__title">Live Preview</h3>
          <div className="apf-preview__card">
            <div className="apf-preview__img-wrap">
              {form.image
                ? <img src={form.image} alt="preview" className="apf-preview__img"
                    onError={(e) => (e.target.style.display = "none")} />
                : <div className="apf-preview__img-placeholder">🖼 Image Preview</div>
              }
            </div>
            {form.category && <span className="badge badge-green">{form.category}&nbsp; /&nbsp;&nbsp; {form.category_hi}</span>}
            <h4 className="apf-preview__name">{form.name ||"Product Name"}</h4>
            <h4 className="apf-preview__name">{ form.name_hi}</h4>
            <p className="apf-preview__desc">{form.description?.slice(0, 80) || "Description appears here…"}</p>
            <p className="apf-preview__desc">{ form.description_hi?.slice(0, 80) || "उत्पाद का वर्णन करें..." }</p>
            <div className="apf-preview__price">
              <span style={{ color: "#4ade80", fontFamily: "Syne, sans-serif", fontWeight: 800, fontSize: "1.3rem" }}>
                {form.price ? `₹${form.price}` : "₹0"}
              </span>
              <span style={{ color: "#475569", fontSize: "0.8rem" }}>/ {form.unit}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminProductForm;
