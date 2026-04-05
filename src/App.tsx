import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Products from './pages/Products';
import ProductDetail from './pages/ProductDetail';
import Cart from './pages/Cart';
import Login from './pages/Login';
import Register from './pages/Register';
import AdminDashboard from './pages/Admin/Dashboard';
import ProductManagement from './pages/Admin/ProductManagement';
import OrderManagement from './pages/Admin/OrderManagement';

const ProtectedRoute = ({ children, adminOnly = false }: { children: React.ReactNode, adminOnly?: boolean }) => {
  const { user, isAdmin } = useAuth();
  if (!user) return <Navigate to="/login" />;
  if (adminOnly && !isAdmin) return <Navigate to="/" />;
  return <>{children}</>;
};

export default function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <Router>
          <div className="min-h-screen bg-gray-50 flex flex-col">
            <Navbar />
            <main className="flex-grow">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/products" element={<Products />} />
                <Route path="/product/:id" element={<ProductDetail />} />
                <Route path="/cart" element={<Cart />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                
                {/* Admin Routes */}
                <Route path="/admin" element={
                  <ProtectedRoute adminOnly>
                    <AdminDashboard />
                  </ProtectedRoute>
                } />
                <Route path="/admin/products" element={
                  <ProtectedRoute adminOnly>
                    <ProductManagement />
                  </ProtectedRoute>
                } />
                <Route path="/admin/orders" element={
                  <ProtectedRoute adminOnly>
                    <OrderManagement />
                  </ProtectedRoute>
                } />
              </Routes>
            </main>
            <footer className="bg-gray-900 text-white py-12 mt-auto">
              <div className="max-w-7xl mx-auto px-4 text-center">
                <p className="text-2xl font-bold mb-4">PERFUME HAVEN</p>
                <p className="text-gray-400 max-w-md mx-auto mb-8">
                  Nâng tầm phong cách của bạn với những hương thơm tinh tế nhất từ các thương hiệu hàng đầu thế giới.
                </p>
                <div className="flex justify-center space-x-6 mb-8">
                  <a href="#" className="hover:text-indigo-400">Facebook</a>
                  <a href="#" className="hover:text-indigo-400">Instagram</a>
                  <a href="#" className="hover:text-indigo-400">Twitter</a>
                </div>
                <p className="text-gray-500 text-sm">© 2026 Perfume Haven. All rights reserved.</p>
              </div>
            </footer>
          </div>
        </Router>
      </CartProvider>
    </AuthProvider>
  );
}
