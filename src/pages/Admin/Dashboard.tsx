import { Link } from 'react-router-dom';
import { Package, ShoppingBag, TrendingUp, Users } from 'lucide-react';
import { db } from '../../services/db';

export default function AdminDashboard() {
  const products = db.getProducts();
  const orders = db.getOrders();
  const totalRevenue = orders.reduce((sum, o) => sum + o.totalPrice, 0);

  const stats = [
    { label: 'Tổng sản phẩm', value: products.length, icon: Package, color: 'bg-blue-500' },
    { label: 'Tổng đơn hàng', value: orders.length, icon: ShoppingBag, color: 'bg-indigo-500' },
    { label: 'Doanh thu', value: `$${totalRevenue}`, icon: TrendingUp, color: 'bg-green-500' },
    { label: 'Khách hàng', value: '12', icon: Users, color: 'bg-purple-500' },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold mb-10">Admin Dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        {stats.map((stat, i) => (
          <div key={i} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center space-x-4">
            <div className={`${stat.color} p-4 rounded-xl text-white`}>
              <stat.icon className="w-6 h-6" />
            </div>
            <div>
              <p className="text-gray-500 text-sm font-medium">{stat.label}</p>
              <p className="text-2xl font-bold">{stat.value}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-bold">Quản lý nhanh</h2>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <Link to="/admin/products" className="p-6 bg-indigo-50 rounded-2xl text-center hover:bg-indigo-100 transition-colors">
              <Package className="w-8 h-8 text-indigo-600 mx-auto mb-2" />
              <span className="font-bold text-indigo-900">Sản phẩm</span>
            </Link>
            <Link to="/admin/orders" className="p-6 bg-green-50 rounded-2xl text-center hover:bg-green-100 transition-colors">
              <ShoppingBag className="w-8 h-8 text-green-600 mx-auto mb-2" />
              <span className="font-bold text-green-900">Đơn hàng</span>
            </Link>
          </div>
        </div>

        <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
          <h2 className="text-xl font-bold mb-6">Đơn hàng mới nhất</h2>
          <div className="space-y-4">
            {orders.slice(-5).reverse().map(order => (
              <div key={order.id} className="flex justify-between items-center p-4 bg-gray-50 rounded-xl">
                <div>
                  <p className="font-bold text-sm">#{order.id}</p>
                  <p className="text-xs text-gray-500">{order.username}</p>
                </div>
                <div className="text-right">
                  <p className="font-bold text-indigo-600">${order.totalPrice}</p>
                  <p className="text-[10px] uppercase font-black text-gray-400">{order.status}</p>
                </div>
              </div>
            ))}
            {orders.length === 0 && <p className="text-gray-400 text-center py-4">Chưa có đơn hàng nào.</p>}
          </div>
        </div>
      </div>
    </div>
  );
}
