import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './index.css'
import HomePage from './pages/HomePage.jsx'
import Login from './pages/Login.jsx'
import Register from './pages/Register.jsx'
import ForgotPassword from './pages/ForgotPassword.jsx'
import Cart from './pages/Cart.jsx'
import Checkout from './pages/Checkout.jsx'
import ProductDetail from './pages/ProductDetail.jsx'
import CategoryPage from './pages/CategoryPage.jsx'
import AdminDashboard from './pages/admin/AdminDashboard.jsx'
import AdminCategories from './pages/admin/AdminCategories.jsx'
import AdminOrders from './pages/admin/AdminOrders.jsx'
import AdminUsers from './pages/admin/AdminUsers.jsx'
import MyOrders from './pages/MyOrders.jsx'
import UserProfile from './pages/UserProfile.jsx'
import LivingRoomPage from './pages/LivingRoomPage.jsx'
import BedroomPage from './pages/BedroomPage.jsx'
import SpacesPage from './pages/SpacesPage.jsx'
import ProductsPage from './pages/ProductsPage.jsx'
import SearchPage from './pages/SearchPage.jsx'
import DiningRoomPage from './pages/DiningRoomPage.jsx'
import DecorationPage from './pages/DecorationPage.jsx'
import CollectionPage from './pages/CollectionPage.jsx'
import AboutPage from './pages/AboutPage.jsx'
import ContactPage from './pages/ContactPage.jsx'
import ErrorPage from './pages/ErrorPage.jsx'
import WishlistPage from './pages/WishlistPage.jsx'
import { AuthProvider } from './context/AuthContext.jsx'
import { CartProvider } from './context/CartContext.jsx'
import { AdminRoute } from './components/ProtectedRoute.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AuthProvider>
      <CartProvider>
        <BrowserRouter>
          <Routes>
            {/* Public Routes */}
            <Route path="/" element={<HomePage />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/forgot-password" element={<ForgotPassword />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/product/:id" element={<ProductDetail />} />
            <Route path="/category/:id" element={<CategoryPage />} />
            <Route path="/phong-khach" element={<LivingRoomPage />} />
            <Route path="/phong-ngu" element={<BedroomPage />} />
            <Route path="/khong-gian" element={<SpacesPage />} />
            <Route path="/san-pham" element={<ProductsPage />} />
            <Route path="/search" element={<SearchPage />} />
            <Route path="/phong-an" element={<DiningRoomPage />} />
            <Route path="/trang-tri" element={<DecorationPage />} />
            <Route path="/bo-suu-tap" element={<CollectionPage />} />
            <Route path="/gioi-thieu" element={<AboutPage />} />
            <Route path="/lien-he" element={<ContactPage />} />
            <Route path="/yeu-thich" element={<WishlistPage />} />
            <Route path="/my-orders" element={<MyOrders />} />
            <Route path="/profile" element={<UserProfile />} />

            {/* Catch all route for 404 */}
            <Route path="*" element={<ErrorPage />} />

            {/* Admin Routes */}
            <Route
              path="/admin/dashboard"
              element={
                <AdminRoute>
                  <AdminDashboard />
                </AdminRoute>
              }
            />
            <Route
              path="/admin/categories"
              element={
                <AdminRoute>
                  <AdminCategories />
                </AdminRoute>
              }
            />
            <Route
              path="/admin/orders"
              element={
                <AdminRoute>
                  <AdminOrders />
                </AdminRoute>
              }
            />
            <Route
              path="/admin/users"
              element={
                <AdminRoute>
                  <AdminUsers />
                </AdminRoute>
              }
            />
            <Route
              path="/admin/*"
              element={
                <AdminRoute>
                  <AdminDashboard />
                </AdminRoute>
              }
            />
          </Routes>
        </BrowserRouter>
      </CartProvider>
    </AuthProvider>
  </StrictMode>,
)

