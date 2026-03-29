import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import productsDataJson from '../data/products.json';

const Home = () => {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadProducts = () => {
      try {
        const shuffled = [...productsDataJson].sort(() => 0.5 - Math.random());
        setFeaturedProducts(shuffled.slice(0, 8));
      } catch (error) {
        console.error('Data error:', error);
      } finally {
        setLoading(false);
      }
    };
    loadProducts();
  }, []);

  return (
    <div className="bg-dark-bg text-white">
      {/* Hero Section */}
      <section className="relative bg-dark-bg text-center py-32 md:py-48 px-4 overflow-hidden border-b border-primary/20">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=1920&q=80')] bg-cover bg-center opacity-10" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-dark-bg/80 to-dark-bg" />
        
        <div className="container mx-auto max-w-6xl relative z-10">
          <div className="inline-block border border-primary text-primary px-4 py-1 mb-8 font-display tracking-[0.3em] text-sm animate-pulse bg-primary/10">
            SYSTEM_ONLINE :: VER_9.44.2
          </div>
          <h1 className="text-5xl md:text-8xl font-black font-display mb-6 tracking-tight drop-shadow-[0_0_25px_rgba(0,240,255,0.4)]">
            UPGRADE YOUR <br/> <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-secondary to-accent">EXISTENCE</span>
          </h1>
          <p className="text-lg md:text-2xl mb-12 text-gray-400 max-w-3xl mx-auto font-light tracking-wide border-l-4 border-primary pl-6 text-left">
            "Next-generation cybernetic retrofits, military-grade drones, and neural interfaces for the modern transhuman."
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Link
              to="/products"
              className="bg-primary text-dark-bg px-10 py-4 font-display font-bold tracking-widest text-lg hover:bg-white transition-all duration-300 shadow-[0_0_20px_rgba(0,240,255,0.5)] hover:shadow-[0_0_30px_rgba(255,255,255,0.8)] transform hover:-translate-y-1"
            >
              ACCESS HARDWARE
            </Link>
            <Link
              to="/about"
              className="border border-gray-600 text-gray-300 px-10 py-4 font-display font-bold tracking-widest text-lg hover:border-accent hover:text-accent transition-all duration-300"
            >
              READ.MANIFESTO
            </Link>
          </div>
        </div>
      </section>

      {/* Category Grid Section */}
      <section className="py-24 px-6 relative">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(0,240,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(0,240,255,0.03)_1px,transparent_1px)] bg-[size:40px_40px]" />
        
        <div className="container mx-auto relative z-10">
          <div className="flex items-center gap-4 mb-16">
            <div className="h-px bg-primary/50 flex-1" />
            <h2 className="text-3xl md:text-4xl font-display font-bold text-white tracking-[0.2em] border border-primary/30 px-6 py-2 bg-panel shadow-[0_0_15px_rgba(0,240,255,0.2)]">
              DATA.<span className="text-primary">SECTORS</span>
            </h2>
            <div className="h-px bg-primary/50 flex-1" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
            {[
              {title: 'IMPLANTS', desc: 'Skeletal & Sub-Dermal', icon: '///I', link: 'Implants', color: 'primary'},
              {title: 'DRONES', desc: 'Surveillance & Combat', icon: '///D', link: 'Drones', color: 'secondary'},
              {title: 'NEUROLINKS', desc: 'Direct Cerebral Access', icon: '///N', link: 'Neurolinks', color: 'neon-green'},
              {title: 'GADGETS', desc: 'Tactical Utilities', icon: '///G', link: 'Gadgets', color: 'accent'},
            ].map((cat, i) => (
              <Link
                key={i}
                to={`/products?category=${cat.link}`}
                className="group relative bg-panel border-l-4 border-gray-800 hover:border-primary p-8 transition-all duration-300 hover:bg-primary/5 hover:-translate-y-2 hover:shadow-neon"
              >
                <div className="text-primary font-display font-light text-xl mb-6 opacity-50 group-hover:opacity-100 transition-opacity">
                  {cat.icon}
                </div>
                <h3 className="text-2xl font-display font-black mb-2 tracking-widest group-hover:text-white transition-colors">
                  {cat.title}
                </h3>
                <p className="text-gray-500 font-mono text-sm tracking-wide">
                  {cat.desc}
                </p>
                <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 text-primary transition-opacity font-mono text-xs">
                  [ACCESS] _
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Hardware */}
      <section className="py-24 px-6 bg-panel/30 border-t border-b border-primary/10">
        <div className="container mx-auto">
          <h2 className="text-3xl font-display font-bold mb-16 text-center tracking-[0.2em]">
             <span className="text-primary mr-2">SYS.DIR:</span> FEATURED_TECH
          </h2>

          {loading ? (
            <div className="flex justify-center flex-col items-center py-32 space-y-4">
              <div className="w-16 h-16 border border-primary/30 border-t-primary rounded-full animate-spin"></div>
              <p className="text-primary font-mono animate-pulse">DECRYPTING DATA...</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
              {featuredProducts.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}

          <div className="text-center mt-20">
            <Link
              to="/products"
              className="inline-flex items-center gap-4 bg-transparent border-2 border-primary text-primary px-12 py-4 font-display font-bold hover:bg-primary hover:text-dark-bg hover:shadow-neon transition-all duration-300"
            >
              [ LIST . ALL . HARDWARE ]
            </Link>
          </div>
        </div>
      </section>

      {/* Warning Scroll */}
      <div className="bg-accent/20 border-y border-accent/50 py-2 overflow-hidden flex whitespace-nowrap">
        <p className="text-accent font-mono text-xs animate-[marquee_10s_linear_infinite] tracking-widest font-bold">
          WARNING: UNAUTHORIZED MODIFICATION OF CORTICAL STACKS IS A CLASS 3 FELONY. ALL SALES FINAL. DO NOT INSTALL IMPLANTS IN UNSTERILIZED AUTO-DOCS. ///
        </p>
      </div>
    </div>
  );
};

export default Home;
