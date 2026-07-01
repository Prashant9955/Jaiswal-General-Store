import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { registerUser } from "../utils/api";
import { useAuth } from "../context/AuthContext";
import { useLang } from "../context/LangContext";
import toast from "react-hot-toast";
import "./AuthPages.css";

const RegisterPage = () => {
  const [form, setForm]       = useState({ name:"", email:"", password:"", confirm:"" });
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
    if (form.password !== form.confirm) { setError("Passwords do not match."); return; }
    if (form.password.length < 6)       { setError("Password must be at least 6 characters."); return; }
    setLoading(true);
    try {
      const res = await registerUser({ name: form.name, email: form.email, password: form.password });
      login(res.data);
      toast.success(`${a.createAccount} ${res.data.name.split(" ")[0]}! 🎉`);
      navigate("/");
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed.");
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
        <h1 className="auth-title">{a.registerTitle}</h1>
        <p className="auth-sub">{a.registerSub}</p>
        {error && <div className="alert-error">{error}</div>}
        <form onSubmit={handleSubmit} className="auth-form">
          <div className="form-group">
            <label className="form-label">{a.fullName}</label>
            <input type="text" name="name" className="input" placeholder={a.namePlaceholder}
              value={form.name} onChange={handleChange} required />
          </div>
          <div className="form-group">
            <label className="form-label">{a.email}</label>
            <input type="email" name="email" className="input" placeholder={a.emailPlaceholder}
              value={form.email} onChange={handleChange} required />
          </div>
          <div className="form-group">
            <label className="form-label">{a.password}</label>
            <input type="password" name="password" className="input" placeholder={a.minPassword}
              value={form.password} onChange={handleChange} required />
          </div>
          <div className="form-group">
            <label className="form-label">{a.confirmPassword}</label>
            <input type="password" name="confirm" className="input" placeholder={a.confirmPlaceholder}
              value={form.confirm} onChange={handleChange} required />
          </div>
          <button type="submit" className="btn btn-primary btn-lg auth-btn" disabled={loading}>
            {loading ? <><span className="btn-spinner"/> {a.creatingAccount}</> : a.createAccount}
          </button>
        </form>
        <p className="auth-footer">
          {a.alreadyAccount}{" "}
          <Link to="/login" className="auth-link">{a.signIn2}</Link>
        </p>
      </div>
    </div>
  );
};

export default RegisterPage;
