import React from 'react';
import { Product } from '../types';
import { useCart } from '../context/CartContext';
import { Plus, Check } from 'lucide-react';
import { motion } from 'motion/react';
import { useConfig } from '../context/ConfigContext';
import { buildProductOrderMessage } from '../utils/whatsapp';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart, removeFromCart, isInCart, clearCart } = useCart();
  const selected = isInCart(product.id);
  const { config } = useConfig();

  if (!config) return null;

  const handleOrderViaWhatsApp = () => {
    const encodedMessage = buildProductOrderMessage(product, config.shop.whatsappMessage);
    const whatsappUrl = `https://wa.me/${config.shop.whatsappNumber}?text=${encodedMessage}`;
    window.open(whatsappUrl, '_blank');
    clearCart(); // Clear the cart after sending the message
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="group"
    >
      <div className="relative aspect-[3/4] overflow-hidden bg-gray-100 rounded-lg">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors" />
        {product.discount && (
          <div className="absolute top-2 left-2 bg-red-500 text-white text-[9px] font-bold px-2 py-1 rounded-full shadow-lg">
            -{product.discount}%
          </div>
        )}
        <button
          onClick={() => selected ? removeFromCart(product.id) : addToCart(product)}
          className={`absolute bottom-4 right-4 p-3 rounded-full shadow-lg transition-all transform ${
            selected ? 'text-white' : 'bg-white text-black hover:scale-110'
          }`}
          style={selected ? { backgroundColor: 'var(--accent-color)' } : {}}
        >
          {selected ? <Check size={20} /> : <Plus size={20} />}
        </button>
      </div>
      <div className="mt-2 flex justify-between items-start">
        <div>
          <h3 className="text-[11px] font-bold text-gray-900 leading-tight">{product.name}</h3>
          <p className="mt-0.5 text-[9px] text-gray-400 uppercase tracking-wider">{product.category}</p>
        </div>
        <p className="text-[11px] font-bold text-gray-900">
          {product.originalPrice && (
            <span className="text-[9px] text-gray-400 line-through mr-1 font-normal">
              ₹{product.originalPrice}
            </span>
          )}
          ₹{product.price}
        </p>
      </div>
      <a
        onClick={handleOrderViaWhatsApp}
        className="mt-2 inline-block text-[11px] text-green-500 hover:underline cursor-pointer"
      >
        Order via WhatsApp
      </a>
    </motion.div>
  );
};

export default ProductCard;
