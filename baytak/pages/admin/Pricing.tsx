import React, { useState } from 'react';
import { useProducts } from '../../context/ProductContext';
import { Save } from 'lucide-react';

const Pricing: React.FC = () => {
  const { products, updateProduct } = useProducts();
  const [editedPrices, setEditedPrices] = useState<Record<string, number>>({});

  const handlePriceChange = (id: string, value: string) => {
    setEditedPrices(prev => ({ ...prev, [id]: parseFloat(value) }));
  };

  const savePrice = (id: string) => {
    const newPrice = editedPrices[id];
    if (newPrice && newPrice > 0) {
      const product = products.find(p => p.id === id);
      if (product) {
        updateProduct({ ...product, price: newPrice });
        // Clear edit state for this item
        const newState = { ...editedPrices };
        delete newState[id];
        setEditedPrices(newState);
        alert('Price updated successfully');
      }
    }
  };

  return (
    <div className="max-w-7xl mx-auto">
      <h1 className="text-2xl font-bold text-gray-800 mb-6">Pricing Health</h1>
      
      <div className="bg-white border border-gray-200 rounded shadow-sm">
        <div className="p-4 bg-gray-50 border-b border-gray-200">
           <div className="flex gap-4">
              <div className="bg-white px-4 py-2 border-t-2 border-brand-600 font-bold text-brand-900 shadow-sm">
                 Price Dashboard
              </div>
              <div className="px-4 py-2 text-gray-500 hover:text-gray-700 cursor-pointer">
                 Automate Pricing
              </div>
           </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="text-xs text-gray-500 uppercase bg-white border-b border-gray-200">
               <tr>
                 <th className="px-6 py-3">Product Name</th>
                 <th className="px-6 py-3">SKU</th>
                 <th className="px-6 py-3">Current Price</th>
                 <th className="px-6 py-3">New Price</th>
                 <th className="px-6 py-3">Action</th>
               </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {products.map(product => (
                <tr key={product.id} className="hover:bg-gray-50">
                   <td className="px-6 py-4 max-w-xs">
                     <div className="font-medium text-brand-600 line-clamp-1">{product.name}</div>
                   </td>
                   <td className="px-6 py-4 text-gray-500">
                     BAY-{product.id.padStart(5, '0')}
                   </td>
                   <td className="px-6 py-4 font-bold text-gray-700">
                     ${product.price.toFixed(2)}
                   </td>
                   <td className="px-6 py-4">
                     <div className="flex items-center gap-1">
                       <span className="text-gray-500">$</span>
                       <input 
                         type="number" 
                         step="0.01"
                         className="w-24 px-2 py-1 border border-gray-300 rounded focus:ring-1 focus:ring-brand-500 focus:border-brand-500"
                         placeholder={product.price.toString()}
                         value={editedPrices[product.id] || ''}
                         onChange={(e) => handlePriceChange(product.id, e.target.value)}
                       />
                     </div>
                   </td>
                   <td className="px-6 py-4">
                     {editedPrices[product.id] ? (
                       <button 
                         onClick={() => savePrice(product.id)}
                         className="bg-yellow-400 hover:bg-yellow-500 text-black px-3 py-1 rounded shadow-sm text-xs font-bold flex items-center gap-1"
                       >
                         <Save className="w-3 h-3" /> Save
                       </button>
                     ) : (
                       <span className="text-gray-400 text-xs">No changes</span>
                     )}
                   </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Pricing;