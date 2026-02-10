import React from 'react';

const Terms: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 py-24">
      <h1 className="text-3xl font-heading font-bold mb-8">Terms of Service</h1>
      <div className="prose prose-teal max-w-none text-gray-600">
        <p>Welcome to Sukinomics. By using our platform, you agree to these terms.</p>
        
        <h3 className="text-xl font-bold text-gray-900 mt-8 mb-4">1. Acceptance of Terms</h3>
        <p>By accessing or using the Sukinomics app or website, you agree to be bound by these Terms of Service.</p>

        <h3 className="text-xl font-bold text-gray-900 mt-8 mb-4">2. User Accounts</h3>
        <p>You are responsible for maintaining the confidentiality of your account credentials. You agree to notify us immediately of any unauthorized use of your account.</p>

        <h3 className="text-xl font-bold text-gray-900 mt-8 mb-4">3. Points and Rewards</h3>
        <p>Points have no cash value and can only be redeemed for rewards within the Sukinomics platform. We reserve the right to modify reward values at any time.</p>
        
        <p className="mt-8">For support, contact support@sukinomics.ph</p>
      </div>
    </div>
  );
};

export default Terms;