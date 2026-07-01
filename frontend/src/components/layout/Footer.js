import { Link } from "react-router-dom";
import { useLang } from "../../context/LangContext";
import "./Footer.css";

const Footer = () => {
  const { t } = useLang();
  const f = t.footer;

  return (
    <footer className="footer">
      <div className="footer__glow" />
      <div className="footer__inner">
        <div className="footer__brand">
          <div className="footer__logo">🛒 <span>{f.Jaiswal} <span className="accent">{f.GeneralStore} </span></span></div>
          <p>{ t.footer.tagline}</p>
          <div className="footer__socials">
            <span className="social-btn">📘</span>
            <span className="social-btn">📸</span>
            <span className="social-btn">🐦</span>
          </div>
        </div>

        <div className="footer__col">
          <h4>{f.categories}</h4>
          <ul>
            {["Fruits","Vegetables","Dairy","Bakery","Beverages","Snacks"].map(c=>(
              <li key={c}><Link to={`/products?category=${c}`}>{t.home.catNames[c]}</Link></li>
            ))}
          </ul>
        </div>

        <div className="footer__col">
          <h4>{f.account}</h4>
          <ul>
            <li><Link to="/login">{f.login}</Link></li>
            <li><Link to="/register">{f.signup}</Link></li>
            <li><Link to="/orders">{f.myOrders}</Link></li>
            <li><Link to="/cart">{f.cart}</Link></li>
          </ul>
        </div>

        <div className="footer__col">
          <h4>{f.support}</h4>
          <ul>
            <li>{f.phone}</li>
            <li>{f.email}</li>
            <li>{f.hours}</li>
          </ul>
        </div>
      </div>

      <div className="footer__bottom">
        <p>© {new Date().getFullYear()} {f.copyright}</p>
       <div className= "abc"> 
        <h4>{f.ma}</h4>
        <h3>{f.mb}</h3>
        
       </div>
        <p className="footer__tech">{f.tech}</p>
      </div>
    </footer>
  );
};

export default Footer;
