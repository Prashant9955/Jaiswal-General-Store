import { Link } from "react-router-dom";
import { useCart } from "../../context/CartContext";
import { useLang } from "../../context/LangContext";
import toast from "react-hot-toast";
import "./ProductCard.css";

const ProductCard = ({ product }) => {
  const { addToCart, removeFromCart, cartItems } = useCart();
  const { t , lang } = useLang();
  const pc = t.productCard;

  const cartItem = cartItems.find((item) => item._id === product._id);

  const handleAdd = () => {
    addToCart(product);
    toast.success(`${product.name} added!`, { icon: "🛒" });
  };

  return (
    <div className="pcard">
      <Link to={`/products/${product._id}`} className="pcard__img-link">
        <img
          src={product.image}
          alt={product.name}
          className="pcard__img"
          onError={(e) => (e.target.src = "https://images.unsplash.com/photo-1542838132-92c53300491e?w=400")}
        />
        <div className="pcard__img-overlay" />
        <span className="pcard__category badge badge-green">{t.home.catNames[product.category] || product.category}</span>
        {product.stock < 20 && <span className="pcard__low-stock badge badge-amber">{pc.lowStock}</span>}
      </Link>

      <div className="pcard__body">
        <Link to={`/products/${product._id}`}>
          <h3 className="pcard__name">   {lang === "hi" && product.name_hi ? product.name_hi : product.name}</h3>
        </Link>
        <p className="pcard__desc"> {lang === "hi" && product.name_hi ? product.description_hi.slice(0, 60) :product.description.slice(0, 60)}…</p>

        <div className="pcard__footer">
          <div className="pcard__price">
            <span className="price-amount">₹{product.price}</span>
            <span className="price-unit">/ {product.unit}</span>
          </div>

          {cartItem ? (
            <div className="pcard__qty-ctrl">
              <button onClick={() => removeFromCart(product._id)} className="qty-btn">−</button>
              <span className="qty-num">{cartItem.qty}</span>
              <button onClick={handleAdd} className="qty-btn">+</button>
            </div>
          ) : (
            <button onClick={handleAdd} className="btn btn-primary btn-sm pcard__add-btn">
              {pc.addToCart}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
