import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useProducts } from '../context/ProductContext';
import { Product } from '../types';
import { Star, ShoppingCart, MessageCircle, Truck, XCircle } from 'lucide-react';
import { useCart } from '../context/CartContext';
import ProductCard from '../components/ProductCard';

const ProductDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { products } = useProducts();
  const [product, setProduct] = useState<Product | undefined>(undefined);
  const [activeImage, setActiveImage] = useState<string>('');
  const [quantity, setQuantity] = useState(1);
  const { addToCart } = useCart();

  useEffect(() => {
    window.scrollTo(0,0);
    const found = products.find(p => p.id === id);
    setProduct(found);
    if (found) setActiveImage(found.image);
  }, [id, products]);

  if (!product) {
    return <div className="p-10 text-center">Product not found.</div>;
  }

  const relatedProducts = products.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4);

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Breadcrumb */}
      <div className="text-sm text-gray-500 mb-6">
        <Link to="/" className="hover:text-brand-600">Home</Link>
        <span className="mx-2">/</span>
        <Link to={`/category/${product.category}`} className="hover:text-brand-600">{product.category}</Link>
        <span className="mx-2">/</span>
        <span className="text-gray-900 font-medium">{product.name}</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-16">
        {/* Left: Images */}
        <div className="flex flex-col gap-4">
          <div className="aspect-square bg-white border border-gray-200 rounded-lg flex items-center justify-center p-4">
            <img src={activeImage} alt={product.name} className="max-h-full max-w-full object-contain mix-blend-multiply" />
          </div>
          <div className="flex gap-4 overflow-x-auto pb-2">
            {[product.image, ...product.images].map((img, idx) => (
               <button 
                key={idx} 
                className={`w-20 h-20 border rounded p-1 bg-white flex-shrink-0 ${activeImage === img ? 'border-brand-500 ring-2 ring-brand-100' : 'border-gray-200 hover:border-gray-400'}`}
                onMouseEnter={() => setActiveImage(img)}
                onClick={() => setActiveImage(img)}
               >
                 <img src={img} alt="Thumbnail" className="w-full h-full object-contain" />
               </button>
            ))}
          </div>
        </div>

        {/* Right: Info */}
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">{product.name}</h1>
          <div className="flex items-center gap-4 mb-4">
             <div className="flex text-yellow-400 text-sm">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className={`w-4 h-4 ${i < Math.floor(product.rating) ? 'fill-current' : 'text-gray-300'}`} />
                ))}
             </div>
             <span className="text-brand-600 hover:underline cursor-pointer">{product.reviews} ratings</span>
          </div>
          
          <div className="border-t border-b border-gray-200 py-4 my-4">
            <p className="text-3xl font-bold text-brand-700">${product.price.toFixed(2)}</p>
            <p className="text-sm text-gray-500 mt-1">All prices include VAT.</p>
          </div>

          <p className="text-gray-700 leading-relaxed mb-6">
            {product.fullDescription}
          </p>

          <div className="bg-gray-50 border border-gray-200 rounded-lg p-6 mb-8 shadow-sm">
             <div className="mb-4">
               <label className="block text-sm font-medium text-gray-700 mb-1">Quantity</label>
               <select 
                value={quantity}
                onChange={(e) => setQuantity(Number(e.target.value))}
                className="block w-20 p-2 border border-gray-300 rounded-md focus:ring-brand-500 focus:border-brand-500"
               >
                 {[1,2,3,4,5,6,7,8,9,10].map(num => (
                   <option key={num} value={num}>{num}</option>
                 ))}
               </select>
             </div>
             
             <div className="flex flex-col gap-3">
               <button 
                  onClick={() => addToCart(product, quantity)}
                  className="w-full bg-brand-500 hover:bg-brand-600 text-white font-bold py-3 rounded-full flex items-center justify-center gap-2 transition-transform active:scale-95"
               >
                 <ShoppingCart className="w-5 h-5" /> Add to Cart
               </button>
               <a 
                 href={`https://wa.me/15551234567?text=I'm interested in ${product.name}`}
                 target="_blank"
                 rel="noreferrer"
                 className="w-full bg-green-500 hover:bg-green-600 text-white font-bold py-3 rounded-full flex items-center justify-center gap-2 transition-transform active:scale-95"
               >
                 <MessageCircle className="w-5 h-5" /> Order via WhatsApp
               </a>
             </div>
          </div>

          <div className="grid grid-cols-2 gap-4 text-center text-xs text-gray-600">
             <div className="flex flex-col items-center gap-2">
               <div className="w-10 h-10 bg-blue-50 rounded-full flex items-center justify-center text-brand-600">
                 <Truck className="w-5 h-5" />
               </div>
               <span>Fast Delivery</span>
             </div>
             <div className="flex flex-col items-center gap-2">
               <div className="w-10 h-10 bg-blue-50 rounded-full flex items-center justify-center text-red-600">
                 <XCircle className="w-5 h-5" />
               </div>
               <span>No Returns</span>
             </div>
          </div>
        </div>
      </div>

      {/* Specifications */}
      <div className="mb-12">
        <h2 className="text-xl font-bold text-gray-900 mb-4 pb-2 border-b border-gray-200">Specifications</h2>
        <div className="bg-white rounded border border-gray-200 overflow-hidden">
          <table className="w-full text-sm text-left text-gray-500">
            <tbody>
              {Object.entries(product.specifications).map(([key, value], idx) => (
                <tr key={key} className={idx % 2 === 0 ? 'bg-gray-50' : 'bg-white'}>
                  <th className="py-3 px-6 font-medium text-gray-900 w-1/3">{key}</th>
                  <td className="py-3 px-6">{value}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Recommended */}
      {relatedProducts.length > 0 && (
        <div className="mb-8">
          <h2 className="text-xl font-bold text-gray-900 mb-6">Recommended for You</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
             {relatedProducts.map(p => (
               <ProductCard key={p.id} product={p} />
             ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductDetail;