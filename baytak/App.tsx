import React, { useState } from 'react';
import { HashRouter, Routes, Route, Link, useNavigate, Outlet } from 'react-router-dom';
import { CartProvider, useCart } from './context/CartContext';
import { ProductProvider } from './context/ProductContext';
import { OrderProvider, useOrders } from './context/OrderContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import ProductList from './pages/ProductList';
import ProductDetail from './pages/ProductDetail';
import PrivacyPolicy from './pages/PrivacyPolicy';
import ReturnPolicy from './pages/ReturnPolicy';
import AdminLayout from './components/AdminLayout';
import AdminDashboard from './pages/admin/Dashboard';
import Inventory from './pages/admin/Inventory';
import ProductEditor from './pages/admin/ProductEditor';
import Orders from './pages/admin/Orders';
import Pricing from './pages/admin/Pricing';
import AdminLogin from './pages/admin/Login';
import { MessageCircle } from 'lucide-react';
import { OrderStatus } from './types';

const CartPage: React.FC = () => {
  const { cart, removeFromCart, updateQuantity, cartTotal, cartCount, clearCart, generateWhatsAppLink } = useCart();
  const { addOrder } = useOrders();
  const navigate = useNavigate();
  const [customerName, setCustomerName] = useState('');
  const [error, setError] = useState('');

  const handleCheckout = () => {
    if (!customerName.trim()) {
      setError('Please enter your name to complete the order.');
      return;
    }

    // 1. Create Order Record for Admin
    const newOrder = {
      id: `ORD-${Math.floor(Math.random() * 100000)}`,
      customerName: customerName,
      date: new Date().toISOString(),
      total: cartTotal,
      status: OrderStatus.PENDING,
      items: [...cart]
    };
    addOrder(newOrder);

    // 2. Open WhatsApp
    const link = generateWhatsAppLink();
    window.open(link, '_blank');

    // 3. Clear Cart and Redirect
    clearCart();
    // navigate('/'); // Optional: redirect home or show success message
    alert("Thank you! Your order has been recorded. Please complete the message on WhatsApp.");
    navigate('/');
  };

  if (cartCount === 0) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
         <h1 className="text-2xl font-bold mb-4">Your Baytak Cart is empty.</h1>
         <p className="text-gray-600 mb-8">Check your Saved for later items below or continue shopping.</p>
         <button onClick={() => navigate('/')} className="bg-brand-500 text-white px-6 py-2 rounded shadow hover:bg-brand-600">
           Continue Shopping
         </button>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 bg-gray-50 min-h-screen">
      <h1 className="text-2xl font-bold mb-6">Shopping Cart</h1>
      <div className="flex flex-col lg:flex-row gap-8">
        {/* Cart Items */}
        <div className="flex-1 bg-white p-6 rounded shadow-sm border border-gray-200">
           <div className="flex justify-between border-b pb-2 mb-4">
             <span className="text-gray-500 text-sm">Price</span>
           </div>
           {cart.map(item => (
             <div key={item.id} className="flex flex-col sm:flex-row gap-4 py-4 border-b border-gray-100 last:border-0">
                <div className="w-32 h-32 flex-shrink-0 bg-gray-100 rounded overflow-hidden">
                  <img src={item.image} alt={item.name} className="w-full h-full object-contain mix-blend-multiply" />
                </div>
                <div className="flex-1">
                   <Link to={`/product/${item.id}`} className="font-medium text-lg text-brand-700 hover:underline line-clamp-2">{item.name}</Link>
                   <p className="text-xs text-green-600 my-1">In Stock</p>
                   <div className="flex items-center gap-4 mt-2">
                      <select 
                        value={item.quantity} 
                        onChange={(e) => updateQuantity(item.id, Number(e.target.value))}
                        className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-brand-500 focus:border-brand-500 p-1.5"
                      >
                        {[1,2,3,4,5,6,7,8,9,10].map(n => <option key={n} value={n}>Qty: {n}</option>)}
                      </select>
                      <span className="text-gray-300">|</span>
                      <button onClick={() => removeFromCart(item.id)} className="text-sm text-brand-600 hover:underline">Delete</button>
                   </div>
                </div>
                <div className="text-right font-bold text-lg">
                  ${(item.price * item.quantity).toFixed(2)}
                </div>
             </div>
           ))}
        </div>

        {/* Checkout Summary */}
        <div className="w-full lg:w-80 h-fit bg-white p-6 rounded shadow-sm border border-gray-200">
           <div className="text-lg mb-4">
             Subtotal ({cartCount} items): <span className="font-bold">${cartTotal.toFixed(2)}</span>
           </div>
           
           <div className="mb-4">
             <label className="block text-sm font-bold text-gray-700 mb-1">Your Name <span className="text-red-500">*</span></label>
             <input 
               type="text" 
               className={`w-full border rounded p-2 text-sm ${error ? 'border-red-500' : 'border-gray-300'}`}
               placeholder="Enter full name"
               value={customerName}
               onChange={(e) => {setCustomerName(e.target.value); setError('')}}
             />
             {error && <p className="text-red-500 text-xs mt-1">{error}</p>}
           </div>

           <button 
             onClick={handleCheckout}
             className="w-full bg-green-500 hover:bg-green-600 text-white font-bold py-3 rounded-lg shadow flex items-center justify-center gap-2 mb-4 transition-transform active:scale-95"
           >
             <MessageCircle className="w-5 h-5" /> Proceed to Checkout
           </button>
           
           <p className="text-xs text-gray-500 text-center">
             Checkout is processed securely via WhatsApp. A representative will confirm your order details.
           </p>
        </div>
      </div>
    </div>
  );
};

const MainLayout: React.FC = () => (
  <div className="flex flex-col min-h-screen font-sans text-gray-800">
    <Navbar />
    <main className="flex-1 bg-white">
      <Outlet />
    </main>
    <Footer />
  </div>
);

const AdminRouteWrapper: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    return sessionStorage.getItem('baytak_admin_auth') === 'true';
  });

  if (!isAuthenticated) {
    return <AdminLogin onLogin={() => setIsAuthenticated(true)} />;
  }

  return (
    <AdminLayout>
      <Outlet />
    </AdminLayout>
  );
};

const App: React.FC = () => {
  return (
    <HashRouter>
      <ProductProvider>
        <OrderProvider>
          <CartProvider>
            <Routes>
              {/* Customer Routes */}
              <Route path="/" element={<MainLayout />}>
                <Route index element={<Home />} />
                <Route path="category/:category" element={<ProductList />} />
                <Route path="search" element={<ProductList />} />
                <Route path="product/:id" element={<ProductDetail />} />
                <Route path="cart" element={<CartPage />} />
                <Route path="privacy" element={<PrivacyPolicy />} />
                <Route path="return-policy" element={<ReturnPolicy />} />
              </Route>
              
              {/* Admin Routes */}
              <Route path="/admin" element={<AdminRouteWrapper />}>
                <Route index element={<AdminDashboard />} />
                <Route path="dashboard" element={<AdminDashboard />} />
                <Route path="catalog" element={<ProductEditor />} /> 
                <Route path="inventory" element={<Inventory />} />
                <Route path="inventory/add" element={<ProductEditor />} />
                <Route path="inventory/edit/:id" element={<ProductEditor />} />
                <Route path="orders" element={<Orders />} />
                <Route path="pricing" element={<Pricing />} />
                <Route path="*" element={<div className="p-8">Page under construction</div>} />
              </Route>
            </Routes>
          </CartProvider>
        </OrderProvider>
      </ProductProvider>
    </HashRouter>
  );
};

export default App;