import React, { useState, useEffect } from 'react';
import { Plus, Edit2, Trash2, X, Save } from 'lucide-react';
import { db, Product } from '../../services/db';

export default function ProductManagement() {
  const [products, setProducts] = useState<Product[]>([]);
  const [editingProduct, setEditingProduct] = useState<Partial<Product> | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    setProducts(db.getProducts());
  }, []);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingProduct) {
      const productToSave = {
        ...editingProduct,
        id: editingProduct.id || Math.random().toString(36).substr(2, 9),
        price: Number(editingProduct.price),
        quantity: Number(editingProduct.quantity),
      } as Product;
      
      db.saveProduct(productToSave);
      setProducts(db.getProducts());
      setIsModalOpen(false);
      setEditingProduct(null);
    }
  };

  const handleDelete = (id: string) => {
    if (window.confirm('Bạn có chắc chắn muốn xóa sản phẩm này?')) {
      db.deleteProduct(id);
      setProducts(db.getProducts());
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="flex justify-between items-center mb-10">
        <h1 className="text-3xl font-bold">Quản lý sản phẩm</h1>
        <button 
          onClick={() => { setEditingProduct({ name: '', brand: '', price: 0, quantity: 0, description: '', image: 'https://picsum.photos/seed/new/400/400' }); setIsModalOpen(true); }}
          className="bg-indigo-600 text-white px-6 py-3 rounded-xl font-bold flex items-center hover:bg-indigo-700 transition-all"
        >
          <Plus className="w-5 h-5 mr-2" /> Thêm sản phẩm
        </button>
      </div>

      <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-gray-50 border-b border-gray-100">
            <tr>
              <th className="px-6 py-4 font-bold text-gray-600">Hình ảnh</th>
              <th className="px-6 py-4 font-bold text-gray-600">Tên sản phẩm</th>
              <th className="px-6 py-4 font-bold text-gray-600">Thương hiệu</th>
              <th className="px-6 py-4 font-bold text-gray-600">Giá</th>
              <th className="px-6 py-4 font-bold text-gray-600">Số lượng</th>
              <th className="px-6 py-4 font-bold text-gray-600">Thao tác</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {products.map(product => (
              <tr key={product.id} className="hover:bg-gray-50 transition-colors">
                <td className="px-6 py-4">
                  <img src={product.image} alt={product.name} className="w-12 h-12 rounded-lg object-cover" />
                </td>
                <td className="px-6 py-4 font-medium">{product.name}</td>
                <td className="px-6 py-4 text-gray-500">{product.brand}</td>
                <td className="px-6 py-4 font-bold text-indigo-600">${product.price}</td>
                <td className="px-6 py-4">{product.quantity}</td>
                <td className="px-6 py-4">
                  <div className="flex space-x-3">
                    <button onClick={() => { setEditingProduct(product); setIsModalOpen(true); }} className="text-blue-500 hover:text-blue-700">
                      <Edit2 className="w-5 h-5" />
                    </button>
                    <button onClick={() => handleDelete(product.id)} className="text-red-500 hover:text-red-700">
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-2xl font-bold">{editingProduct?.id ? 'Sửa sản phẩm' : 'Thêm sản phẩm mới'}</h2>
              <button onClick={() => setIsModalOpen(false)}><X className="w-6 h-6 text-gray-400" /></button>
            </div>

            <form onSubmit={handleSave} className="grid grid-cols-2 gap-6">
              <div className="col-span-2 md:col-span-1">
                <label className="block text-sm font-medium text-gray-700 mb-2">Tên sản phẩm</label>
                <input 
                  required
                  type="text" 
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500"
                  value={editingProduct?.name || ''}
                  onChange={e => setEditingProduct({...editingProduct, name: e.target.value})}
                />
              </div>
              <div className="col-span-2 md:col-span-1">
                <label className="block text-sm font-medium text-gray-700 mb-2">Thương hiệu</label>
                <input 
                  required
                  type="text" 
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500"
                  value={editingProduct?.brand || ''}
                  onChange={e => setEditingProduct({...editingProduct, brand: e.target.value})}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Giá ($)</label>
                <input 
                  required
                  type="number" 
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500"
                  value={editingProduct?.price || 0}
                  onChange={e => setEditingProduct({...editingProduct, price: Number(e.target.value)})}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Số lượng</label>
                <input 
                  required
                  type="number" 
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500"
                  value={editingProduct?.quantity || 0}
                  onChange={e => setEditingProduct({...editingProduct, quantity: Number(e.target.value)})}
                />
              </div>
              <div className="col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-2">Mô tả</label>
                <textarea 
                  required
                  rows={4}
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500"
                  value={editingProduct?.description || ''}
                  onChange={e => setEditingProduct({...editingProduct, description: e.target.value})}
                />
              </div>
              <div className="col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-2">URL Hình ảnh</label>
                <input 
                  required
                  type="text" 
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500"
                  value={editingProduct?.image || ''}
                  onChange={e => setEditingProduct({...editingProduct, image: e.target.value})}
                />
              </div>
              <div className="col-span-2 pt-4">
                <button type="submit" className="w-full bg-indigo-600 text-white font-bold py-4 rounded-xl flex items-center justify-center hover:bg-indigo-700 transition-all">
                  <Save className="w-5 h-5 mr-2" /> Lưu sản phẩm
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
