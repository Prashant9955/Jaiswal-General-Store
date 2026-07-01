import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { fetchProducts } from "../utils/api";
import ProductCard from "../components/common/ProductCard";
import { useLang } from "../context/LangContext";
import "./ProductsPage.css";

const CATEGORY_KEYS = ["All","Fruits","Vegetables","Dairy","Bakery","Beverages","Snacks","Meat","Frozen"];

const ProductsPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [loading, setLoading]   = useState(true);
  const [search,  setSearch]    = useState("");
  const [sort,    setSort]      = useState("newest");
  const { t } = useLang();
  const p = t.products;

  const activeCategory = searchParams.get("category") || "All";

  useEffect(() => {
    setLoading(true);
    const params = { sort };
    if (activeCategory !== "All") params.category = activeCategory;
    if (search.trim())            params.search    = search.trim();
    fetchProducts(params)
      .then((res) => setProducts(res.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [activeCategory, sort, search]);

  const setCategory = (cat) => {
    if (cat === "All") searchParams.delete("category");
    else searchParams.set("category", cat);
    setSearchParams(searchParams);
  };

  // Get display name for category pill
  const catDisplay = (cat) => cat === "All" ? p.all : t.home.catNames[cat] || cat;

  return (
    <div className="products-page page container">
      <div className="page-header">
        <h1>{p.title} <span style={{color:"#4ade80"}}>{p.titleAccent}</span></h1>
        <p style={{color:"#64748b", marginTop:"0.3rem"}}>{products.length} {p.available}</p>
      </div>

      <div className="products-controls">
        <input
          type="text"
          className="input products-search"
          placeholder={p.searchPlaceholder}
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select className="input products-sort" value={sort} onChange={(e) => setSort(e.target.value)}>
          <option value="newest">{p.sortNewest}</option>
          <option value="price_asc">{p.sortPriceAsc}</option>
          <option value="price_desc">{p.sortPriceDesc}</option>
        </select>
      </div>

      <div className="category-pills">
        {CATEGORY_KEYS.map((cat) => (
          <button
            key={cat}
            onClick={() => setCategory(cat)}
            className={`cat-pill ${activeCategory === cat ? "cat-pill--active" : ""}`}
          >
            {catDisplay(cat)}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="spinner-wrap"><div className="spinner" /></div>
      ) : products.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">🥲</div>
          <h3>{p.noProducts}</h3>
          <p>{p.noProductsSub}</p>
          <button onClick={() => { setSearch(""); setCategory("All"); }} className="btn btn-ghost">{p.clearFilters}</button>
        </div>
      ) : (
        <div className="products-grid">
          {products.map((prod) => <ProductCard key={prod._id} product={prod} />)}
        </div>
      )}
    </div>
  );
};

export default ProductsPage;
