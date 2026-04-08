import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiShoppingBag, FiHeart, FiStar, FiEye } from 'react-icons/fi';
import { useCart } from '../context/CartContext';
import { formatPrice } from '../utils/format';

const ProductCard = ({ product, index = 0 }) => {
  const { addToCart } = useCart();

  const getTagStyle = (tag) => {
    const styles = {
      bestseller: 'bg-saffron-500 text-white',
      new: 'bg-emerald-500 text-white',
      popular: 'bg-blue-500 text-white',
      premium: 'bg-purple-500 text-white',
      healthy: 'bg-green-500 text-white',
      spicy: 'bg-red-500 text-white',
      party: 'bg-pink-500 text-white',
    };
    return styles[tag] || 'bg-neutral-500 text-white';
  };

  const discount = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      className="surface-card group relative flex h-full flex-col overflow-hidden transition-all duration-500 hover:shadow-[0_10px_35px_-8px_rgba(212,160,23,0.16)]"
    >
      <div className="absolute left-3 top-3 z-10 flex flex-wrap items-center gap-1.5">
        {product.tags?.slice(0, 1).map((tag, i) => (
          <span key={i} className={`${getTagStyle(tag)} rounded-full px-2.5 py-0.5 text-[10px] font-heading font-semibold uppercase tracking-wider`}>
            {tag}
          </span>
        ))}
        {discount > 0 && (
          <span className="rounded-full bg-red-500 px-2 py-0.5 text-[10px] font-heading font-bold text-white">
            -{discount}%
          </span>
        )}
      </div>

      {/* Wishlist & Quick View */}
      <div className="absolute top-3 right-3 z-10 flex flex-col gap-1.5 opacity-0 group-hover:opacity-100 translate-x-2 group-hover:translate-x-0 transition-all duration-300">
        <button className="w-8 h-8 flex items-center justify-center bg-white/90 backdrop-blur rounded-full text-neutral-400 hover:text-red-500 hover:bg-white transition-colors shadow-md">
          <FiHeart size={14} />
        </button>
        <Link
          to={`/product/${product.slug}`}
          className="w-8 h-8 flex items-center justify-center bg-white/90 backdrop-blur rounded-full text-neutral-400 hover:text-saffron-600 hover:bg-white transition-colors shadow-md"
        >
          <FiEye size={14} />
        </Link>
      </div>

      {/* Image */}
      <Link
        to={`/product/${product.slug}`}
        className="relative block aspect-square w-full cursor-pointer overflow-hidden bg-linear-to-b from-neutral-50 to-saffron-50/30"
      >
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
        />
      </Link>

      {/* Content */}
      <div className="flex min-w-0 grow flex-col p-4 sm:p-5">
        <div className="mb-3 flex items-center gap-1">
          <div className="flex items-center gap-0.5">
            {[...Array(5)].map((_, i) => (
              <FiStar
                key={i}
                size={11}
                className={i < Math.floor(product.rating) ? 'text-saffron-400 fill-saffron-400' : 'text-neutral-200'}
              />
            ))}
          </div>
          <span className="text-xs text-neutral-400 font-heading">({product.reviews})</span>
        </div>

        <Link to={`/product/${product.slug}`} className="block min-w-0">
          <h3 className="mb-2 font-display text-lg font-bold leading-tight text-neutral-900 transition-colors hover:text-saffron-600 sm:text-xl">
            {product.name}
          </h3>
        </Link>
        <p className="mb-4 grow font-body text-sm leading-relaxed text-neutral-500 line-clamp-2">
          {product.shortDesc}
        </p>

        <div className="mt-auto flex items-center justify-between gap-3 border-t border-neutral-100 pt-3">
          <div className="flex items-baseline gap-1.5">
            <span className="font-heading font-bold text-lg text-neutral-900">{formatPrice(product.price)}</span>
            {product.originalPrice > product.price && (
              <span className="font-heading text-xs text-neutral-400 line-through">{formatPrice(product.originalPrice)}</span>
            )}
          </div>
          <button
            onClick={() => addToCart(product)}
            className="bg-neutral-900 text-white w-9 h-9 rounded-full flex items-center justify-center hover:bg-saffron-600 transition-all duration-300 transform hover:scale-110 active:scale-95 shadow-sm"
          >
            <FiShoppingBag size={14} />
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default ProductCard;
