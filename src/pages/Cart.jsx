import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const Cart = () => {
  const { cart, removeFromCart, updateQuantity, clearCart } = useCart();

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  if (cart.length === 0) {
    return (
      <div className="container mx-auto p-6 min-h-screen bg-dark-bg text-white font-mono flex flex-col items-center justify-center">
        <div className="text-6xl text-gray-700 mb-6 font-display font-black">∅</div>
        <h2 className="text-3xl font-display uppercase tracking-widest mb-4">Inventory Empty</h2>
        <p className="text-gray-500 mb-8 border-b border-gray-800 pb-2">Your secure transport container currently holds 0 active items.</p>
        <Link 
          to="/products"
          className="border border-primary text-primary px-8 py-4 hover:bg-primary hover:text-dark-bg transition-colors font-bold tracking-widest uppercase shadow-[0_0_15px_rgba(0,240,255,0.2)]"
        >
          [ ACCESS HARDWARE ARCHIVE ]
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto p-6 min-h-screen max-w-6xl bg-dark-bg text-white py-12">
      <h1 className="text-3xl font-display font-black uppercase tracking-widest mb-2 border-b-2 border-primary pb-4 inline-block shadow-[0_4px_0_-2px_rgba(0,240,255,1)]">
        SECURE_<span className="text-primary">INVENTORY</span>
      </h1>
      <p className="text-gray-500 font-mono text-xs mb-10 tracking-widest">
        Total items tracked: {cart.length}.
      </p>

      <div className="flex flex-col lg:flex-row gap-10">
        <div className="lg:w-2/3 space-y-4">
          {cart.map(item => (
            <div key={item.id} className="bg-panel border border-gray-800 flex flex-col sm:flex-row p-4 gap-6 group hover:border-primary/50 transition-colors relative overflow-hidden">
               {/* Cyber lines decor */}
              <div className="absolute top-0 left-0 w-1 h-full bg-primary/20 group-hover:bg-primary transition-colors"></div>

              <div className="sm:w-32 h-32 shrink-0 bg-black/50 border border-gray-800">
                <img src={item.image} alt={item.name} className="w-full h-full object-cover filter brightness-90 contrast-125 opacity-80 mix-blend-screen" />
              </div>
              
              <div className="flex-1 flex flex-col justify-between font-mono">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-xl font-display font-bold uppercase tracking-wide text-white group-hover:text-primary transition-colors">{item.name}</h3>
                    <p className="text-xs text-gray-500 mt-1">CLASS: {item.category}</p>
                  </div>
                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="text-gray-500 hover:text-accent border border-transparent hover:border-accent px-2 py-1 text-xs transition-colors"
                  >
                    [ PURGE ]
                  </button>
                </div>
                
                <div className="flex items-center justify-between mt-4 border-t border-gray-800 pt-4">
                  <div className="flex items-center gap-4 bg-dark-bg border border-gray-700 p-1">
                    <button
                      onClick={() => updateQuantity(item.id, Math.max(1, item.quantity - 1))}
                      className="w-8 h-8 flex items-center justify-center text-gray-400 hover:text-primary hover:bg-primary/10 transition-colors"
                    >
                      -
                    </button>
                    <span className="w-8 text-center text-white">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className="w-8 h-8 flex items-center justify-center text-gray-400 hover:text-primary hover:bg-primary/10 transition-colors"
                    >
                      +
                    </button>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-gray-500">UNIT: {item.price}C</p>
                    <p className="text-xl font-display font-bold text-white">{(item.price * item.quantity).toFixed(2)} <span className="text-primary text-sm font-light">C</span></p>
                  </div>
                </div>
              </div>
            </div>
          ))}
          
          <div className="flex justify-end pt-4">
            <button
              onClick={clearCart}
              className="text-gray-500 hover:text-accent font-mono text-sm uppercase tracking-widest border-b border-transparent hover:border-accent pb-1 transition-all"
            >
              / FORMAT_DRIVE (Clear All)
            </button>
          </div>
        </div>

        <div className="lg:w-1/3">
          <div className="bg-panel border border-primary/30 p-8 sticky top-28 filter drop-shadow-lg shadow-[0_0_20px_rgba(0,240,255,0.05)]">
            <h2 className="text-xl font-display font-black uppercase tracking-widest border-b border-gray-700 pb-4 mb-6">
              TRANSACTION_SUMMARY
            </h2>
            
            <div className="space-y-4 font-mono text-sm text-gray-400 mb-8 border-b border-gray-700 pb-8">
              <div className="flex justify-between">
                <span>SUBTOTAL_</span>
                <span className="text-white">{total.toFixed(2)}C</span>
              </div>
              <div className="flex justify-between text-neon-green">
                <span>EST_TAXES [SYS.WAIVED]</span>
                <span>0.00C</span>
              </div>
              <div className="flex justify-between">
                <span>SHIPPING [SECURE_DRONE]</span>
                <span className="text-white">COMPLIMENTARY</span>
              </div>
            </div>

            <div className="flex justify-between items-end mb-8 font-mono">
              <span className="text-sm text-primary uppercase tracking-widest">TOTAL_CREDITS_REQUIRED</span>
              <span className="text-4xl font-display font-black text-white">
                {total.toFixed(2)}<span className="text-primary text-xl ml-1 font-light">C</span>
              </span>
            </div>

            <Link
              to="/checkout"
              className="w-full flex items-center justify-center gap-3 bg-primary text-dark-bg py-4 font-display font-bold uppercase tracking-widest hover:bg-white transition-colors border border-primary hover:border-white shadow-neon"
            >
              <span>INITIATE UPLINK</span> {'>'}
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
