import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight, Star, Shield, Truck } from 'lucide-react';
import { db } from '../services/db';

export default function Home() {
  const featuredProducts = db.getProducts().filter(p => p.isFeatured);

  return (
    <div className="space-y-20 pb-20">
      {/* Hero Section */}
      <section className="relative h-[80vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&q=80&w=1920" 
            className="w-full h-full object-cover brightness-50"
            alt="Hero"
          />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-white">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-7xl font-extrabold mb-6 tracking-tight">
              Đánh Thức <br />
              <span className="text-indigo-400">Cảm Xúc</span>
            </h1>
            <p className="text-xl md:text-2xl mb-10 max-w-2xl text-gray-200">
              Khám phá bộ sưu tập nước hoa cao cấp, mang đến sự tự tin và quyến rũ cho mỗi bước chân của bạn.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/products" className="bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-4 rounded-full font-bold text-lg flex items-center transition-all transform hover:scale-105">
                Mua ngay <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
              <Link to="/about" className="bg-white/10 hover:bg-white/20 backdrop-blur-md text-white border border-white/30 px-8 py-4 rounded-full font-bold text-lg transition-all">
                Tìm hiểu thêm
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section className="max-w-7xl mx-auto px-4 grid md:grid-cols-3 gap-10">
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 text-center">
          <div className="bg-indigo-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
            <Star className="text-indigo-600 w-8 h-8" />
          </div>
          <h3 className="text-xl font-bold mb-3">Chất lượng cao cấp</h3>
          <p className="text-gray-600">Cam kết 100% hàng chính hãng từ các thương hiệu danh tiếng.</p>
        </div>
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 text-center">
          <div className="bg-indigo-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
            <Truck className="text-indigo-600 w-8 h-8" />
          </div>
          <h3 className="text-xl font-bold mb-3">Giao hàng nhanh</h3>
          <p className="text-gray-600">Miễn phí vận chuyển cho đơn hàng trên 2.000.000đ.</p>
        </div>
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 text-center">
          <div className="bg-indigo-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
            <Shield className="text-indigo-600 w-8 h-8" />
          </div>
          <h3 className="text-xl font-bold mb-3">Bảo mật thanh toán</h3>
          <p className="text-gray-600">Hệ thống thanh toán an toàn, bảo mật thông tin khách hàng.</p>
        </div>
      </section>

      {/* Featured Products */}
      <section className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-3xl font-bold mb-2">Sản phẩm nổi bật</h2>
            <p className="text-gray-500">Những lựa chọn được yêu thích nhất tuần này</p>
          </div>
          <Link to="/products" className="text-indigo-600 font-bold flex items-center hover:underline">
            Xem tất cả <ArrowRight className="ml-1 w-4 h-4" />
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredProducts.map((product) => (
            <motion.div 
              key={product.id}
              whileHover={{ y: -10 }}
              className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 group"
            >
              <Link to={`/product/${product.id}`}>
                <div className="relative h-80 overflow-hidden">
                  <img 
                    src={product.image} 
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute top-4 left-4 bg-indigo-600 text-white text-xs font-bold px-3 py-1 rounded-full">
                    HOT
                  </div>
                </div>
                <div className="p-6">
                  <p className="text-sm text-gray-500 mb-1">{product.brand}</p>
                  <h3 className="text-xl font-bold mb-2 group-hover:text-indigo-600 transition-colors">{product.name}</h3>
                  <p className="text-2xl font-black text-indigo-600">${product.price}</p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
