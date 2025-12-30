import React, { useState } from 'react';
import { Lock } from 'lucide-react';
import { Link } from 'react-router-dom';

interface AdminLoginProps {
  onLogin: () => void;
}

const AdminLogin: React.FC<AdminLoginProps> = ({ onLogin }) => {
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === '20677') {
      sessionStorage.setItem('baytak_admin_auth', 'true');
      onLogin();
    } else {
      setError('Invalid password');
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="bg-white p-8 rounded-lg shadow-md max-w-sm w-full border border-gray-200">
        <div className="flex flex-col items-center mb-6">
           <div className="w-12 h-12 bg-brand-100 rounded-full flex items-center justify-center text-brand-600 mb-2">
             <Lock className="w-6 h-6" />
           </div>
           <h1 className="text-2xl font-bold text-gray-900">Seller Central</h1>
           <p className="text-gray-500 text-sm">Protected Area</p>
        </div>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
            <input 
              type="password" 
              className="w-full px-3 py-2 border border-gray-300 rounded focus:ring-2 focus:ring-brand-500 focus:outline-none"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                setError('');
              }}
              placeholder="Enter admin password"
            />
          </div>
          {error && <p className="text-red-500 text-sm">{error}</p>}
          <button 
            type="submit"
            className="w-full bg-brand-600 text-white py-2 rounded font-medium hover:bg-brand-700 transition-colors"
          >
            Access Dashboard
          </button>
        </form>
        <div className="mt-4 text-center">
          <Link to="/" className="text-sm text-brand-600 hover:underline">Return to Store</Link>
        </div>
      </div>
    </div>
  );
};

export default AdminLogin;