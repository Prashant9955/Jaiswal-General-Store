import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { loginUser } from "../utils/api";
import { useAuth } from "../context/AuthContext";
import { useLang } from "../context/LangContext";
import toast from "react-hot-toast";
import "./AuthPages.css";

const LoginPage = () => {
  const [form, setForm]       = useState({ email:"", password:"" });
  const [loading, setLoading] = useState(false);
  const [error, setError]     = useState("");
  const { login }             = useAuth();
  const { t }                 = useLang();
  const navigate              = useNavigate();
  const a = t.auth;

  const handleChange = (e) => setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await loginUser(form);
      login(res.data);
      toast.success(`${a.signIn} ${res.data.name.split(" ")[0]}! 👋`);
      navigate(res.data.role === "admin" ? "/admin" : "/");
    } catch (err) {
      setError(err.response?.data?.message || "Login failed. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-orb auth-orb--1" />
      <div className="auth-orb auth-orb--2" />
      <div className="auth-card glass">
        <div className="auth-logo">🛒 <span>Jaiswal <span className="accent">General Store</span></span></div>
        <h1 className="auth-title">{a.loginTitle}</h1>
        <p className="auth-sub">{a.loginSub}</p>
        {error && <div className="alert-error">{error}</div>}
        <form onSubmit={handleSubmit} className="auth-form">
          <div className="form-group">
            <label className="form-label">{a.email}</label>
            <input type="email" name="email" className="input" placeholder={a.emailPlaceholder}
              value={form.email} onChange={handleChange} required />
          </div>
          <div className="form-group">
            <label className="form-label">{a.password}</label>
            <input type="password" name="password" className="input" placeholder={a.passwordPlaceholder}
              value={form.password} onChange={handleChange} required />
          </div>
          <button type="submit" className="btn btn-primary btn-lg auth-btn" disabled={loading}>
            {loading ? <><span className="btn-spinner"/> {a.signingIn}</> : a.signIn}
          </button>
        </form>
        <div className="auth-demo">
          <p className="auth-demo__title">{a.demoTitle}</p>
          <p>User: <code>prashant@example.com</code> / <code>user123</code></p>
          <p>Admin: <code>admin@grocery.com</code> / <code>admin123</code></p>
        </div>
        <p className="auth-footer">
          {a.noAccount}{" "}
          <Link to="/register" className="auth-link">{a.signUpFree}</Link>
        </p>
      </div>
    </div>
  );
};

export default LoginPage;
