import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { fetchProductById } from "../utils/api";
import { useCart } from "../context/CartContext";
import { useLang } from "../context/LangContext";
import toast from "react-hot-toast";
import "./ProductDetailPage.css";

const ProductDetailPage = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const { addToCart, removeFromCart, cartItems } = useCart();
  const { t } = useLang();
  const pd = t.productDetail;

  const cartItem = cartItems.find((i) => i._id === id);

  useEffect(() => {
    fetchProductById(id)
      .then((res) => setProduct(res.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <div className="spinner-wrap page"><div className="spinner"/></div>;
  if (!product) return <div className="page container"><p>Product not found.</p></div>;

  return (
    <div className="detail-page page container">
      <nav className="breadcrumb">
        <Link to="/products">{pd.shop}</Link>
        <span>›</span>
        <span>{t.home.catNames[product.category] || product.category}</span>
        <span>›</span>
        <span>{product.name}</span>
      </nav>

      <div className="detail-grid">
        <div className="detail-img-wrap">
          <img src={product.image} alt={product.name} className="detail-img"
            onError={(e) => (e.target.src = "https://images.unsplash.com/photo-1542838132-92c53300491e?w=600")}
          />
          <div className="detail-img-glow" />
        </div>

        <div className="detail-info glass">
          <span className="badge badge-green">{t.home.catNames[product.category] || product.category}</span>
          <h1 className="detail-name">{product.name}</h1>
          <p className="detail-desc">{product.description}</p>

          <div className="detail-price-row">
            <span className="detail-price">₹{product.price}</span>
            <span className="detail-unit">per {product.unit}</span>
          </div>

          <div className="detail-meta">
            <div className="meta-item">
              <span className="meta-label">{pd.stock}</span>
              <span className={`badge ${product.stock < 20 ? "badge-amber" : "badge-green"}`}>
                {product.stock} {pd.units}
              </span>
            </div>
            <div className="meta-item">
              <span className="meta-label">{pd.status}</span>
              <span className={`badge ${product.isAvailable ? "badge-green" : "badge-red"}`}>
                {product.isAvailable ? pd.available : pd.outOfStock}
              </span>
            </div>
          </div>

          {cartItem ? (
            <div className="detail-qty">
              <span className="detail-qty-label">{pd.inYourCart}</span>
              <div className="qty-row">
                <button onClick={() => removeFromCart(product._id)} className="qty-btn-lg">−</button>
                <span className="qty-num-lg">{cartItem.qty}</span>
                <button onClick={() => addToCart(product)} className="qty-btn-lg">+</button>
              </div>
              <Link to="/cart" className="btn btn-amber btn-lg" style={{marginTop:"0.75rem", width:"100%"}}>
                {pd.goToCart}
              </Link>
            </div>
          ) : (
            <button
              onClick={() => { addToCart(product); toast.success("Added to cart! 🛒"); }}
              className="btn btn-primary btn-lg detail-add-btn"
              disabled={!product.isAvailable}
            >
              {pd.addToCart}
            </button>
          )}

          <div className="detail-assurance">
            {pd.assurance.map((line) => <span key={line}>{line}</span>)}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailPage;
