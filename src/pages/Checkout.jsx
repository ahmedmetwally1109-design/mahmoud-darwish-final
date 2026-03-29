import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const Checkout = () => {
  const { cart, clearCart } = useCart();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    address: '',
    city: '',
    zipCode: '',
    cardName: '',
    cardNumber: '',
    expDate: '',
    cvv: ''
  });

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('[SYSTEM_UPLINK] Transfer Authorized. Commencing dark-web delivery protocols.');
    clearCart();
    navigate('/');
  };

  if (cart.length === 0) {
    navigate('/cart');
    return null;
  }

  return (
    <div className="container mx-auto p-6 min-h-screen max-w-4xl bg-dark-bg text-white font-mono py-12">
      <div className="flex items-center gap-4 mb-10">
        <div className="w-12 h-1 bg-primary/30"></div>
        <h1 className="text-3xl font-display font-black uppercase tracking-widest text-white shadow-[0_0_15px_rgba(0,240,255,0.1)] py-2 px-4 border border-primary/20">
          UPLINK_<span className="text-primary">ESTABLISHED</span>
        </h1>
        <div className="flex-1 h-px bg-primary/30"></div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-2 space-y-8">
          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Delivery Info */}
            <div className="bg-panel border border-gray-800 p-8 shadow-[0_0_20px_rgba(0,0,0,0.5)]">
              <h2 className="text-xl font-display font-bold uppercase tracking-widest mb-6 border-b border-gray-700 pb-2 text-primary">
                1. DROP_POINT_COORDINATES
              </h2>
              
              <div className="space-y-4 text-sm text-gray-400">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="uppercase tracking-widest">Handler_Alias</label>
                    <input
                      required type="text" name="name"
                      onChange={handleInputChange}
                      className="w-full bg-dark-bg border border-gray-700 p-3 mt-1 text-white focus:outline-none focus:border-primary focus:shadow-neon transition-colors"
                      placeholder="Ghost_Protocol"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="uppercase tracking-widest">Encrypted_Comm_Link</label>
                    <input
                      required type="email" name="email"
                      onChange={handleInputChange}
                      className="w-full bg-dark-bg border border-gray-700 p-3 mt-1 text-white focus:outline-none focus:border-primary focus:shadow-neon transition-colors"
                      placeholder="cipher@net.grid"
                    />
                  </div>
                </div>
                
                <div className="space-y-1">
                  <label className="uppercase tracking-widest">Physical_Spatials</label>
                  <input
                    required type="text" name="address"
                    onChange={handleInputChange}
                    className="w-full bg-dark-bg border border-gray-700 p-3 mt-1 text-white focus:outline-none focus:border-primary focus:shadow-neon transition-colors"
                    placeholder="Sector 4, Level 9, Block B"
                  />
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                   <div className="space-y-1">
                    <label className="uppercase tracking-widest">Zone</label>
                    <input
                      required type="text" name="city"
                      onChange={handleInputChange}
                      className="w-full bg-dark-bg border border-gray-700 p-3 mt-1 text-white focus:outline-none focus:border-primary focus:shadow-neon transition-colors"
                      placeholder="Neo-Tokyo"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="uppercase tracking-widest">Grid_Code</label>
                    <input
                      required type="text" name="zipCode"
                      onChange={handleInputChange}
                      className="w-full bg-dark-bg border border-gray-700 p-3 mt-1 text-white focus:outline-none focus:border-primary focus:shadow-neon transition-colors"
                      placeholder="104-B"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Payment Info */}
            <div className="bg-panel border border-gray-800 p-8 shadow-[0_0_20px_rgba(0,0,0,0.5)]">
              <h2 className="text-xl font-display font-bold uppercase tracking-widest mb-6 border-b border-gray-700 pb-2 text-secondary">
                2. CREDIT_AUTHORIZATION
              </h2>
              
              <div className="space-y-4 text-sm text-gray-400">
                <div className="space-y-1">
                  <label className="uppercase tracking-widest">Neural_Account_ID</label>
                  <input
                    required type="text" name="cardNumber" pattern="\d{16}" title="16 digit numeric ID"
                    onChange={handleInputChange}
                    className="w-full bg-dark-bg border border-gray-700 p-3 mt-1 text-white focus:outline-none focus:border-secondary focus:shadow-[0_0_10px_rgba(112,0,255,0.4)] transition-colors font-mono tracking-widest"
                    placeholder="0000 0000 0000 0000"
                  />
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="uppercase tracking-widest">Decay_Date (MM/YY)</label>
                    <input
                      required type="text" name="expDate"
                      onChange={handleInputChange}
                      className="w-full bg-dark-bg border border-gray-700 p-3 mt-1 text-white focus:outline-none focus:border-secondary focus:shadow-[0_0_10px_rgba(112,0,255,0.4)] transition-colors text-center"
                      placeholder="12/99"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="uppercase tracking-widest">Security_Hash (CVV)</label>
                    <input
                      required type="text" name="cvv" pattern="\d{3,4}"
                      onChange={handleInputChange}
                      className="w-full bg-dark-bg border border-gray-700 p-3 mt-1 text-white focus:outline-none focus:border-secondary focus:shadow-[0_0_10px_rgba(112,0,255,0.4)] transition-colors text-center"
                      placeholder="***"
                      maxLength="4"
                    />
                  </div>
                </div>
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-primary border-2 border-primary text-dark-bg p-5 font-display font-black uppercase tracking-[0.2em] hover:bg-white hover:border-white transition-all shadow-neon text-lg"
            >
              [ EXECUTE_TRANSACTION ]
            </button>
            <p className="text-center text-xs text-gray-600 font-mono tracking-widest uppercase mt-4">
              All transfers are quantum encrypted. No corporate trace.
            </p>
          </form>
        </div>

        <div className="md:col-span-1">
          <div className="bg-panel border border-primary/30 p-6 sticky top-28 shadow-[0_0_20px_rgba(0,240,255,0.05)] text-sm">
            <h2 className="font-display font-bold uppercase tracking-widest mb-6 text-white border-b border-gray-700 pb-2">
              MANIFEST
            </h2>
            
            <div className="space-y-4 mb-6 border-b border-gray-800 pb-6 max-h-[40vh] overflow-y-auto pr-2 custom-scrollbar">
              {cart.map(item => (
                <div key={item.id} className="flex gap-4">
                  <div className="w-12 h-12 bg-dark-bg border border-gray-700 shrink-0">
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover opacity-60 mix-blend-screen" />
                  </div>
                  <div className="flex-1 flex flex-col justify-between font-mono py-1">
                    <div className="flex justify-between items-start text-xs text-gray-300">
                      <span className="truncate max-w-[120px]">{item.name}</span>
                      <span className="text-gray-500 text-[10px]">x{item.quantity}</span>
                    </div>
                    <div className="text-right text-gray-500 mt-1">
                      {(item.price * item.quantity).toFixed(2)}C
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="space-y-2 text-gray-400 font-mono text-xs mb-6 uppercase tracking-widest">
              <div className="flex justify-between">
                <span>Sub-Total_</span>
                <span>{total.toFixed(2)}C</span>
              </div>
              <div className="flex justify-between">
                <span>Stealth_Shipping_</span>
                <span className="text-neon-green">0.00C</span>
              </div>
            </div>
            
            <div className="flex justify-between items-end border-t border-gray-700 pt-4">
              <span className="font-mono text-primary text-xs uppercase tracking-widest">Net_Debit</span>
              <span className="text-2xl font-display font-black text-white">
                {total.toFixed(2)}<span className="text-primary text-sm font-light ml-1">C</span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
