import { useState, useRef, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { useCart } from "../../context/CartContext";
import { useLang } from "../../context/LangContext";
import "./Navbar.css";

const Navbar = () => {
  const { user, logout }     = useAuth();
  const { totalItems }       = useCart();
  const { lang, toggleLang, t } = useLang();
  const navigate             = useNavigate();
  const location             = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const sidebarRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
  if (
    sidebarRef.current &&
    !sidebarRef.current.contains(e.target) &&
    !e.target.closest(".navbar__hamburger") )
     {
    setMenuOpen(false);
    }
    };

    if (menuOpen) {
      document.addEventListener("mousedown",   handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown",   handleClickOutside);
    };
  }, [menuOpen]);

  const handleLogout = () => { logout(); navigate("/"); setMenuOpen(false); };
  const isActive = (path) => location.pathname === path;
  const closeMenu = () => setMenuOpen(false);

  return (
    <nav className="navbar">
      <div className="container navbar__inner">
        {/* Logo */}
        <Link to="/" className="navbar__logo">
          <span className="logo-icon">🥬</span>
          <span className="logo-text">{t.navbar.jgs}</span>
        </Link>

        {/* Nav links */}
        <ul className="navbar__links">
          <li><Link to="/"         className={isActive("/")         ? "nav-link active" : "nav-link"}>{t.navbar.home}</Link></li>
          <li><Link to="/products" className={isActive("/products") ? "nav-link active" : "nav-link"}>{t.navbar.shop}</Link></li>
          {user && <li><Link to="/orders" className={isActive("/orders") ? "nav-link active" : "nav-link"}>{t.navbar.myOrders}</Link></li>}
          {user?.role === "admin" && <li><Link to="/admin" className="nav-link nav-link--admin">{t.navbar.admin}</Link></li>}
        </ul>

        {/* Right side */}
        <div className="navbar__actions">

          {/* Language toggle */}
          <button
            onClick={toggleLang}
            className="lang-toggle"
            title={lang === "en" ? "Switch to Hindi" : "अंग्रेज़ी में बदलें"}
            aria-label="Toggle language"
          >
            <span className={`lang-opt ${lang === "en" ? "lang-opt--active" : ""}`}>EN</span>
            <span className="lang-divider" />
            <span className={`lang-opt ${lang === "hi" ? "lang-opt--active" : ""}`}>हि</span>
          </button>

          {/* Cart */}
          <Link to="/cart" className="navbar__cart-btn">
            <span className="cart-icon">🛍</span>
            {totalItems > 0 && <span className="cart-badge">{totalItems}</span>}
          </Link>

          {user ? (
            <div className="navbar__user">
              <span className="user-pill">
                <span className="user-avatar">{user.name[0].toUpperCase()}</span>
                <span className="user-name">{t.navbar.hi}, {user.name.split(" ")[0]}</span>
              </span>
              <button onClick={handleLogout} className="btn btn-ghost btn-sm">{t.navbar.logout}</button>
            </div>
          ) : (
            <div className="navbar__auth">
              <Link to="/login"    className="btn btn-ghost btn-sm">{t.navbar.login}</Link>
              <Link to="/register" className="btn btn-primary btn-sm">{t.navbar.joinFree}</Link>
            </div>
          )}

          {/* Hamburger (mobile only) */}
          <button
            className={`navbar__hamburger ${menuOpen ? "is-open" : ""}`}
            onClick={() => setMenuOpen((p) => !p)}
            aria-label="Toggle menu"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </div>

      {/* Overlay */}
      <div
        className={`navbar__overlay ${menuOpen ? "is-open" : ""}`}
        onClick={closeMenu}
      />

      {/* Mobile sidebar */}
      <aside ref={sidebarRef} className={`navbar__sidebar ${menuOpen ? "is-open" : ""}`}>
        <div className="navbar__sidebar-header">
          <span className="logo-text">{t.navbar.jgs}</span>
          <button className="navbar__sidebar-close" onClick={closeMenu} aria-label="Close menu">✕</button>
        </div>

        <ul className="navbar__sidebar-links">
          <li><Link to="/" onClick={closeMenu} className={isActive("/") ? "nav-link active" : "nav-link"}>{t.navbar.home}</Link></li>
          <li><Link to="/products" onClick={closeMenu} className={isActive("/products") ? "nav-link active" : "nav-link"}>{t.navbar.shop}</Link></li>
          {user && <li><Link to="/orders" onClick={closeMenu} className={isActive("/orders") ? "nav-link active" : "nav-link"}>{t.navbar.myOrders}</Link></li>}
          {user?.role === "admin" && <li><Link to="/admin" onClick={closeMenu} className="nav-link nav-link--admin">{t.navbar.admin}</Link></li>}
          <li><Link to="/cart" onClick={closeMenu} className={isActive("/cart") ? "nav-link active" : "nav-link"}>🛍 {t.navbar.cart || "Cart"} {totalItems > 0 && `(${totalItems})`}</Link></li>
        </ul>

        <div className="navbar__sidebar-footer">
          <button onClick={toggleLang} className="lang-toggle">
            <span className={`lang-opt ${lang === "en" ? "lang-opt--active" : ""}`}>EN</span>
            <span className="lang-divider" />
            <span className={`lang-opt ${lang === "hi" ? "lang-opt--active" : ""}`}>हि</span>
          </button>

          {user ? (
            <div className="navbar__user">
              <span className="user-pill">
                <span className="user-avatar">{user.name[0].toUpperCase()}</span>
                <span className="user-name">{t.navbar.hi}, {user.name.split(" ")[0]}</span>
              </span>
              <button onClick={handleLogout} className="btn btn-ghost btn-sm">{t.navbar.logout}</button>
            </div>
          ) : (
            <div className="navbar__auth">
              <Link to="/login" onClick={closeMenu} className="btn btn-ghost btn-sm">{t.navbar.login}</Link>
              <Link to="/register" onClick={closeMenu} className="btn btn-primary btn-sm">{t.navbar.joinFree}</Link>
            </div>
          )}
        </div>
      </aside>
    </nav>
  );
};

export default Navbar;