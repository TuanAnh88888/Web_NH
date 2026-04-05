import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { Link, useNavigate } from 'react-router-dom';
import { Trash2, ShoppingBag, ArrowRight, QrCode } from 'lucide-react';
import { useState } from 'react';
import { db } from '../services/db';

export default function Cart() {
  const { cart, removeFromCart, updateQuantity, total, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [showCheckout, setShowCheckout] = useState(false);

  const handleCheckout = () => {
    if (!user) {
      alert('Vui lòng đăng nhập để đặt hàng!');
      navigate('/login');
      return;
    }
    setShowCheckout(true);
  };

  const confirmOrder = () => {
    const newOrder = {
      id: Math.random().toString(36).substr(2, 9).toUpperCase(),
      userId: user!.id,
      username: user!.username,
      items: cart.map(i => ({ productId: i.id, name: i.name, quantity: i.quantity, price: i.price })),
      totalPrice: total,
      orderDate: new Date().toISOString(),
      status: 'Pending' as const
    };
    db.saveOrder(newOrder);
    clearCart();
    setShowCheckout(false);
    alert('Đặt hàng thành công! Mã đơn hàng: ' + newOrder.id);
    navigate('/');
  };

  if (cart.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <div className="bg-indigo-50 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6">
          <ShoppingBag className="w-12 h-12 text-indigo-600" />
        </div>
        <h2 className="text-3xl font-bold mb-4">Giỏ hàng trống</h2>
        <p className="text-gray-500 mb-8">Hãy chọn cho mình những mùi hương tuyệt vời nhất.</p>
        <Link to="/products" className="bg-indigo-600 text-white px-8 py-3 rounded-full font-bold hover:bg-indigo-700 transition-all">
          Tiếp tục mua sắm
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold mb-10">Giỏ hàng của bạn</h1>

      <div className="grid lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2 space-y-6">
          {cart.map(item => (
            <div key={item.id} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-6">
              <img src={item.image} alt={item.name} className="w-24 h-24 object-cover rounded-xl" />
              <div className="flex-grow">
                <h3 className="text-lg font-bold">{item.name}</h3>
                <p className="text-indigo-600 font-black">${item.price}</p>
              </div>
              <div className="flex items-center border border-gray-100 rounded-lg overflow-hidden">
                <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="px-3 py-1 hover:bg-gray-50">-</button>
                <span className="px-4 py-1 font-bold">{item.quantity}</span>
                <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="px-3 py-1 hover:bg-gray-50">+</button>
              </div>
              <button onClick={() => removeFromCart(item.id)} className="text-gray-400 hover:text-red-600 transition-colors">
                <Trash2 className="w-6 h-6" />
              </button>
            </div>
          ))}
        </div>

        <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 h-fit space-y-6">
          <h3 className="text-xl font-bold border-b pb-4">Tổng cộng</h3>
          <div className="space-y-4">
            <div className="flex justify-between text-gray-600">
              <span>Tạm tính</span>
              <span>${total}</span>
            </div>
            <div className="flex justify-between text-gray-600">
              <span>Phí vận chuyển</span>
              <span className="text-green-600 font-bold">Miễn phí</span>
            </div>
            <div className="flex justify-between text-2xl font-black pt-4 border-t">
              <span>Tổng tiền</span>
              <span className="text-indigo-600">${total}</span>
            </div>
          </div>
          <button 
            onClick={handleCheckout}
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-4 rounded-xl shadow-lg shadow-indigo-200 flex items-center justify-center transition-all"
          >
            Thanh toán <ArrowRight className="ml-2 w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Checkout Modal */}
      {showCheckout && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-10 max-w-md w-full text-center space-y-6">
            <h2 className="text-2xl font-bold">Thanh toán đơn hàng</h2>
            <p className="text-gray-500">Vui lòng quét mã QR bên dưới để hoàn tất thanh toán.</p>
            
            <div className="bg-gray-100 p-8 rounded-2xl flex flex-col items-center">
              <QrCode className="w-48 h-48 text-gray-800 mb-4" />
              <p className="font-mono text-indigo-600 font-bold">STK: 123456789 - MB BANK</p>
              <p className="text-sm text-gray-400 mt-2">Nội dung: HAVEN {Math.floor(Math.random() * 10000)}</p>
            </div>

            <div className="flex gap-4">
              <button onClick={() => setShowCheckout(false)} className="flex-grow py-3 border border-gray-200 rounded-xl font-bold text-gray-500 hover:bg-gray-50">Hủy</button>
              <button onClick={confirmOrder} className="flex-grow py-3 bg-indigo-600 text-white rounded-xl font-bold hover:bg-indigo-700">Xác nhận đã chuyển</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
