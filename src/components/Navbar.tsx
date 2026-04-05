import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, User, LogOut, Package, Search, Menu, X } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { useState } from 'react';

export default function Navbar() {
  const { user, logout, isAdmin } = useAuth();
  const { cart } = useCart();
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <nav className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="flex items-center">
            <Link to="/" className="text-2xl font-bold text-indigo-600 tracking-tight">
              PERFUME HAVEN
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            <Link to="/products" className="text-gray-600 hover:text-indigo-600 font-medium">Sản phẩm</Link>
            <Link to="/about" className="text-gray-600 hover:text-indigo-600 font-medium">Giới thiệu</Link>
            <Link to="/contact" className="text-gray-600 hover:text-indigo-600 font-medium">Liên hệ</Link>
            
            {isAdmin && (
              <Link to="/admin" className="text-indigo-600 font-bold border-b-2 border-indigo-600">Admin Panel</Link>
            )}

            <div className="flex items-center space-x-5">
              <Link to="/cart" className="relative text-gray-600 hover:text-indigo-600">
                <ShoppingCart className="w-6 h-6" />
                {cartCount > 0 && (
                  <span className="absolute -top-2 -right-2 bg-indigo-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </Link>

              {user ? (
                <div className="flex items-center space-x-4">
                  <span className="text-sm font-medium text-gray-700">Chào, {user.username}</span>
                  <button onClick={() => { logout(); navigate('/'); }} className="text-gray-600 hover:text-red-600">
                    <LogOut className="w-5 h-5" />
                  </button>
                </div>
              ) : (
                <Link to="/login" className="flex items-center space-x-1 text-gray-600 hover:text-indigo-600">
                  <User className="w-6 h-6" />
                  <span className="text-sm font-medium">Đăng nhập</span>
                </Link>
              )}
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-gray-600">
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 py-4 px-4 space-y-4">
          <Link to="/products" className="block text-gray-600 font-medium">Sản phẩm</Link>
          <Link to="/about" className="block text-gray-600 font-medium">Giới thiệu</Link>
          <Link to="/contact" className="block text-gray-600 font-medium">Liên hệ</Link>
          {isAdmin && <Link to="/admin" className="block text-indigo-600 font-bold">Admin Panel</Link>}
          <Link to="/cart" className="block text-gray-600 font-medium">Giỏ hàng ({cartCount})</Link>
          {user ? (
            <button onClick={() => { logout(); navigate('/'); }} className="block text-red-600 font-medium">Đăng xuất</button>
          ) : (
            <Link to="/login" className="block text-indigo-600 font-medium">Đăng nhập</Link>
          )}
        </div>
      )}
    </nav>
  );
}
