import React from 'react';
import { useProducts } from '../../context/ProductContext';
import { ArrowUpRight, ArrowDownRight, Package, ShoppingCart, DollarSign, AlertCircle } from 'lucide-react';

const DashboardCard: React.FC<{ title: string; children: React.ReactNode; date?: string }> = ({ title, children, date }) => (
  <div className="bg-white border border-gray-200 rounded shadow-sm">
    <div className="flex justify-between items-center px-4 py-2 border-b border-gray-100 bg-gray-50">
      <h3 className="font-semibold text-gray-800 text-sm">{title}</h3>
      {date && <span className="text-xs text-gray-500">{date}</span>}
    </div>
    <div className="p-4">
      {children}
    </div>
  </div>
);

const AdminDashboard: React.FC = () => {
  const { products } = useProducts();
  
  // Mock Stats
  const totalSales = 12450.00;
  const ordersToday = 12;
  const unitsToday = 18;
  const lowStock = products.length > 2 ? 2 : 0;

  return (
    <div className="max-w-7xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Dashboard</h1>
        <div className="bg-white border border-gray-300 rounded px-3 py-1 text-sm shadow-sm flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-green-500"></span>
          <span>Marketplace: <strong>Baytak.com</strong></span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        
        {/* Sales Summary */}
        <DashboardCard title="Sales Summary" date="Last updated: Just now">
           <div className="flex flex-col gap-4">
             <div className="flex justify-between items-end">
                <div>
                   <p className="text-xs text-gray-500 uppercase font-bold tracking-wider">Today's Sales</p>
                   <p className="text-2xl font-bold text-gray-900">${(totalSales / 30).toFixed(2)}</p>
                </div>
                <div className="text-green-600 flex items-center text-sm font-medium">
                  <ArrowUpRight className="w-4 h-4 mr-1" /> 4.5%
                </div>
             </div>
             <div className="grid grid-cols-2 gap-4 border-t border-gray-100 pt-4">
                <div>
                   <p className="text-xs text-gray-500">Orders</p>
                   <p className="text-lg font-bold">{ordersToday}</p>
                </div>
                <div>
                   <p className="text-xs text-gray-500">Units</p>
                   <p className="text-lg font-bold">{unitsToday}</p>
                </div>
             </div>
           </div>
        </DashboardCard>

        {/* Inventory Planning */}
        <DashboardCard title="Inventory Planning">
           <div className="flex flex-col gap-3">
             <div className="flex items-center justify-between p-2 bg-blue-50 rounded border border-blue-100">
               <div className="flex items-center gap-2">
                 <Package className="w-5 h-5 text-blue-600" />
                 <span className="text-sm font-medium text-blue-900">Active Listings</span>
               </div>
               <span className="font-bold text-blue-900">{products.length}</span>
             </div>
             <div className="flex items-center justify-between p-2 bg-orange-50 rounded border border-orange-100">
               <div className="flex items-center gap-2">
                 <AlertCircle className="w-5 h-5 text-orange-600" />
                 <span className="text-sm font-medium text-orange-900">Restock Recommended</span>
               </div>
               <span className="font-bold text-orange-900">{lowStock}</span>
             </div>
           </div>
        </DashboardCard>

        {/* Buyer Messages */}
        <DashboardCard title="Buyer Messages">
           <div className="flex items-center justify-between py-2">
              <span className="text-sm text-gray-600">Response needed under 24h</span>
              <span className="font-bold text-gray-900">0</span>
           </div>
           <div className="flex items-center justify-between py-2 border-t border-gray-100">
              <span className="text-sm text-gray-600">Response needed over 24h</span>
              <span className="font-bold text-red-600">0</span>
           </div>
           <button className="mt-2 w-full text-center text-sm text-brand-600 hover:underline">
             Go to Messages
           </button>
        </DashboardCard>

        {/* Account Health */}
        <DashboardCard title="Account Health">
           <div className="flex flex-col items-center justify-center h-32 gap-2">
              <div className="w-16 h-16 rounded-full border-4 border-green-500 flex items-center justify-center bg-green-50">
                <span className="text-2xl font-bold text-green-700">200</span>
              </div>
              <p className="text-sm font-medium text-gray-700">Rating: Healthy</p>
           </div>
        </DashboardCard>

        {/* Total Balance */}
        <div className="col-span-1 md:col-span-2 bg-white border border-gray-200 rounded shadow-sm p-4">
           <div className="flex justify-between items-center mb-4">
              <h3 className="font-semibold text-gray-800">Total Balance</h3>
              <span className="text-xs text-gray-500">Closes in 3 days</span>
           </div>
           <div className="flex items-center gap-4">
              <div className="bg-gray-100 p-3 rounded-full">
                <DollarSign className="w-6 h-6 text-gray-600" />
              </div>
              <div>
                 <p className="text-3xl font-bold text-gray-900">$1,240.50</p>
                 <p className="text-sm text-gray-500">Transfer scheduled for Nov 24, 2024</p>
              </div>
           </div>
           <div className="mt-4 flex gap-2">
              <button className="bg-white border border-gray-300 text-gray-700 px-3 py-1 text-sm rounded hover:bg-gray-50">View Payments</button>
              <button className="bg-white border border-gray-300 text-gray-700 px-3 py-1 text-sm rounded hover:bg-gray-50">Request Transfer</button>
           </div>
        </div>

      </div>
    </div>
  );
};

export default AdminDashboard;
