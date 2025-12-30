import React from 'react';
import { Link } from 'react-router-dom';
import { useProducts } from '../context/ProductContext';
import { Category } from '../types';
import ProductCard from '../components/ProductCard';

const Home: React.FC = () => {
  const { products } = useProducts();
  const bestSellers = products.filter(p => p.isBestSeller).slice(0, 4);
  const newArrivals = products.filter(p => p.isNew).slice(0, 4);

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <div className="relative bg-brand-600 text-white overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-brand-900 to-transparent z-10"></div>
        <img 
          src="https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=1600&q=80" 
          alt="Kitchen Hero" 
          className="w-full h-[300px] md:h-[400px] object-cover opacity-50 mix-blend-overlay"
        />
        <div className="absolute inset-0 z-20 container mx-auto px-6 flex flex-col justify-center">
          <h1 className="text-3xl md:text-5xl font-bold mb-4 max-w-2xl leading-tight">
            Welcome to Baytak <br/>
            <span className="text-brand-100">Everything Your Kitchen Deserves.</span>
          </h1>
          <p className="text-lg mb-8 max-w-xl text-brand-50">
            Premium cookware, elegant dinnerware, and essential tools for the home chef.
          </p>
          <Link 
            to="/category/Pots" 
            className="bg-white text-brand-900 font-bold py-3 px-8 rounded-full inline-block w-fit hover:bg-brand-50 transition-colors shadow-lg"
          >
            Shop Now
          </Link>
        </div>
      </div>

      {/* Featured Categories */}
      <div className="container mx-auto px-4 -mt-16 relative z-30">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { name: Category.POTS, img: 'https://images.unsplash.com/photo-1584990347449-a0846b1e2925?auto=format&fit=crop&w=500&q=80' },
            { name: Category.CUTLERY, img: 'https://images.unsplash.com/photo-1584698576426-38477022d861?auto=format&fit=crop&w=500&q=80' },
            { name: Category.SETS, img: 'https://images.unsplash.com/photo-1545199480-c0817926b488?auto=format&fit=crop&w=500&q=80' },
            { name: Category.ACCESSORIES, img: 'https://images.unsplash.com/photo-1533026849480-c8f33190899f?auto=format&fit=crop&w=500&q=80' },
          ].map((cat) => (
            <Link key={cat.name} to={`/category/${cat.name}`} className="bg-white p-4 rounded-lg shadow-md hover:shadow-xl transition-shadow text-center group">
              <h3 className="font-bold text-gray-800 mb-2">{cat.name}</h3>
              <div className="overflow-hidden rounded aspect-square">
                 <img src={cat.img} alt={cat.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
              </div>
              <span className="text-brand-600 text-sm font-medium mt-2 block">See more</span>
            </Link>
          ))}
        </div>
      </div>

      {/* Best Sellers */}
      <section className="container mx-auto px-4 py-12">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-900">Best Sellers</h2>
          <Link to="/category/All" className="text-brand-600 hover:underline">See all deals</Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {bestSellers.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* New Arrivals Banner */}
      <section className="bg-white py-12 border-y border-gray-200">
        <div className="container mx-auto px-4">
           <h2 className="text-2xl font-bold text-gray-900 mb-6">New Arrivals</h2>
           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {newArrivals.length > 0 ? newArrivals.map(product => (
              <ProductCard key={product.id} product={product} />
            )) : <p>No new arrivals yet.</p>}
          </div>
        </div>
      </section>
      
      {/* Brand Personality Text */}
      <section className="bg-brand-50 py-12">
        <div className="container mx-auto px-4 text-center max-w-3xl">
          <h2 className="text-3xl font-bold text-brand-900 mb-4">Cooking with Love</h2>
          <p className="text-gray-700 leading-relaxed">
            At Baytak, we believe the kitchen is the heart of the home. Our mission is to provide you with furniture and cookware that inspires culinary creativity and brings families together. Elegant, trustworthy, and homey — that's the Baytak promise.
          </p>
        </div>
      </section>
    </div>
  );
};

export default Home;