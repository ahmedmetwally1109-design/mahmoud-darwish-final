import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import productsDataJson from '../data/products.json';

const ProductDetails = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const { addToCart } = useCart();

  useEffect(() => {
    // Simulated load time for visual effect
    setTimeout(() => {
      const foundProduct = productsDataJson.find(p => p.id === parseInt(id));
      setProduct(foundProduct || null);
      setLoading(false);
    }, 500);
  }, [id]);

  if (loading) return (
    <div className="flex flex-col justify-center items-center py-40 min-h-screen bg-dark-bg space-y-4">
      <div className="w-16 h-16 border border-primary/30 border-t-primary rounded-full animate-spin"></div>
      <p className="text-primary font-mono animate-pulse tracking-widest">FETCHING_DATA_STREAM...</p>
    </div>
  );

  if (!product) return (
    <div className="text-center py-40 min-h-screen bg-dark-bg text-white font-mono">
      <h2 className="text-4xl font-display font-black text-accent mb-4">ACCESS_DENIED</h2>
      <p className="text-gray-400 mb-8">Item does not exist in the database.</p>
      <Link to="/products" className="text-primary hover:underline">[ Return to Archive ]</Link>
    </div>
  );

  return (
    <div className="container mx-auto p-6 min-h-screen bg-dark-bg text-white font-mono max-w-6xl">
      <div className="text-sm text-gray-500 mb-8 uppercase tracking-widest">
        <Link to="/" className="hover:text-primary transition-colors">SYS_ROOT</Link>
        <span className="mx-2">/</span>
        <Link to="/products" className="hover:text-primary transition-colors">HARDWARE</Link>
        <span className="mx-2">/</span>
        <span className="text-primary">{product.category}</span>
        <span className="mx-2">/</span>
        <span className="text-white">{product.name}</span>
      </div>

      <div className="bg-panel border border-primary/20 flex flex-col md:flex-row relative overflow-hidden group">
        {/* Glow effect */}
        <div className="absolute -inset-1 bg-gradient-to-r from-primary to-secondary opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-1000 -z-10"></div>
        
        {/* Image Section */}
        <div className="md:w-1/2 relative bg-black/50 overflow-hidden border-r border-gray-800">
          <div className="absolute inset-0 bg-primary/5 mix-blend-overlay z-10 pointer-events-none"></div>
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover min-h-[400px] filter brightness-90 contrast-125 select-none"
            onError={(e) => { e.target.src = 'https://via.placeholder.com/600x600/0d0d1a/00f0ff?text=IMAGE_ERROR'; }}
          />
          <div className="absolute bottom-4 left-4 bg-dark-bg/80 border border-primary px-3 py-1 text-primary text-xs z-20">
            ID: #{product.id.toString().padStart(4, '0')}
          </div>
        </div>

        {/* Details Section */}
        <div className="md:w-1/2 p-10 flex flex-col justify-between relative">
          <div className="absolute top-0 right-0 w-16 h-16 border-t border-r border-primary/50 opacity-50"></div>
          
          <div>
            <div className="flex justify-between items-start mb-4">
              <span className="text-xs uppercase tracking-widest text-secondary border border-secondary px-2 py-1 bg-secondary/10">
                {product.category}
              </span>
              <span className="text-xs font-bold text-gray-500 tracking-widest">
                [ {product.rating} / 5.0 ]
              </span>
            </div>

            <h1 className="text-4xl md:text-5xl font-display font-black text-white uppercase tracking-wider mb-6 leading-none">
              {product.name}
            </h1>

            <p className="text-gray-400 leading-relaxed mb-8 border-l-2 border-gray-700 pl-4 text-sm font-light">
              {product.description}
            </p>

            <div className="flex items-center gap-4 mb-8">
              <div className="flex-1 border-b border-gray-800 border-dashed"></div>
              <p className="text-4xl font-display font-black text-white px-4">
                {product.price.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                <span className="text-primary text-xl ml-2 font-mono">C</span>
              </p>
            </div>
          </div>

          <div className="mt-8 space-y-4">
            <div className={`p-4 border text-sm uppercase tracking-widest font-bold flex justify-between
              ${product.availability === 'In Stock' ? 'border-neon-green/30 bg-neon-green/5 text-neon-green' : 'border-accent/30 bg-accent/5 text-accent'}
            `}>
              <span>Status:</span>
              <span>{product.availability === 'In Stock' ? 'AVAILABLE_FOR_DEPLOYMENT' : 'UNAVAILABLE'}</span>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <button
                onClick={() => {
                  addToCart(product);
                  alert(`[SYSTEM] ${product.name} locked into secure transport.`)
                }}
                disabled={product.availability !== 'In Stock'}
                className="flex-1 bg-primary border-2 border-primary text-dark-bg font-display font-bold py-4 px-6 hover:bg-white hover:border-white transition-all shadow-neon disabled:opacity-50 disabled:cursor-not-allowed uppercase tracking-widest flex items-center justify-center gap-2"
              >
                <span>[</span> REQUISITION ITEMS <span>]</span>
              </button>
              
              <Link
                to="/cart"
                className="flex-1 bg-transparent border-2 border-gray-700 text-white font-display font-bold py-4 px-6 hover:border-primary hover:text-primary transition-all uppercase tracking-widest text-center"
              >
                OPEN INVENTORY
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
