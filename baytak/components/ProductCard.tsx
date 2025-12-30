import React from 'react';
import { Link } from 'react-router-dom';
import { Star, ShoppingCart } from 'lucide-react';
import { Product } from '../types';
import { useCart } from '../context/CartContext';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart } = useCart();

  return (
    <div className="bg-white border border-gray-200 rounded-lg p-4 flex flex-col hover:shadow-lg transition-shadow h-full">
      <Link to={`/product/${product.id}`} className="flex-1 flex flex-col">
        <div className="w-full aspect-square bg-gray-100 mb-4 overflow-hidden rounded flex items-center justify-center relative">
          <img 
            src={product.image} 
            alt={product.name} 
            className="object-contain w-full h-full mix-blend-multiply hover:scale-105 transition-transform duration-300"
            loading="lazy"
          />
          {product.isBestSeller && (
            <span className="absolute top-2 left-2 bg-orange-400 text-white text-xs font-bold px-2 py-1 rounded">
              Best Seller
            </span>
          )}
        </div>
        
        <h3 className="font-medium text-gray-900 line-clamp-2 mb-1 hover:text-brand-600">
          {product.name}
        </h3>
        
        <div className="flex items-center mb-2">
          {[...Array(5)].map((_, i) => (
            <Star 
              key={i} 
              className={`w-4 h-4 ${i < Math.floor(product.rating) ? 'text-yellow-400 fill-current' : 'text-gray-300'}`} 
            />
          ))}
          <span className="text-xs text-blue-600 ml-1">({product.reviews})</span>
        </div>

        <div className="mt-auto">
          <div className="text-xl font-bold text-gray-900 mb-2">
            ${product.price.toFixed(2)}
          </div>
          <p className="text-xs text-gray-500 mb-3 truncate">
            {product.description}
          </p>
        </div>
      </Link>

      <button 
        onClick={() => addToCart(product)}
        className="w-full bg-brand-500 hover:bg-brand-600 text-white font-medium py-2 px-4 rounded-full text-sm flex items-center justify-center gap-2 transition-colors"
      >
        <ShoppingCart className="w-4 h-4" /> Add to Cart
      </button>
    </div>
  );
};

export default ProductCard;
