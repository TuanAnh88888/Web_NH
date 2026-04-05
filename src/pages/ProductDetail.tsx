import { useParams, useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { ShoppingCart, ArrowLeft, Star, ShieldCheck, Truck } from 'lucide-react';
import { db, Product } from '../services/db';
import { useCart } from '../context/CartContext';
import { motion } from 'motion/react';

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [product, setProduct] = useState<Product | null>(null);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    const p = db.getProducts().find(item => item.id === id);
    if (p) setProduct(p);
  }, [id]);

  if (!product) return <div className="text-center py-20">Sản phẩm không tồn tại.</div>;

  const handleAddToCart = () => {
    addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      quantity: quantity,
      image: product.image
    });
    alert('Đã thêm vào giỏ hàng!');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <button onClick={() => navigate(-1)} className="flex items-center text-gray-500 hover:text-indigo-600 mb-8 transition-colors">
        <ArrowLeft className="w-5 h-5 mr-2" /> Quay lại
      </button>

      <div className="grid md:grid-cols-2 gap-16 items-start">
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          className="rounded-3xl overflow-hidden shadow-2xl"
        >
          <img src={product.image} alt={product.name} className="w-full aspect-square object-cover" />
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          className="space-y-8"
        >
          <div>
            <p className="text-indigo-600 font-bold tracking-widest uppercase text-sm mb-2">{product.brand}</p>
            <h1 className="text-4xl font-extrabold text-gray-900 mb-4">{product.name}</h1>
            <div className="flex items-center space-x-4">
              <div className="flex text-yellow-400">
                {[...Array(5)].map((_, i) => <Star key={i} className="w-5 h-5 fill-current" />)}
              </div>
              <span className="text-gray-400 text-sm">(128 đánh giá)</span>
            </div>
          </div>

          <p className="text-3xl font-black text-indigo-600">${product.price}</p>

          <p className="text-gray-600 leading-relaxed text-lg">
            {product.description}
          </p>

          <div className="flex items-center space-x-6">
            <div className="flex items-center border border-gray-200 rounded-xl overflow-hidden">
              <button 
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="px-4 py-3 bg-gray-50 hover:bg-gray-100 transition-colors"
              >
                -
              </button>
              <span className="px-6 py-3 font-bold">{quantity}</span>
              <button 
                onClick={() => setQuantity(quantity + 1)}
                className="px-4 py-3 bg-gray-50 hover:bg-gray-100 transition-colors"
              >
                +
              </button>
            </div>
            <button 
              onClick={handleAddToCart}
              className="flex-grow bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-4 rounded-xl shadow-lg shadow-indigo-200 flex items-center justify-center transition-all transform hover:scale-[1.02]"
            >
              <ShoppingCart className="w-5 h-5 mr-2" /> Thêm vào giỏ hàng
            </button>
          </div>

          <div className="grid grid-cols-2 gap-4 pt-8 border-t border-gray-100">
            <div className="flex items-center text-sm text-gray-500">
              <ShieldCheck className="w-5 h-5 mr-2 text-green-500" /> Bảo hành 12 tháng
            </div>
            <div className="flex items-center text-sm text-gray-500">
              <Truck className="w-5 h-5 mr-2 text-indigo-500" /> Giao hàng toàn quốc
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
