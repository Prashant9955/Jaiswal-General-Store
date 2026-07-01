import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { fetchProducts } from "../utils/api";
import ProductCard from "../components/common/ProductCard";
import { useLang } from "../context/LangContext";
import "./HomePage.css";

const CATEGORIES = ["Fruits","Vegetables","Dairy","Bakery","Beverages","Snacks","Meat","Frozen"];
const CAT_ICONS  = { Fruits:"🍎", Vegetables:"🥦", Dairy:"🥛", Bakery:"🍞", Beverages:"🧃", Snacks:"🍿", Meat:"🥩", Frozen:"🧊" };

const HomePage = () => {
  const [featured, setFeatured] = useState([]);
  const [loading, setLoading]   = useState(true);
  const { t } = useLang();
  const h = t.home;

  useEffect(() => {
    fetchProducts({ sort: "newest" })
      .then((res) => setFeatured(res.data.slice(0, 8)))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="home">
      {/* ── Hero ── */}
      <section className="hero">
        <div className="hero__bg-orb hero__bg-orb--1" />
        <div className="hero__bg-orb hero__bg-orb--2" />
        <div className="container hero__content">
          <div className="hero__badge badge badge-green">{h.heroBadge}</div>
          <h1 className="hero__title">
            {h.heroTitle1}<br />
            <span className="hero__title-accent">{h.heroTitle2}</span>
          </h1>
          <p className="hero__sub">{h.heroSub}</p>
          <div className="hero__actions">
            <Link to="/products" className="btn btn-primary btn-lg">{h.shopNow}</Link>
            <Link to="/products?category=Fruits" className="btn btn-ghost btn-lg">{h.browseFruits}</Link>
          </div>
          <div className="hero__stats">
            {h.stats.map(([num,label])=>(
              <div key={label} className="hero__stat">
                <span className="stat-num">{num}</span>
                <span className="stat-label">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Categories ── */}
      <section className="section container">
        <h2 className="section-title">{h.shopByCategory} <span>{h.categoryAccent}</span></h2>
        <div className="categories-grid">
          {CATEGORIES.map((cat) => (
            <Link to={`/products?category=${cat}`} key={cat} className="cat-card">
              <span className="cat-icon">{CAT_ICONS[cat]}</span>
              <span className="cat-name">{h.catNames[cat]}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* ── Featured Products ── */}
      <section className="section container">
        <div className="section-header">
          <h2 className="section-title">{h.freshArrivals} <span>{h.arrivalsAccent}</span></h2>
          <Link to="/products" className="btn btn-ghost btn-sm">{h.seeAll}</Link>
        </div>
        {loading ? (
          <div className="spinner-wrap"><div className="spinner" /></div>
        ) : (
          <div className="products-grid">
            {featured.map((p) => <ProductCard key={p._id} product={p} />)}
          </div>
        )}
      </section>

      {/* ── Why us ── */}
      <section className="why-banner">
        <div className="why-banner__inner">
          <div className="why-banner__glow" />
          {h.whyUs.map(([icon,title,desc])=>(
            <div key={title} className="why-item">
              <span className="why-icon">{icon}</span>
              <h4>{title}</h4>
              <p>{desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default HomePage;
