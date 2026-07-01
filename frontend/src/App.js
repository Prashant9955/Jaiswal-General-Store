import { Routes, Route } from "react-router-dom";

// Layout components
import Navbar      from "./components/layout/Navbar";
import Footer      from "./components/layout/Footer";
import AdminLayout from "./components/layout/AdminLayout";
import { ProtectedRoute, AdminRoute } from "./components/layout/ProtectedRoute";

// Public pages
import HomePage          from "./pages/HomePage";
import ProductsPage      from "./pages/ProductsPage";
import ProductDetailPage from "./pages/ProductDetailPage";
import CartPage          from "./pages/CartPage";
import LoginPage         from "./pages/LoginPage";
import RegisterPage      from "./pages/RegisterPage";

// Protected pages (must be logged in)
import CheckoutPage from "./pages/CheckoutPage";
import OrdersPage   from "./pages/OrdersPage";

// Admin pages (must be admin)
import AdminDashboard   from "./pages/Admin/AdminDashboard";
import AdminProducts    from "./pages/Admin/AdminProducts";
import AdminProductForm from "./pages/Admin/AdminProductForm";
import AdminOrders      from "./pages/Admin/AdminOrders";

// ─── Main Layout (public-facing) ─────────────────────────────────────────────
// Navbar + page content + Footer
const MainLayout = ({ children }) => (
  <>
    <Navbar />
    {children}
    <Footer />
  </>
);

// ─── App ─────────────────────────────────────────────────────────────────────
function App() {
  return (
    <Routes>
      {/* ── Public routes ─────────────────────────────────────── */}
      <Route path="/"         element={<MainLayout><HomePage          /></MainLayout>} />
      <Route path="/products" element={<MainLayout><ProductsPage      /></MainLayout>} />
      <Route path="/products/:id" element={<MainLayout><ProductDetailPage /></MainLayout>} />
      <Route path="/cart"     element={<MainLayout><CartPage          /></MainLayout>} />
      <Route path="/login"    element={<MainLayout><LoginPage         /></MainLayout>} />
      <Route path="/register" element={<MainLayout><RegisterPage      /></MainLayout>} />

      {/* ── Protected routes (login required) ─────────────────── */}
      <Route path="/checkout" element={
        <ProtectedRoute>
          <MainLayout><CheckoutPage /></MainLayout>
        </ProtectedRoute>
      } />
      <Route path="/orders" element={
        <ProtectedRoute>
          <MainLayout><OrdersPage /></MainLayout>
        </ProtectedRoute>
      } />

      {/* ── Admin routes (admin role required) ────────────────── */}
      {/* All admin pages share the AdminLayout (sidebar) */}
      <Route path="/admin" element={
        <AdminRoute>
          <AdminLayout><AdminDashboard /></AdminLayout>
        </AdminRoute>
      } />
      <Route path="/admin/products" element={
        <AdminRoute>
          <AdminLayout><AdminProducts /></AdminLayout>
        </AdminRoute>
      } />
      <Route path="/admin/products/new" element={
        <AdminRoute>
          <AdminLayout><AdminProductForm /></AdminLayout>
        </AdminRoute>
      } />
      <Route path="/admin/products/edit/:id" element={
        <AdminRoute>
          <AdminLayout><AdminProductForm /></AdminLayout>
        </AdminRoute>
      } />
      <Route path="/admin/orders" element={
        <AdminRoute>
          <AdminLayout><AdminOrders /></AdminLayout>
        </AdminRoute>
      } />

      {/* ── 404 fallback ──────────────────────────────────────── */}
      <Route path="*" element={
        <MainLayout>
          <div className="page container" style={{textAlign:"center", paddingTop:"5rem"}}>
            <p style={{fontSize:"4rem"}}>🥬</p>
            <h2 style={{fontFamily:"Syne,sans-serif", fontSize:"2rem", color:"#f0fdf4", margin:"1rem 0"}}>
              Page Not Found
            </h2>
            <p style={{color:"#64748b", marginBottom:"2rem"}}>
              Looks like this page got lost in the produce aisle.
            </p>
            <a href="/" className="btn btn-primary btn-lg">Go Home</a>
          </div>
        </MainLayout>
      } />
    </Routes>
  );
}

export default App;
