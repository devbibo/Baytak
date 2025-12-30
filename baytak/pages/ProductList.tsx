import React, { useMemo, useState } from 'react';
import { useParams, useSearchParams } from 'react-router-dom';
import { useProducts } from '../context/ProductContext';
import ProductCard from '../components/ProductCard';
import { Filter } from 'lucide-react';

const ProductList: React.FC = () => {
  const { category } = useParams<{ category: string }>();
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q');
  
  const { products: allProducts } = useProducts();
  
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 500]);
  const [minRating, setMinRating] = useState<number>(0);
  const [showFilters, setShowFilters] = useState(false);

  // Filter Logic
  const filteredProducts = useMemo(() => {
    let products = allProducts;

    if (category && category !== 'All') {
      products = products.filter(p => p.category === category);
    }

    if (query) {
      const lowerQ = query.toLowerCase();
      products = products.filter(p => 
        p.name.toLowerCase().includes(lowerQ) || 
        p.description.toLowerCase().includes(lowerQ)
      );
    }

    products = products.filter(p => 
      p.price >= priceRange[0] && 
      p.price <= priceRange[1] &&
      p.rating >= minRating
    );

    return products;
  }, [category, query, priceRange, minRating, allProducts]);

  return (
    <div className="container mx-auto px-4 py-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6 border-b pb-4">
        <h1 className="text-xl font-bold text-gray-900">
          {query ? `Search results for "${query}"` : `${category || 'All Products'}`}
          <span className="ml-2 text-sm font-normal text-gray-500">({filteredProducts.length} items)</span>
        </h1>
        <button 
          className="md:hidden flex items-center gap-2 text-brand-600 font-medium"
          onClick={() => setShowFilters(!showFilters)}
        >
          <Filter className="w-4 h-4" /> Filters
        </button>
      </div>

      <div className="flex flex-col md:flex-row gap-6">
        {/* Sidebar Filters */}
        <aside className={`w-full md:w-64 flex-shrink-0 ${showFilters ? 'block' : 'hidden md:block'}`}>
          <div className="bg-white p-4 rounded border border-gray-200 sticky top-24">
            <h3 className="font-bold mb-4">Filters</h3>
            
            {/* Price Filter */}
            <div className="mb-6">
              <h4 className="text-sm font-semibold mb-2">Price Range</h4>
              <div className="flex items-center gap-2 text-sm">
                <span>${priceRange[0]}</span>
                <input 
                  type="range" 
                  min="0" 
                  max="500" 
                  value={priceRange[1]} 
                  onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
                  className="flex-1 h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-brand-500"
                />
                <span>${priceRange[1]}</span>
              </div>
            </div>

            {/* Rating Filter */}
            <div className="mb-6">
              <h4 className="text-sm font-semibold mb-2">Customer Review</h4>
              {[4, 3, 2, 1].map(star => (
                <button 
                  key={star}
                  onClick={() => setMinRating(star)}
                  className={`flex items-center gap-2 text-sm w-full py-1 hover:bg-gray-50 ${minRating === star ? 'font-bold text-brand-600' : ''}`}
                >
                  <div className="flex text-yellow-400">
                    {[...Array(5)].map((_, i) => (
                      <span key={i} className={i < star ? "fill-current" : "text-gray-300"}>★</span>
                    ))}
                  </div>
                  <span className="text-gray-600">& Up</span>
                </button>
              ))}
            </div>

             {/* Clear Filter */}
            <button 
              onClick={() => { setPriceRange([0, 500]); setMinRating(0); }}
              className="text-sm text-brand-600 hover:underline"
            >
              Clear all filters
            </button>
          </div>
        </aside>

        {/* Product Grid */}
        <div className="flex-1">
          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProducts.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="bg-gray-50 p-12 text-center rounded-lg border border-dashed border-gray-300">
              <h2 className="text-xl font-medium text-gray-600 mb-2">No products found</h2>
              <p className="text-gray-500">Try adjusting your filters or search term.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductList;
