import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useProducts } from '../../context/ProductContext';
import { Edit, Trash, Plus, Search } from 'lucide-react';

const Inventory: React.FC = () => {
  const { products, deleteProduct } = useProducts();
  const [searchTerm, setSearchTerm] = useState('');
  const navigate = useNavigate();

  const filteredProducts = products.filter(p => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.id.includes(searchTerm)
  );

  return (
    <div className="max-w-7xl mx-auto">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
        <h1 className="text-2xl font-bold text-gray-800">Manage Inventory</h1>
        <div className="flex gap-2">
          <Link 
            to="/admin/inventory/add" 
            className="flex items-center gap-1 bg-yellow-400 hover:bg-yellow-500 text-black font-medium px-4 py-2 rounded shadow-sm text-sm"
          >
            <Plus className="w-4 h-4" /> Add a Product
          </Link>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="bg-white p-4 rounded-t border border-gray-200 border-b-0 flex items-center gap-4">
        <div className="relative flex-1 max-w-lg">
          <input 
            type="text" 
            placeholder="Search by SKU, Title, ISBN"
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded text-sm focus:ring-1 focus:ring-brand-500 focus:border-brand-500"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <Search className="w-4 h-4 text-gray-400 absolute left-3 top-3" />
        </div>
        <div className="text-sm text-gray-500">
           Showing {filteredProducts.length} of {products.length} products
        </div>
      </div>

      {/* Table */}
      <div className="bg-white border border-gray-200 rounded-b shadow-sm overflow-x-auto">
        <table className="w-full text-sm text-left">
          <thead className="text-xs text-gray-500 uppercase bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="px-6 py-3">Status</th>
              <th className="px-6 py-3">Image</th>
              <th className="px-6 py-3 w-1/3">Product Name</th>
              <th className="px-6 py-3">Category</th>
              <th className="px-6 py-3">Date Created</th>
              <th className="px-6 py-3 text-right">Price</th>
              <th className="px-6 py-3 text-center">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredProducts.map((product) => (
              <tr key={product.id} className="bg-white border-b hover:bg-gray-50 transition-colors">
                <td className="px-6 py-4">
                  <span className="text-green-700 font-bold text-xs border border-green-200 bg-green-50 px-2 py-1 rounded-full">
                    Active
                  </span>
                </td>
                <td className="px-6 py-4">
                  <div className="w-12 h-12 border border-gray-200 rounded p-1 bg-white">
                    <img src={product.image} alt="Product" className="w-full h-full object-contain" />
                  </div>
                </td>
                <td className="px-6 py-4">
                  <Link to={`/product/${product.id}`} className="font-medium text-brand-600 hover:underline block mb-1">
                    {product.name}
                  </Link>
                  <span className="text-gray-400 text-xs">SKU: BAY-{product.id.padStart(5, '0')}</span>
                </td>
                <td className="px-6 py-4 text-gray-600">
                  {product.category}
                </td>
                <td className="px-6 py-4 text-gray-500">
                  {new Date().toLocaleDateString()}
                </td>
                <td className="px-6 py-4 text-right font-bold text-gray-900">
                  ${product.price.toFixed(2)}
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center justify-center gap-2">
                    <button 
                      type="button"
                      onClick={() => navigate(`/admin/inventory/edit/${product.id}`)}
                      className="p-1 text-gray-500 hover:text-brand-600 hover:bg-blue-50 rounded"
                      title="Edit"
                    >
                      <Edit className="w-4 h-4" />
                    </button>
                    <button 
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        e.preventDefault();
                        if(window.confirm('Are you sure you want to delete this listing?')) {
                          deleteProduct(product.id);
                        }
                      }}
                      className="p-1 text-gray-500 hover:text-red-600 hover:bg-red-50 rounded cursor-pointer"
                      title="Delete"
                    >
                      <Trash className="w-4 h-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {filteredProducts.length === 0 && (
              <tr>
                <td colSpan={7} className="px-6 py-8 text-center text-gray-500">
                  No products found matching your search.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Inventory;