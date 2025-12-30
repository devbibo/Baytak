import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Search, Bell, Settings, HelpCircle } from 'lucide-react';

interface AdminLayoutProps {
  children: React.ReactNode;
}

const AdminLayout: React.FC<AdminLayoutProps> = ({ children }) => {
  const location = useLocation();

  const isActive = (path: string) => location.pathname.includes(path);

  return (
    <div className="min-h-screen bg-gray-100 font-sans">
      {/* Top Header */}
      <header className="bg-white border-b border-gray-300">
        <div className="flex items-center justify-between px-4 py-2">
          <div className="flex items-center gap-4">
             <Link to="/admin" className="flex items-center gap-1 text-brand-900 font-bold text-xl">
               Baytak <span className="text-sm font-normal text-gray-600">Seller Central</span>
             </Link>
             <div className="hidden md:flex items-center border border-gray-300 rounded overflow-hidden">
               <div className="bg-gray-100 px-2 py-1 text-xs border-r border-gray-300 text-gray-600">
                 www.baytak.com
               </div>
               <input type="text" placeholder="Search" className="px-2 py-1 text-sm focus:outline-none w-48" />
               <button className="px-2 py-1 text-gray-500 hover:text-brand-600">
                 <Search className="w-4 h-4" />
               </button>
             </div>
          </div>
          <div className="flex items-center gap-4 text-gray-600 text-sm">
            <div className="flex items-center gap-1 cursor-pointer hover:text-brand-600">
              <span>English</span>
            </div>
            <div className="flex items-center gap-1 cursor-pointer hover:text-brand-600">
              <span>Messages</span>
            </div>
            <div className="flex items-center gap-1 cursor-pointer hover:text-brand-600">
              <span>Help</span>
              <HelpCircle className="w-4 h-4" />
            </div>
            <div className="flex items-center gap-1 cursor-pointer hover:text-brand-600">
              <span>Settings</span>
              <Settings className="w-4 h-4" />
            </div>
            <Link to="/" className="text-brand-600 hover:underline">
              Exit Admin
            </Link>
          </div>
        </div>
        
        {/* Navigation Tabs */}
        <nav className="flex items-center gap-1 px-4 overflow-x-auto border-t border-gray-200 bg-white">
          {[
            { name: 'Dashboard', path: '/admin/dashboard' },
            { name: 'Catalog', path: '/admin/catalog' },
            { name: 'Inventory', path: '/admin/inventory' },
            { name: 'Pricing', path: '/admin/pricing' },
            { name: 'Orders', path: '/admin/orders' },
            { name: 'Advertising', path: '/admin/advertising' },
            { name: 'Store', path: '/admin/store' },
            { name: 'Reports', path: '/admin/reports' },
            { name: 'Performance', path: '/admin/performance' },
          ].map((item) => (
            <Link
              key={item.name}
              to={item.path === '/admin/dashboard' ? '/admin' : item.path}
              className={`px-3 py-3 text-sm font-medium border-b-2 transition-colors whitespace-nowrap ${
                (item.path === '/admin/dashboard' && location.pathname === '/admin') || (item.path !== '/admin/dashboard' && isActive(item.path))
                  ? 'border-brand-600 text-brand-900'
                  : 'border-transparent text-gray-600 hover:text-brand-600 hover:border-gray-300'
              }`}
            >
              {item.name}
            </Link>
          ))}
        </nav>
      </header>

      <main className="p-4 md:p-6">
        {children}
      </main>

      <footer className="border-t border-gray-300 p-6 text-center text-xs text-gray-500 mt-auto">
        <div className="flex justify-center gap-4 mb-2">
          <a href="#" className="hover:underline">Rate this page</a>
          <a href="#" className="hover:underline">Get support</a>
          <a href="#" className="hover:underline">Seller Blog</a>
        </div>
        &copy; {new Date().getFullYear()}, Baytak Services LLC.
      </footer>
    </div>
  );
};

export default AdminLayout;
