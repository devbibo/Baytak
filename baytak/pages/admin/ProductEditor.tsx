import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useProducts } from '../../context/ProductContext';
import { Category, Product } from '../../types';
import { Save, X } from 'lucide-react';

const ProductEditor: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { products, addProduct, updateProduct, getProduct } = useProducts();
  const navigate = useNavigate();

  const isEditMode = !!id;

  const [formData, setFormData] = useState<Partial<Product>>({
    name: '',
    description: '',
    fullDescription: '',
    price: 0,
    category: Category.ACCESSORIES,
    rating: 0,
    reviews: 0,
    image: '',
    images: [],
    specifications: {},
  });

  useEffect(() => {
    if (isEditMode && id) {
      const product = getProduct(id);
      if (product) {
        setFormData(product);
      } else {
        navigate('/admin/inventory');
      }
    }
  }, [id, isEditMode, getProduct, navigate]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name || !formData.price) {
      alert('Please fill in required fields');
      return;
    }

    if (isEditMode && id) {
      updateProduct(formData as Product);
    } else {
      const newProduct = {
        ...formData,
        id: Math.random().toString(36).substr(2, 9),
        rating: 0,
        reviews: 0,
        images: formData.images?.length ? formData.images : [formData.image!]
      } as Product;
      addProduct(newProduct);
    }
    navigate('/admin/inventory');
  };

  const handleSpecChange = (key: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      specifications: { ...prev.specifications, [key]: value }
    }));
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-800">
          {isEditMode ? 'Edit Product' : 'Add a New Product'}
        </h1>
        <button onClick={() => navigate('/admin/inventory')} className="text-gray-500 hover:text-gray-700">
          <X className="w-6 h-6" />
        </button>
      </div>

      <div className="bg-white border border-gray-200 rounded shadow-sm">
        {/* Fake Tabs */}
        <div className="flex border-b border-gray-200 bg-gray-50">
           <button className="px-6 py-3 font-medium text-brand-600 border-b-2 border-brand-600 bg-white">Vital Info</button>
           <button className="px-6 py-3 text-gray-500 hover:text-gray-700">Images</button>
           <button className="px-6 py-3 text-gray-500 hover:text-gray-700">Description</button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="col-span-2">
              <label className="block text-sm font-bold text-gray-700 mb-1">Product Name <span className="text-red-500">*</span></label>
              <input 
                type="text" 
                required
                className="w-full px-3 py-2 border border-gray-300 rounded focus:ring-1 focus:ring-brand-500 focus:border-brand-500"
                value={formData.name}
                onChange={e => setFormData({...formData, name: e.target.value})}
              />
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-700 mb-1">Category <span className="text-red-500">*</span></label>
              <select 
                className="w-full px-3 py-2 border border-gray-300 rounded focus:ring-1 focus:ring-brand-500 focus:border-brand-500"
                value={formData.category}
                onChange={e => setFormData({...formData, category: e.target.value as Category})}
              >
                {Object.values(Category).map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-700 mb-1">Standard Price ($) <span className="text-red-500">*</span></label>
              <input 
                type="number" 
                step="0.01"
                required
                className="w-full px-3 py-2 border border-gray-300 rounded focus:ring-1 focus:ring-brand-500 focus:border-brand-500"
                value={formData.price}
                onChange={e => setFormData({...formData, price: parseFloat(e.target.value)})}
              />
            </div>

             <div className="col-span-2">
              <label className="block text-sm font-bold text-gray-700 mb-1">Main Image URL</label>
              <input 
                type="url" 
                className="w-full px-3 py-2 border border-gray-300 rounded focus:ring-1 focus:ring-brand-500 focus:border-brand-500"
                value={formData.image}
                onChange={e => setFormData({...formData, image: e.target.value})}
                placeholder="https://..."
              />
            </div>

             <div className="col-span-2">
              <label className="block text-sm font-bold text-gray-700 mb-1">Short Description</label>
              <input 
                type="text" 
                className="w-full px-3 py-2 border border-gray-300 rounded focus:ring-1 focus:ring-brand-500 focus:border-brand-500"
                value={formData.description}
                onChange={e => setFormData({...formData, description: e.target.value})}
                maxLength={100}
              />
            </div>

            <div className="col-span-2">
              <label className="block text-sm font-bold text-gray-700 mb-1">Full Description</label>
              <textarea 
                className="w-full px-3 py-2 border border-gray-300 rounded focus:ring-1 focus:ring-brand-500 focus:border-brand-500 h-32"
                value={formData.fullDescription}
                onChange={e => setFormData({...formData, fullDescription: e.target.value})}
              />
            </div>
          </div>

          <div className="border-t border-gray-200 pt-6">
             <h3 className="font-bold text-lg mb-4">Specifications</h3>
             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {['Material', 'Color', 'Dimensions', 'Weight'].map(key => (
                  <div key={key}>
                    <label className="block text-xs font-medium text-gray-500 uppercase mb-1">{key}</label>
                     <input 
                      type="text"
                      className="w-full px-3 py-2 border border-gray-300 rounded"
                      value={formData.specifications?.[key] || ''}
                      onChange={e => handleSpecChange(key, e.target.value)}
                    />
                  </div>
                ))}
             </div>
          </div>

          <div className="flex justify-end pt-6 border-t border-gray-200">
             <button 
               type="button" 
               onClick={() => navigate('/admin/inventory')}
               className="px-6 py-2 border border-gray-300 rounded text-gray-700 mr-4 hover:bg-gray-50 font-medium"
             >
               Cancel
             </button>
             <button 
               type="submit" 
               className="px-6 py-2 bg-yellow-400 hover:bg-yellow-500 text-black rounded shadow-sm font-medium flex items-center gap-2"
             >
               <Save className="w-4 h-4" /> Save and Finish
             </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ProductEditor;
