import React from 'react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
  return (
    <footer className="bg-brand-900 text-white mt-12">
      <div className="bg-brand-700 py-4 text-center cursor-pointer hover:bg-brand-600 transition-colors" onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})}>
        <span className="text-sm font-medium">Back to top</span>
      </div>
      
      <div className="container mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-4 gap-8 text-sm">
        <div>
          <h3 className="font-bold text-lg mb-4">Get to Know Us</h3>
          <ul className="space-y-2 text-brand-100">
            <li><a href="#" className="hover:underline">About Baytak</a></li>
            <li><a href="#" className="hover:underline">Careers</a></li>
            <li><a href="#" className="hover:underline">Press Releases</a></li>
            <li><a href="#" className="hover:underline">Baytak Science</a></li>
          </ul>
        </div>
        
        <div>
          <h3 className="font-bold text-lg mb-4">Connect with Us</h3>
          <ul className="space-y-2 text-brand-100">
            <li><a href="#" className="hover:underline">Facebook</a></li>
            <li><a href="#" className="hover:underline">Twitter</a></li>
            <li><a href="#" className="hover:underline">Instagram</a></li>
          </ul>
        </div>

        <div>
          <h3 className="font-bold text-lg mb-4">Make Money with Us</h3>
          <ul className="space-y-2 text-brand-100">
            <li><Link to="/admin" className="hover:underline">Sell on Baytak (Admin)</Link></li>
            <li><a href="#" className="hover:underline">Supply to Baytak</a></li>
            <li><a href="#" className="hover:underline">Become an Affiliate</a></li>
          </ul>
        </div>

        <div>
          <h3 className="font-bold text-lg mb-4">Let Us Help You</h3>
          <ul className="space-y-2 text-brand-100">
            <li><a href="#" className="hover:underline">Your Account</a></li>
            <li><a href="#" className="hover:underline">Your Orders</a></li>
            <li><a href="#" className="hover:underline">Shipping Rates</a></li>
            <li><a href="#" className="hover:underline">Help & Customer Service</a></li>
            <li><Link to="/return-policy" className="hover:underline">Returns & Replacements</Link></li>
          </ul>
        </div>
      </div>

      <div className="border-t border-brand-700 py-6 text-center text-xs text-brand-100">
        <p>&copy; {new Date().getFullYear()} Baytak, Inc. or its affiliates. All rights reserved.</p>
        <div className="mt-2 flex justify-center gap-4">
          <Link to="/privacy" className="hover:underline">Privacy Notice</Link>
          <Link to="/return-policy" className="hover:underline">Conditions of Use</Link>
          <span className="cursor-pointer hover:underline">Interest-Based Ads</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;