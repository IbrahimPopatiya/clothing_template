import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useConfig } from '../context/ConfigContext';
import ProductCard from '../components/ProductCard';
import { Search, Sparkles, TrendingUp, ShoppingBag, Clock, ArrowLeft } from 'lucide-react';

const Products: React.FC = () => {
  const { config } = useConfig();
  const [search, setSearch] = useState('');
  const [activeFilter, setActiveFilter] = useState<'all' | 'latest' | 'trending' | 'mostSold'>('all');

  if (!config) return null;

  const filteredProducts = config.products.filter(p => {
    const searchWords = search.toLowerCase().split(' ').filter(word => word.length > 0);
    const matchesSearch = searchWords.length === 0 || searchWords.some(word => 
      p.name.toLowerCase().includes(word) || 
      p.description.toLowerCase().includes(word) || 
      p.category.toLowerCase().includes(word)
    );
    
    if (activeFilter === 'latest') return matchesSearch && p.isLatest;
    if (activeFilter === 'trending') return matchesSearch && p.trending;
    if (activeFilter === 'mostSold') return matchesSearch && p.mostSold;
    
    return matchesSearch;
  });

  const filterButtons = [
    { id: 'all', label: 'All Products', icon: ShoppingBag },
    { id: 'latest', label: 'Latest Collection', icon: Clock },
    { id: 'trending', label: 'Most Trending', icon: Sparkles },
    { id: 'mostSold', label: 'Most Sold', icon: TrendingUp },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <Link
        to="/"
        className="inline-flex items-center space-x-2 text-sm font-bold text-gray-500 hover:text-black transition-colors mb-8 group"
      >
        <ArrowLeft size={18} className="transition-transform group-hover:-translate-x-1" />
        <span>Back to Home</span>
      </Link>

      <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 space-y-8 md:space-y-0">
        <div>
          <h1 className="text-4xl font-bold tracking-tight">Our Collection</h1>
          <p className="text-gray-500 mt-2">Discover the perfect pieces for your minimalist lifestyle.</p>
        </div>

        <div className="relative w-full md:w-80">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
          <input
            type="text"
            placeholder="Search our collection..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-10 pr-4 py-3 bg-gray-100 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-black/5 w-full"
          />
        </div>
      </div>

      {/* Collection Tabs */}
      <div className="flex items-center space-x-4 mb-12 overflow-x-auto pb-4 no-scrollbar">
        {filterButtons.map(btn => (
          <button
            key={btn.id}
            onClick={() => setActiveFilter(btn.id as any)}
            className={`flex items-center space-x-2 px-6 py-3 rounded-2xl text-sm font-bold whitespace-nowrap transition-all ${
              activeFilter === btn.id 
                ? 'bg-black text-white shadow-lg scale-105' 
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            <btn.icon size={16} />
            <span>{btn.label}</span>
          </button>
        ))}
      </div>

      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 sm:gap-6">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="text-center py-24 bg-gray-50 rounded-3xl">
          <p className="text-gray-500 font-medium text-lg">No products found in this collection.</p>
          <button
            onClick={() => { setSearch(''); setActiveFilter('all'); }}
            className="mt-4 text-sm font-bold underline underline-offset-4 hover:opacity-70 transition-opacity"
          >
            Show all products
          </button>
        </div>
      )}
    </div>
  );
};

export default Products;
