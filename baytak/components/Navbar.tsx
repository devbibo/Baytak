import React, { useState } from 'react';
import { Search, ShoppingCart, User, Menu, X } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { Category } from '../types';

const Navbar: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { cartCount } = useCart();
  const navigate = useNavigate();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchTerm)}`);
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <nav className="bg-brand-900 text-white sticky top-0 z-50 shadow-md">
      {/* Top Main Navbar */}
      <div className="container mx-auto px-4 py-3 flex items-center justify-between gap-4">
        
        {/* Logo & Mobile Menu Button */}
        <div className="flex items-center gap-3">
          <button 
            className="lg:hidden p-1 hover:bg-brand-700 rounded"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            <Menu className="w-6 h-6" />
          </button>
          <Link to="/" className="text-2xl font-bold tracking-tight flex items-center gap-1">
             <span className="text-brand-50">Baytak</span>
             <span className="w-2 h-2 bg-brand-500 rounded-full mt-2"></span>
          </Link>
        </div>

        {/* Search Bar - Desktop */}
        <div className="hidden lg:flex flex-1 max-w-2xl mx-4">
          <form onSubmit={handleSearch} className="flex w-full">
            <input
              type="text"
              placeholder="Search for pots, pans, cookware..."
              className="w-full px-4 py-2 rounded-l-md text-gray-900 focus:outline-none focus:ring-2 focus:ring-brand-500"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <button 
              type="submit"
              className="bg-brand-500 hover:bg-brand-600 px-6 py-2 rounded-r-md transition-colors"
            >
              <Search className="w-5 h-5" />
            </button>
          </form>
        </div>

        {/* Icons */}
        <div className="flex items-center gap-6">
          <div className="hidden md:flex flex-col text-xs leading-tight cursor-pointer hover:text-brand-100">
            <span>Hello, Sign in</span>
            <span className="font-bold text-sm">Account & Lists</span>
          </div>

          <Link to="/cart" className="relative flex items-center hover:text-brand-100">
            <ShoppingCart className="w-8 h-8" />
            <span className="absolute -top-1 -right-1 bg-brand-500 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center border-2 border-brand-900">
              {cartCount}
            </span>
          </Link>
        </div>
      </div>

      {/* Sub-nav / Category Bar */}
      <div className="bg-brand-700 text-sm py-2 px-4 overflow-x-auto no-scrollbar flex items-center gap-6 text-brand-50">
         <button onClick={() => setIsMobileMenuOpen(true)} className="flex items-center gap-1 font-bold hover:text-white whitespace-nowrap">
            <Menu className="w-4 h-4" /> All
         </button>
         {Object.values(Category).map((cat) => (
           <Link key={cat} to={`/category/${cat}`} className="hover:text-white whitespace-nowrap">
             {cat}
           </Link>
         ))}
      </div>

      {/* Mobile Search - Visible only on small screens */}
      <div className="lg:hidden bg-brand-800 p-3">
        <form onSubmit={handleSearch} className="flex w-full">
            <input
              type="text"
              placeholder="Search Baytak..."
              className="w-full px-4 py-2 rounded-l-md text-gray-900 text-sm focus:outline-none"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <button 
              type="submit"
              className="bg-brand-500 px-4 py-2 rounded-r-md"
            >
              <Search className="w-4 h-4" />
            </button>
          </form>
      </div>

      {/* Mobile Sidebar Menu (Overlay) */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-50 flex">
          <div className="fixed inset-0 bg-black/50" onClick={() => setIsMobileMenuOpen(false)}></div>
          <div className="relative bg-white text-gray-900 w-[80%] max-w-[300px] h-full shadow-xl overflow-y-auto">
            <div className="bg-brand-900 text-white p-4 flex items-center justify-between">
              <div className="flex items-center gap-2 font-bold text-lg">
                <User className="w-6 h-6" /> Hello, Sign In
              </div>
              <button onClick={() => setIsMobileMenuOpen(false)}>
                <X className="w-6 h-6" />
              </button>
            </div>
            
            <div className="p-4">
              <h3 className="font-bold text-lg mb-4 text-brand-900">Shop By Category</h3>
              <div className="flex flex-col gap-3">
                {Object.values(Category).map((cat) => (
                  <Link 
                    key={cat} 
                    to={`/category/${cat}`} 
                    className="py-2 border-b border-gray-100 hover:text-brand-600"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {cat}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
