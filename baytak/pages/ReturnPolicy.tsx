import React from 'react';

const ReturnPolicy: React.FC = () => {
  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <h1 className="text-3xl font-bold text-gray-900 mb-6">Returns & Refunds</h1>
      
      <div className="bg-white p-8 rounded shadow-sm border border-gray-200 space-y-6">
        <div className="bg-red-50 border border-red-200 p-4 rounded mb-6 text-red-800 font-medium">
           IMPORTANT: All sales on Baytak are final.
        </div>

        <h2 className="text-xl font-bold text-gray-900">No Returns Policy</h2>
        <p>
          At Baytak, we strive to offer the highest quality kitchenware at the best possible prices. To maintain these low prices and ensure the hygiene and safety of our products, <strong>we do not accept returns or exchanges</strong> on any items once they have been purchased and delivered.
        </p>
        
        <h2 className="text-xl font-bold text-gray-900">Damaged or Defective Items</h2>
        <p>
          While we do not accept returns for change of mind, we stand by the quality of our products. If your order arrives damaged or if you receive the wrong item, please contact us immediately via WhatsApp or Email within 24 hours of delivery.
        </p>
        <p>
          We will review your claim and, at our sole discretion, may offer a replacement for damaged goods upon provision of photographic evidence.
        </p>

        <h2 className="text-xl font-bold text-gray-900">Warranty</h2>
        <p>
          Baytak products are sold "as is" without any additional warranty beyond the initial quality check upon delivery.
        </p>
      </div>
    </div>
  );
};

export default ReturnPolicy;