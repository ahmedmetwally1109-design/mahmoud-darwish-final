import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import CategoryFilter from '../components/CategoryFilter';
import productsDataJson from '../data/products.json';

const Products = () => {
  const [searchParams] = useSearchParams();
  const [productsData, setProductsData] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get('category') || 'All');
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulating system boot delay
    setLoading(true);
    setTimeout(() => {
      setProductsData(productsDataJson);
      setLoading(false);
    }, 800);
  }, []);

  useEffect(() => {
    if (productsData.length > 0) {
      let filtered = productsData;

      if (selectedCategory.toLowerCase() !== 'all') {
        filtered = filtered.filter(
          (product) =>
            product.category.toLowerCase() === selectedCategory.toLowerCase()
        );
      }

      if (searchTerm) {
        filtered = filtered.filter(
          (product) =>
            product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            product.description.toLowerCase().includes(searchTerm.toLowerCase())
        );
      }

      setFilteredProducts(filtered);
    } else {
      setFilteredProducts([]);
    }
  }, [productsData, selectedCategory, searchTerm]);

  if (loading) {
    return (
      <div className="flex flex-col justify-center items-center h-screen bg-dark-bg text-primary font-mono space-y-4">
        <div className="text-4xl animate-spin">◒</div>
        <p className="tracking-widest animate-pulse">ESTABLISHING_CONNECTION...</p>
      </div>
    );
  }

  return (
    <div className="bg-dark-bg min-h-screen text-white pb-24">
      <div className="bg-panel border-b border-primary/20 py-12 px-6">
        <div className="container mx-auto max-w-7xl">
          <h1 className="text-4xl md:text-5xl font-display font-black tracking-widest uppercase mb-4">
            Hardware <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Archive</span>
          </h1>
          <p className="text-gray-400 font-mono mb-8 max-w-2xl border-l-2 border-primary pl-4">
            Browse our extensive catalog of cybernetic enhancements and tactical equipment. Direct uplink secured.
          </p>

          <div className="flex flex-col md:flex-row gap-6 items-end">
            <div className="w-full md:w-1/3 flex flex-col gap-2">
              <label className="text-xs text-primary font-mono tracking-widest uppercase">Query_Database</label>
              <div className="relative">
                <input
                  type="text"
                  placeholder="Enter search parameters..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full bg-dark-bg border border-gray-700 rounded-none px-4 py-3 text-white font-mono focus:outline-none focus:border-primary focus:shadow-[0_0_10px_rgba(0,240,255,0.2)] transition-all placeholder-gray-600"
                />
                <span className="absolute right-3 top-3 text-primary font-mono">{'>'}</span>
              </div>
            </div>

            <div className="w-full md:w-2/3">
              <CategoryFilter
                selectedCategory={selectedCategory}
                onCategoryChange={setSelectedCategory}
              />
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6 mt-12 max-w-7xl">
        <div className="flex justify-between items-center mb-8 border-b border-gray-800 pb-2">
          <div className="text-gray-500 font-mono text-sm">
            <span className="text-primary">{filteredProducts.length}</span> items found
          </div>
          <div className="flex gap-1">
            <span className="w-1 h-4 bg-primary animate-pulse"></span>
            <span className="w-1 h-4 bg-secondary"></span>
            <span className="w-1 h-4 bg-accent"></span>
          </div>
        </div>

        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="text-center py-32 border border-dashed border-gray-700 bg-panel/30">
            <div className="text-5xl text-accent mb-6 font-display">ERR_404</div>
            <h3 className="text-xl font-display font-bold text-white mb-2 uppercase tracking-wide">
              No matching hardware
            </h3>
            <p className="text-gray-500 font-mono">
              Adjust your search parameters and try the query again.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Products;
