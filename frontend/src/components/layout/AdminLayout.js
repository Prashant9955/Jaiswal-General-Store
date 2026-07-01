import { useState, useRef, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { useLang } from "../../context/LangContext";
import "./AdminLayout.css";

const AdminLayout = ({ children }) => {
  const { user, logout }        = useAuth();
  const { lang, toggleLang, t } = useLang();
  const location                = useLocation();
  const navigate                = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const sidebarRef = useRef(null);

  const handleLogout = () => { logout(); navigate("/"); setMenuOpen(false); };
  const closeMenu = () => setMenuOpen(false);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (
        sidebarRef.current &&
        !sidebarRef.current.contains(e.target) &&
        !e.target.closest(".admin-hamburger")
      ) {
        setMenuOpen(false);
      }
    };

    if (menuOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [menuOpen]);

  const NAV = [
    { path:"/admin",          label: t.admin.dashboard.replace("⚡ ",""), icon:"📊" },
    { path:"/admin/products", label: t.admin.productsTitle.replace("🥦 ",""), icon:"🥦" },
    { path:"/admin/orders",   label: t.admin.ordersTitle.replace("📦 ",""),   icon:"📦" },
  ];

  return (
    <div className="admin-layout">

      {/* Mobile top bar (visible only below 500px) */}
      <div className="admin-mobile-bar">
        <Link to="/" className="admin-mobile-logo">🛒 Jaiswal <span>General Store</span></Link>
        <button
          className={`admin-hamburger ${menuOpen ? "is-open" : ""}`}
          onClick={() => setMenuOpen((p) => !p)}
          aria-label="Toggle menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>

      {/* Overlay */}
      <div
        className={`admin-overlay ${menuOpen ? "is-open" : ""}`}
        onClick={closeMenu}
      />

      <aside ref={sidebarRef} className={`admin-sidebar ${menuOpen ? "is-open" : ""}`}>
        <div className="sidebar-logo">
          <Link to="/">🛒 Jaiswal <span>General Store</span></Link>
          <button className="admin-sidebar-close" onClick={closeMenu} aria-label="Close menu">✕</button>
        </div>
        <div className="sidebar-badge">{lang==="en"?"Admin Panel":"एडमिन पैनल"}</div>

        <nav className="sidebar-nav">
          {NAV.map(({ path, label, icon }) => (
            <Link key={path} to={path} onClick={closeMenu}
              className={`sidebar-link ${location.pathname===path?"sidebar-link--active":""}`}>
              <span className="sidebar-link__icon">{icon}</span>
              <span>{label}</span>
            </Link>
          ))}
        </nav>

        <div className="sidebar-footer">
          {/* Language toggle in sidebar too */}
          <button onClick={toggleLang} className="sidebar-lang-toggle">
            <span className={lang==="en"?"lang-active":""}>EN</span>
            <span className="sidebar-lang-sep">|</span>
            <span className={lang==="hi"?"lang-active":""}>हिं</span>
          </button>

          <div className="sidebar-user">
            <div className="sidebar-avatar">{user?.name?.[0]||"A"}</div>
            <div className="sidebar-user-info">
              <span className="sidebar-user-name">{user?.name}</span>
              <span className="sidebar-user-role">{lang==="en"?"Administrator":"प्रशासक"}</span>
            </div>
          </div>
          <div className="sidebar-actions">
            <Link to="/" onClick={closeMenu} className="btn btn-ghost btn-sm" style={{width:"100%",justifyContent:"center"}}>
              🏠 {lang==="en"?"View Store":"स्टोर देखें"}
            </Link>
            <button onClick={handleLogout} className="btn btn-danger btn-sm" style={{width:"100%"}}>
              {t.navbar.logout}
            </button>
          </div>
        </div>
      </aside>

      <main className="admin-main">
        <div className="admin-content">{children}</div>
      </main>
    </div>
  );
};

export default AdminLayout;