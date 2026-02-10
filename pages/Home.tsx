import React from 'react';
import Hero from '../components/Hero';
import Features from '../components/Features';
import Tiers from '../components/Tiers';
import MerchantSection from '../components/MerchantSection';
import { Link } from 'react-router-dom';

const Home: React.FC = () => {
  return (
    <>
      <Hero />
      <Features />
      <Tiers />
      <MerchantSection />
      
      {/* Simple CTA Section */}
      <section className="py-20 bg-gradient-to-br from-teal-600 to-teal-800 text-white text-center px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-heading font-bold mb-6">Ready to Join the Community?</h2>
          <p className="text-teal-100 text-lg mb-8 max-w-2xl mx-auto">
            Whether you're a shopper looking for rewards or a business looking to grow, Sukinomics is your partner in progress.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link to="/download" className="bg-white text-teal-700 px-8 py-4 rounded-xl font-bold text-lg hover:bg-gray-100 transition-colors shadow-lg">
              Download App
            </Link>
            <Link to="/partner" className="bg-teal-700 border border-teal-500 text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-teal-600 transition-colors">
              Register Business
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};

export default Home;