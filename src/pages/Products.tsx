import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, Filter, SlidersHorizontal } from 'lucide-react';
import { db } from '../services/db';

export default function Products() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedBrand, setSelectedBrand] = useState('All');
  const [priceRange, setPriceRange] = useState(500);

  const products = db.getProducts();
  const brands = ['All', ...Array.from(new Set(products.map(p => p.brand)))];

  const filteredProducts = products.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                         p.brand.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesBrand = selectedBrand === 'All' || p.brand === selectedBrand;
    const matchesPrice = p.price <= priceRange;
    return matchesSearch && matchesBrand && matchesPrice;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="flex flex-col md:flex-row gap-8">
        {/* Sidebar Filters */}
        <aside className="w-full md:w-64 space-y-8">
          <div>
            <h3 className="text-lg font-bold mb-4 flex items-center">
              <Search className="w-5 h-5 mr-2" /> Tìm kiếm
            </h3>
            <div className="relative">
              <input 
                type="text"
                placeholder="Tên nước hoa, thương hiệu..."
                className="w-full pl-4 pr-10 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-4 flex items-center">
              <Filter className="w-5 h-5 mr-2" /> Thương hiệu
            </h3>
            <div className="space-y-2">
              {brands.map(brand => (
                <label key={brand} className="flex items-center space-x-3 cursor-pointer group">
                  <input 
                    type="radio" 
                    name="brand" 
                    className="w-4 h-4 text-indigo-600 focus:ring-indigo-500"
                    checked={selectedBrand === brand}
                    onChange={() => setSelectedBrand(brand)}
                  />
                  <span className={`text-gray-600 group-hover:text-indigo-600 ${selectedBrand === brand ? 'font-bold text-indigo-600' : ''}`}>
                    {brand}
                  </span>
                </label>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-4 flex items-center">
              <SlidersHorizontal className="w-5 h-5 mr-2" /> Giá tối đa: ${priceRange}
            </h3>
            <input 
              type="range" 
              min="0" 
              max="1000" 
              step="10"
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
              value={priceRange}
              onChange={(e) => setPriceRange(Number(e.target.value))}
            />
            <div className="flex justify-between text-xs text-gray-500 mt-2">
              <span>$0</span>
              <span>$1000</span>
            </div>
          </div>
        </aside>

        {/* Product Grid */}
        <div className="flex-grow">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-2xl font-bold">Danh sách sản phẩm ({filteredProducts.length})</h2>
          </div>

          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredProducts.map(product => (
                <div key={product.id} className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                  <Link to={`/product/${product.id}`}>
                    <div className="h-64 overflow-hidden">
                      <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="p-6">
                      <p className="text-xs text-gray-500 uppercase tracking-widest font-bold mb-1">{product.brand}</p>
                      <h3 className="text-lg font-bold mb-2">{product.name}</h3>
                      <div className="flex justify-between items-center">
                        <span className="text-xl font-black text-indigo-600">${product.price}</span>
                        <span className={`text-xs px-2 py-1 rounded-full ${product.quantity > 0 ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                          {product.quantity > 0 ? 'Còn hàng' : 'Hết hàng'}
                        </span>
                      </div>
                    </div>
                  </Link>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-20 bg-white rounded-2xl border border-dashed border-gray-300">
              <Search className="w-12 h-12 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-500 text-lg">Không tìm thấy sản phẩm nào phù hợp.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
