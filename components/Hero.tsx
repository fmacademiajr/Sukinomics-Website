import React from 'react';
import { ArrowRight, Smartphone, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';

const Hero: React.FC = () => {
  return (
    <div className="relative overflow-hidden bg-white pt-16 pb-32 lg:pt-24 lg:pb-40">
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-center gap-12">
        
        {/* Text Content */}
        <div className="flex-1 text-center lg:text-left z-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-teal-50 text-tara-primary font-semibold text-sm mb-6 border border-teal-100">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-teal-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-teal-500"></span>
            </span>
            Now supporting 500+ MSMEs across Metro Manila
          </div>
          
          <h1 className="text-5xl lg:text-7xl font-heading font-extrabold text-gray-900 tracking-tight mb-6">
            Rewarding Every <span className="text-tara-primary">Suki</span>,<br />
            Empowering Every <span className="text-tara-secondary">Barangay</span>.
          </h1>
          
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
            The first coalition loyalty platform designed for the Filipino spirit. 
            Earn points, play games, and share rewards with your family—all in one secure offline-first app.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
            <Link to="/download" className="flex items-center justify-center gap-2 bg-tara-primary text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-teal-800 transition-all shadow-xl shadow-teal-700/20 transform hover:-translate-y-1">
              Start Earning
              <ArrowRight className="w-5 h-5" />
            </Link>
            <Link to="/partner" className="flex items-center justify-center gap-2 bg-white text-gray-700 border border-gray-200 px-8 py-4 rounded-xl font-bold text-lg hover:bg-gray-50 transition-all">
              Partner with Us
            </Link>
          </div>
          
          <div className="mt-10 flex items-center justify-center lg:justify-start gap-6 text-sm text-gray-500 font-medium">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-tara-primary" />
              Secure Data
            </div>
            <div className="flex items-center gap-2">
              <Smartphone className="w-5 h-5 text-tara-secondary" />
              Works Offline
            </div>
          </div>
        </div>

        {/* Hero Image / Illustration */}
        <div className="flex-1 relative w-full max-w-lg lg:max-w-xl">
          <div className="relative rounded-3xl overflow-hidden shadow-2xl border-8 border-gray-900 aspect-[4/5] mx-auto bg-gray-100">
            {/* Using a placeholder that looks like a mobile app interface or a happy shopper */}
            <img 
              src="https://picsum.photos/seed/filipino_market/800/1000" 
              alt="Happy customer scanning QR code"
              className="object-cover w-full h-full opacity-90 hover:scale-105 transition-transform duration-700"
            />
            {/* Overlay UI Mockup Elements */}
            <div className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-sm p-4 rounded-xl shadow-lg border border-gray-100">
              <div className="flex justify-between items-center mb-2">
                <div>
                  <p className="text-xs text-gray-500 uppercase font-bold tracking-wide">Current Tier</p>
                  <p className="text-tara-primary font-heading font-bold text-lg">Kapamilya Status</p>
                </div>
                <div className="text-right">
                  <p className="text-xs text-gray-500 uppercase font-bold tracking-wide">Points</p>
                  <p className="text-tara-secondary font-heading font-bold text-lg">1,250 PTS</p>
                </div>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-tara-primary h-2 rounded-full" style={{ width: '65%' }}></div>
              </div>
            </div>
          </div>
          
          {/* Decorative blobs */}
          <div className="absolute -top-10 -right-10 w-64 h-64 bg-tara-secondary/20 rounded-full blur-3xl -z-10"></div>
          <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-tara-primary/20 rounded-full blur-3xl -z-10"></div>
        </div>
      </div>
    </div>
  );
};

export default Hero;