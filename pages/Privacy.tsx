import React from 'react';

const Privacy: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 py-24">
      <h1 className="text-3xl font-heading font-bold mb-8">Privacy Policy</h1>
      <div className="prose prose-teal max-w-none text-gray-600">
        <p>Last updated: October 2025</p>
        <p>At Sukinomics, we take your privacy seriously. This policy describes how we collect, use, and handle your information.</p>
        
        <h3 className="text-xl font-bold text-gray-900 mt-8 mb-4">1. Information We Collect</h3>
        <p>We collect information you provide directly to us, such as when you create an account, scan a QR code, or redeem a reward. This may include your name, phone number, and transaction history.</p>

        <h3 className="text-xl font-bold text-gray-900 mt-8 mb-4">2. How We Use Information</h3>
        <p>We use your information to operate the platform, process your rewards, and provide analytics to merchants (in aggregated, anonymized form).</p>

        <h3 className="text-xl font-bold text-gray-900 mt-8 mb-4">3. Data Security</h3>
        <p>We implement industry-standard security measures to protect your data. Your transaction history is stored securely and is never sold to third-party advertisers.</p>
        
        <p className="mt-8">For questions, contact privacy@sukinomics.ph</p>
      </div>
    </div>
  );
};

export default Privacy;