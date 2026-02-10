import React, { useState } from 'react';
import { Store, CheckCircle } from 'lucide-react';

const Partner: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-gray-50 pt-20 pb-24 flex items-center justify-center px-4">
        <div className="bg-white p-8 rounded-3xl shadow-lg max-w-md text-center">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-8 h-8 text-green-600" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Salamat, Partner!</h2>
          <p className="text-gray-600 mb-6">
            We've received your application. Our community manager will contact you within 24 hours to help you set up your Suki store.
          </p>
          <button 
            onClick={() => setSubmitted(false)}
            className="text-tara-primary font-semibold hover:underline"
          >
            Submit another business
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-20 pb-24 bg-tara-dark text-white min-h-screen relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)', backgroundSize: '32px 32px' }}></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex flex-col md:flex-row gap-16">
        
        {/* Copy Section */}
        <div className="md:w-1/2 pt-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-tara-secondary/20 text-tara-secondary text-sm font-medium mb-6">
            <Store className="w-4 h-4" />
            Join 500+ MSMEs
          </div>
          <h1 className="text-4xl md:text-5xl font-heading font-bold mb-6 leading-tight">
            Grow Your Business with the Suki Economy
          </h1>
          <p className="text-gray-400 text-lg mb-8">
            Access enterprise-grade loyalty tools built for Filipino businesses. No setup fees, no expensive hardware required.
          </p>
          
          <ul className="space-y-4 mb-12">
            {[
              "Increase customer retention by 30%",
              "Digital loyalty card management",
              "Family & Barangay group targeting",
              "Real-time analytics dashboard"
            ].map((item, i) => (
              <li key={i} className="flex items-center gap-3">
                <div className="bg-tara-secondary/20 p-1 rounded-full">
                  <CheckCircle className="w-4 h-4 text-tara-secondary" />
                </div>
                <span className="font-medium">{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Form Section */}
        <div className="md:w-1/2">
          <div className="bg-white rounded-2xl p-8 shadow-2xl text-gray-900">
            <h3 className="text-2xl font-bold mb-6">Register Your Business</h3>
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">First Name</label>
                  <input required type="text" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-tara-primary focus:border-transparent outline-none" placeholder="Juan" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">Last Name</label>
                  <input required type="text" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-tara-primary focus:border-transparent outline-none" placeholder="Dela Cruz" />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">Business Name</label>
                <input required type="text" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-tara-primary focus:border-transparent outline-none" placeholder="Aling Nena's Sari-Sari Store" />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">Mobile Number</label>
                <input required type="tel" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-tara-primary focus:border-transparent outline-none" placeholder="0917 123 4567" />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">City / Municipality</label>
                <input required type="text" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-tara-primary focus:border-transparent outline-none" placeholder="Makati City" />
              </div>

              <div className="pt-2">
                <button type="submit" className="w-full bg-tara-primary text-white py-3 rounded-xl font-bold text-lg hover:bg-teal-800 transition-colors shadow-lg">
                  Submit Application
                </button>
                <p className="text-xs text-center text-gray-500 mt-4">
                  By submitting, you agree to our Terms and Privacy Policy.
                </p>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Partner;