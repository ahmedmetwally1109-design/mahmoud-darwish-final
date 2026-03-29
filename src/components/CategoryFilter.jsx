import React from 'react';

const CategoryFilter = ({ selectedCategory, onCategoryChange }) => {
  const categories = ['All', 'Implants', 'Drones', 'Neurolinks', 'Gadgets'];

  return (
    <div className="w-full flex flex-col md:flex-row items-center gap-4 bg-panel/50 border border-primary/20 p-4 font-mono text-sm">
      <label className="text-gray-400 uppercase tracking-widest">
        <span className="text-primary">///</span> FILTER_BY_CLASS:
      </label>
      <div className="flex flex-wrap gap-2">
        {categories.map(category => (
          <button
            key={category}
            onClick={() => onCategoryChange(category)}
            className={`px-4 py-1 border transition-all duration-300 uppercase tracking-wider ${
              selectedCategory === category
                ? 'bg-primary text-dark-bg border-primary shadow-[0_0_10px_rgba(0,240,255,0.4)] font-bold'
                : 'bg-transparent text-gray-400 border-gray-700 hover:border-primary hover:text-primary'
            }`}
          >
            {category}
          </button>
        ))}
      </div>
    </div>
  );
};

export default CategoryFilter;
