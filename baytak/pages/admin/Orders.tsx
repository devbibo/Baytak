import React, { useState } from 'react';
import { useOrders } from '../../context/OrderContext';
import { OrderStatus } from '../../types';
import { Search, Filter, Truck, XCircle, CheckCircle } from 'lucide-react';

const Orders: React.FC = () => {
  const { orders, updateOrderStatus } = useOrders();
  const [activeTab, setActiveTab] = useState<OrderStatus | 'All'>('All');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredOrders = orders.filter(order => {
    const matchesTab = activeTab === 'All' || order.status === activeTab;
    const matchesSearch = 
      order.id.toLowerCase().includes(searchTerm.toLowerCase()) || 
      order.customerName.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesTab && matchesSearch;
  });

  const getStatusColor = (status: OrderStatus) => {
    switch(status) {
      case OrderStatus.PENDING: return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case OrderStatus.SHIPPED: return 'bg-blue-100 text-blue-800 border-blue-200';
      case OrderStatus.DELIVERED: return 'bg-green-100 text-green-800 border-green-200';
      case OrderStatus.CANCELLED: return 'bg-gray-100 text-gray-800 border-gray-200';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="max-w-7xl mx-auto">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Manage Orders</h1>
      </div>

      <div className="bg-white border border-gray-200 rounded shadow-sm">
        {/* Filter Header */}
        <div className="p-4 border-b border-gray-200 flex flex-col md:flex-row gap-4 justify-between items-center bg-gray-50">
           <div className="flex items-center gap-2 w-full md:w-auto">
              <div className="relative flex-1 md:w-64">
                <input 
                  type="text" 
                  placeholder="Search order ID or Buyer name"
                  className="w-full pl-9 pr-3 py-2 text-sm border border-gray-300 rounded focus:ring-1 focus:ring-brand-500 focus:border-brand-500"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
                <Search className="w-4 h-4 text-gray-400 absolute left-3 top-2.5" />
              </div>
              <button className="bg-white border border-gray-300 px-3 py-2 rounded text-sm font-medium hover:bg-gray-100">
                Search
              </button>
           </div>
           <div className="text-sm text-gray-500">
             {filteredOrders.length} orders found
           </div>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-gray-200 px-4 bg-white overflow-x-auto">
           {['All', OrderStatus.PENDING, OrderStatus.SHIPPED, OrderStatus.CANCELLED].map((tab) => (
             <button
               key={tab}
               onClick={() => setActiveTab(tab as any)}
               className={`px-4 py-3 text-sm font-medium border-b-2 whitespace-nowrap transition-colors ${
                 activeTab === tab 
                 ? 'border-brand-600 text-brand-600' 
                 : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
               }`}
             >
               {tab === 'All' ? 'View All Orders' : tab}
             </button>
           ))}
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
             <thead className="bg-gray-50 text-xs text-gray-500 uppercase border-b border-gray-200">
               <tr>
                 <th className="px-6 py-3">Order Details</th>
                 <th className="px-6 py-3">Product Name</th>
                 <th className="px-6 py-3">Customer</th>
                 <th className="px-6 py-3">Order Status</th>
                 <th className="px-6 py-3 text-right">Total</th>
                 <th className="px-6 py-3 text-center">Action</th>
               </tr>
             </thead>
             <tbody className="divide-y divide-gray-100">
               {filteredOrders.length > 0 ? filteredOrders.map((order) => (
                 <tr key={order.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4">
                       <div className="font-bold text-brand-600">{order.id}</div>
                       <div className="text-gray-500 text-xs">{new Date(order.date).toLocaleDateString()}</div>
                       <div className="text-gray-500 text-xs mt-1">{new Date(order.date).toLocaleTimeString()}</div>
                    </td>
                    <td className="px-6 py-4">
                       {order.items.map(item => (
                         <div key={item.id} className="mb-1">
                           <span className="font-medium text-gray-800">{item.quantity}x</span> {item.name}
                         </div>
                       ))}
                    </td>
                    <td className="px-6 py-4">
                       <div className="font-medium text-gray-900">{order.customerName}</div>
                    </td>
                    <td className="px-6 py-4">
                       <span className={`px-2 py-1 rounded-full text-xs font-bold border ${getStatusColor(order.status)}`}>
                         {order.status}
                       </span>
                    </td>
                    <td className="px-6 py-4 text-right font-bold">
                       ${order.total.toFixed(2)}
                    </td>
                    <td className="px-6 py-4">
                       <div className="flex justify-center gap-2">
                         {order.status === OrderStatus.PENDING && (
                           <>
                             <button 
                               onClick={() => updateOrderStatus(order.id, OrderStatus.SHIPPED)}
                               className="bg-brand-500 hover:bg-brand-600 text-white p-2 rounded shadow-sm"
                               title="Confirm Shipment"
                             >
                               <Truck className="w-4 h-4" />
                             </button>
                             <button 
                               onClick={() => updateOrderStatus(order.id, OrderStatus.CANCELLED)}
                               className="bg-gray-100 hover:bg-gray-200 text-gray-600 p-2 rounded shadow-sm"
                               title="Cancel Order"
                             >
                               <XCircle className="w-4 h-4" />
                             </button>
                           </>
                         )}
                         {order.status === OrderStatus.SHIPPED && (
                           <button 
                              disabled
                              className="bg-green-100 text-green-700 p-2 rounded cursor-default"
                              title="Shipped"
                           >
                             <CheckCircle className="w-4 h-4" />
                           </button>
                         )}
                         {order.status === OrderStatus.CANCELLED && (
                           <span className="text-gray-400">-</span>
                         )}
                       </div>
                    </td>
                 </tr>
               )) : (
                 <tr>
                   <td colSpan={6} className="text-center py-12 text-gray-500">
                     No orders found in this view.
                   </td>
                 </tr>
               )}
             </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Orders;