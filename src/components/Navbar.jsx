import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const Navbar = () => {
  const { cart } = useCart();
  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { to: '/', label: 'NEXUS_CORE' },
    { to: '/products', label: 'HARDWARE' },
    { to: '/about', label: 'MANIFESTO' },
    { to: '/contact', label: 'COMMS' },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b border-primary/20 ${
      isScrolled ? 'bg-panel/90 shadow-neon backdrop-blur-md' : 'bg-dark-bg/80 backdrop-blur-sm'
    }`}>
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center py-5">
          <Link
            to="/"
            className="text-2xl font-display font-black tracking-widest text-white drop-shadow-[0_0_8px_rgba(0,240,255,0.8)] flex items-center gap-2 group"
          >
            <span className="text-primary group-hover:animate-pulse">///</span>
            NEXUS
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-12 items-center font-display text-sm tracking-widest">
            {navLinks.map(link => (
              <Link
                key={link.to}
                to={link.to}
                className={`relative transition-all duration-300 hover:text-primary ${
                  location.pathname === link.to
                    ? 'text-primary drop-shadow-[0_0_5px_rgba(0,240,255,0.8)]' 
                    : 'text-gray-400'
                }`}
              >
                {link.label}
              </Link>
            ))}
            <Link
              to="/cart"
              className="group flex items-center gap-2 border border-primary/50 bg-primary/10 hover:bg-primary/20 hover:shadow-neon px-4 py-2 rounded-sm transition-all duration-300"
            >
              <span className="text-primary group-hover:animate-pulse">INVENTORY</span>
              <span className="bg-primary text-dark-bg font-bold px-2 py-0.5 rounded-sm">{cartCount}</span>
            </Link>
            <Link
              to="/checkout"
              className="text-gray-400 hover:text-primary transition-all duration-300 hover:shadow-neon py-2"
            >
              UPLINK
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-primary p-2 border border-primary/30 rounded-sm hover:bg-primary/20 transition-colors"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <svg className="w-6 h-6 drop-shadow-[0_0_5px_rgba(0,240,255,0.8)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={
                isMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"
              } />
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden pb-6 border-t border-primary/30 bg-panel/95 backdrop-blur-md">
            <div className="flex flex-col space-y-4 pt-6 font-display tracking-widest">
              {navLinks.map(link => (
                <Link
                  key={link.to}
                  to={link.to}
                  className={`px-4 py-2 border-l-2 transition-all ${
                    location.pathname === link.to ? 'border-primary text-primary bg-primary/10' : 'border-transparent text-gray-400'
                  }`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
              <Link
                to="/cart"
                className="px-4 py-2 border-l-2 border-transparent text-gray-400 hover:text-primary hover:border-primary"
                onClick={() => setIsMenuOpen(false)}
              >
                INVENTORY [{cartCount}]
              </Link>
              <Link
                to="/checkout"
                className="px-4 py-2 border-l-2 border-transparent text-gray-400 hover:text-accent hover:border-accent"
                onClick={() => setIsMenuOpen(false)}
              >
                UPLINK
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
