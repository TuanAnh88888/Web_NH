import { useState, useEffect } from 'react';
import { db, Order } from '../../services/db';
import { CheckCircle, Clock, XCircle, Eye } from 'lucide-react';

export default function OrderManagement() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  useEffect(() => {
    setOrders(db.getOrders());
  }, []);

  const handleStatusChange = (id: string, status: Order['status']) => {
    db.updateOrderStatus(id, status);
    setOrders(db.getOrders());
  };

  const getStatusColor = (status: Order['status']) => {
    switch (status) {
      case 'Pending': return 'bg-yellow-100 text-yellow-700';
      case 'Processing': return 'bg-blue-100 text-blue-700';
      case 'Shipped': return 'bg-green-100 text-green-700';
      case 'Cancelled': return 'bg-red-100 text-red-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold mb-10">Quản lý đơn hàng</h1>

      <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-gray-50 border-b border-gray-100">
            <tr>
              <th className="px-6 py-4 font-bold text-gray-600">Mã đơn</th>
              <th className="px-6 py-4 font-bold text-gray-600">Khách hàng</th>
              <th className="px-6 py-4 font-bold text-gray-600">Ngày đặt</th>
              <th className="px-6 py-4 font-bold text-gray-600">Tổng tiền</th>
              <th className="px-6 py-4 font-bold text-gray-600">Trạng thái</th>
              <th className="px-6 py-4 font-bold text-gray-600">Thao tác</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {orders.map(order => (
              <tr key={order.id} className="hover:bg-gray-50 transition-colors">
                <td className="px-6 py-4 font-mono font-bold text-indigo-600">#{order.id}</td>
                <td className="px-6 py-4 font-medium">{order.username}</td>
                <td className="px-6 py-4 text-gray-500">{new Date(order.orderDate).toLocaleDateString()}</td>
                <td className="px-6 py-4 font-bold">${order.totalPrice}</td>
                <td className="px-6 py-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-bold ${getStatusColor(order.status)}`}>
                    {order.status}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <div className="flex space-x-2">
                    <button onClick={() => setSelectedOrder(order)} className="p-2 text-gray-400 hover:text-indigo-600"><Eye className="w-5 h-5" /></button>
                    <button onClick={() => handleStatusChange(order.id, 'Processing')} className="p-2 text-blue-400 hover:text-blue-600"><Clock className="w-5 h-5" /></button>
                    <button onClick={() => handleStatusChange(order.id, 'Shipped')} className="p-2 text-green-400 hover:text-green-600"><CheckCircle className="w-5 h-5" /></button>
                    <button onClick={() => handleStatusChange(order.id, 'Cancelled')} className="p-2 text-red-400 hover:text-red-600"><XCircle className="w-5 h-5" /></button>
                  </div>
                </td>
              </tr>
            ))}
            {orders.length === 0 && (
              <tr>
                <td colSpan={6} className="px-6 py-10 text-center text-gray-400 italic">Chưa có đơn hàng nào.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Order Detail Modal */}
      {selectedOrder && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-8 max-w-2xl w-full">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold">Chi tiết đơn hàng #{selectedOrder.id}</h2>
              <button onClick={() => setSelectedOrder(null)} className="text-gray-400 hover:text-gray-600">X</button>
            </div>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4 text-sm">
                <p><span className="text-gray-500">Khách hàng:</span> {selectedOrder.username}</p>
                <p><span className="text-gray-500">Ngày đặt:</span> {new Date(selectedOrder.orderDate).toLocaleString()}</p>
              </div>
              <div className="border-t pt-4">
                <p className="font-bold mb-2">Sản phẩm:</p>
                <div className="space-y-2">
                  {selectedOrder.items.map((item, i) => (
                    <div key={i} className="flex justify-between text-sm">
                      <span>{item.name} x {item.quantity}</span>
                      <span className="font-bold">${item.price * item.quantity}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="border-t pt-4 flex justify-between text-xl font-black text-indigo-600">
                <span>Tổng cộng:</span>
                <span>${selectedOrder.totalPrice}</span>
              </div>
            </div>
            <button onClick={() => setSelectedOrder(null)} className="w-full mt-8 bg-gray-100 py-3 rounded-xl font-bold hover:bg-gray-200">Đóng</button>
          </div>
        </div>
      )}
    </div>
  );
}
