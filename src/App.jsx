import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import MainLayout from './layouts/MainLayout';
import DashboardLayout from './layouts/DashboardLayout';
import AdminLayout from './layouts/AdminLayout';
import IndexPage from './pages/IndexPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import ShopPage from './pages/ShopPage';
import ProductDetailPage from './pages/ProductDetailPage';
import AboutPage from './pages/AboutPage';
import TestPage from './pages/TestPage';
import WishlistPage from './pages/WishlistPage';
import { CartProvider } from './context/CartContext';
import { WishlistProvider } from './context/WishlistContext';
import CartDrawer from './components/cart/CartDrawer';
import { AuthProvider } from './context/AuthContext';
import { ProductProvider } from './context/ProductContext';
import { UsersProvider } from './context/UsersContext';
import ProtectedRoute from './components/ProtectedRoute';
// User dashboard sub-pages
import ProfilePage      from './pages/dashboard/ProfilePage';
import HistorialPage    from './pages/dashboard/HistorialPage';
import RutinaPage       from './pages/dashboard/RutinaPage';
import PreferenciasPage from './pages/dashboard/PreferenciasPage';
// Admin pages
import AdminOverviewPage   from './pages/admin/AdminOverviewPage';
import AdminProductsPage   from './pages/admin/AdminProductsPage';
import AdminOrdersPage     from './pages/admin/AdminOrdersPage';
import AdminCustomersPage  from './pages/admin/AdminCustomersPage';
import AdminStatsPage      from './pages/admin/AdminStatsPage';
import './index.css';

function App() {
  return (
    <AuthProvider>
      <UsersProvider>
        <ProductProvider>
          <WishlistProvider>
            <CartProvider>
            <Router>
              <CartDrawer />
              <Routes>
                {/* Public */}
                <Route path="/login"    element={<LoginPage />} />
                <Route path="/register" element={<RegisterPage />} />

                {/* Client pages */}
                <Route element={<MainLayout />}>
                  <Route path="/"         element={<IndexPage />} />
                  <Route path="/shop"     element={<ShopPage />} />
                  <Route path="/shop/:productId" element={<ProductDetailPage />} />
                  <Route path="/about"    element={<AboutPage />} />
                  <Route path="/test"     element={<TestPage />} />
                  <Route path="/wishlist" element={<WishlistPage />} />
                </Route>

                {/* User dashboard (login required) */}
                <Route element={<ProtectedRoute />}>
                  <Route element={<DashboardLayout />}>
                    <Route path="/dashboard"               element={<ProfilePage />} />
                    <Route path="/dashboard/historial"     element={<HistorialPage />} />
                    <Route path="/dashboard/rutina"        element={<RutinaPage />} />
                    <Route path="/dashboard/preferencias"  element={<PreferenciasPage />} />
                  </Route>
                </Route>

                {/* Admin panel (admin role only) */}
                <Route element={<ProtectedRoute adminOnly={true} />}>
                  <Route element={<AdminLayout />}>
                    <Route path="/admin"             element={<AdminOverviewPage />} />
                    <Route path="/admin/products"    element={<AdminProductsPage />} />
                    <Route path="/admin/orders"      element={<AdminOrdersPage />} />
                    <Route path="/admin/customers"   element={<AdminCustomersPage />} />
                    <Route path="/admin/stats"       element={<AdminStatsPage />} />
                  </Route>
                </Route>
              </Routes>
            </Router>
            </CartProvider>
          </WishlistProvider>
        </ProductProvider>
      </UsersProvider>
    </AuthProvider>
  );
}

export default App;
