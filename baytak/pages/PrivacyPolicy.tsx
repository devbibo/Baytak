import React from 'react';

const PrivacyPolicy: React.FC = () => {
  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <h1 className="text-3xl font-bold text-gray-900 mb-6">Privacy Notice</h1>
      
      <div className="bg-white p-8 rounded shadow-sm border border-gray-200 space-y-6">
        <p className="text-sm text-gray-500 mb-4">Last Updated: November 2024</p>
        
        <p>
          We know that you care how information about you is used and shared, and we appreciate your trust that we will do so carefully and sensibly. This Privacy Notice describes how Baytak collects and processes your personal information through Baytak websites, devices, products, services, and applications that reference this Privacy Notice.
        </p>

        <h2 className="text-xl font-bold text-gray-900">What Personal Information About Customers Does Baytak Collect?</h2>
        <p>We collect your personal information in order to provide and continually improve our products and services.</p>
        <ul className="list-disc list-inside ml-4 space-y-2">
          <li><strong>Information You Give Us:</strong> We receive and store any information you provide in relation to Baytak Services.</li>
          <li><strong>Automatic Information:</strong> We automatically collect and store certain types of information about your use of Baytak Services, including your interaction with content and services available through Baytak Services.</li>
        </ul>

        <h2 className="text-xl font-bold text-gray-900">For What Purposes Does Baytak Use Your Personal Information?</h2>
        <p>We use your personal information to operate, provide, develop, and improve the products and services that we offer our customers. These purposes include:</p>
        <ul className="list-disc list-inside ml-4 space-y-2">
           <li>Purchase and delivery of products and services.</li>
           <li>Provide, troubleshoot, and improve Baytak Services.</li>
           <li>Recommendations and personalization.</li>
           <li>Communicate with you.</li>
        </ul>

        <h2 className="text-xl font-bold text-gray-900">Does Baytak Share Your Personal Information?</h2>
        <p>Information about our customers is an important part of our business, and we are not in the business of selling our customers' personal information to others.</p>
      </div>
    </div>
  );
};

export default PrivacyPolicy;