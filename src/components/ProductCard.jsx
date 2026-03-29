import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();

  const handleAddToCart = () => {
    addToCart(product);
    // Silent notification for Cyberpunk feel in production, or small toast
    alert(`[SYSTEM] ${product.name} acquired.`);
  };

  const renderRating = (rating) => {
    return (
      <div className="flex space-x-1">
        {[1, 2, 3, 4, 5].map((i) => (
          <div 
            key={i} 
            className={`w-2 h-2 ${i <= rating ? 'bg-primary shadow-[0_0_5px_theme(colors.primary)]' : 'bg-gray-800'} transform rotate-45`}
          ></div>
        ))}
      </div>
    );
  };

  return (
    <div className="group bg-panel relative border-t-2 border-l-2 border-r border-b border-t-primary border-l-primary border-r-gray-800 border-b-gray-800 flex flex-col hover:border-r-primary hover:border-b-primary hover:shadow-neon transition-all duration-300">
      {/* Decorative top right corner */}
      <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-primary/50 group-hover:border-primary transition-colors"></div>
      
      <div className="p-4 flex-1 flex flex-col">
        <div className="relative mb-4 overflow-hidden bg-black/50 aspect-square flex items-center justify-center border border-gray-800 group-hover:border-primary/50 transition-colors">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=600&q=80')] bg-cover opacity-10 mix-blend-overlay"></div>
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover filter brightness-90 contrast-125 group-hover:brightness-110 group-hover:scale-105 transition-all duration-500"
            onError={(e) => {
              e.target.src = 'https://via.placeholder.com/300x300/0d0d1a/00f0ff?text=MALFUNCTION';
            }}
          />
          <div className="absolute top-2 left-2 bg-dark-bg/80 border border-primary px-2 py-0.5 text-[10px] font-mono text-primary group-hover:bg-primary group-hover:text-dark-bg transition-colors">
            {product.availability === 'In Stock' ? 'ONLINE' : 'OFFLINE'}
          </div>
        </div>

        <div className="mb-2 flex items-center justify-between">
          <span className="text-[10px] text-gray-500 font-mono uppercase tracking-widest">{product.category}</span>
          <div className="text-[10px] text-primary font-mono">{product.rating} / 5.0</div>
        </div>

        <h3 className="text-xl font-display font-bold mb-2 text-white line-clamp-2 uppercase tracking-wide group-hover:text-primary transition-colors">{product.name}</h3>
        
        <div className="mt-auto pt-4 flex items-end justify-between border-t border-gray-800 mb-4 group-hover:border-primary/30 transition-colors">
          <div>
            <div className="text-xs text-secondary font-mono mb-1">CREDITS_</div>
            <p className="text-2xl font-display font-black text-white">
              {product.price.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              <span className="text-primary text-sm font-light ml-1">C</span>
            </p>
          </div>
          {renderRating(product.rating)}
        </div>

        <div className="flex gap-2">
          <Link
            to={`/product/${product.id}`}
            className="flex-1 bg-transparent border border-gray-600 text-gray-300 px-3 py-2 text-center font-mono text-xs hover:border-primary hover:text-primary transition-colors uppercase"
          >
            [ INFO ]
          </Link>
          <button
            onClick={handleAddToCart}
            className="flex-1 bg-primary/10 border border-primary text-primary px-3 py-2 font-mono text-xs hover:bg-primary hover:text-dark-bg hover:shadow-neon transition-all font-bold uppercase"
          >
            [ EQUIP ]
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
