import React from 'react';
import { BarChart3, Store, QrCode, Smartphone } from 'lucide-react';
import { Link } from 'react-router-dom';

const MerchantSection: React.FC = () => {
  return (
    <section id="merchants" className="py-24 bg-tara-dark text-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)', backgroundSize: '32px 32px' }}></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          
          <div className="lg:w-1/2">
            <div className="inline-block px-4 py-1.5 rounded-full border border-tara-secondary text-tara-secondary font-medium text-sm mb-6">
              For MSMEs & Partners
            </div>
            <h2 className="text-3xl md:text-5xl font-heading font-bold mb-6 leading-tight">
              Turn Casual Walk-ins into Loyal <span className="text-tara-secondary">Suki</span>
            </h2>
            <p className="text-gray-400 text-lg mb-8 leading-relaxed">
              Join the coalition. Gain access to enterprise-grade analytics, reward management, and a growing user base without the enterprise cost.
            </p>

            <div className="space-y-6">
              {[
                { title: "Unified Dashboard", desc: "Track revenue, customer retention, and reward redemption in real-time.", icon: BarChart3 },
                { title: "Instant Verification", desc: "Scan customer QR codes instantly to verify identity and process points.", icon: QrCode },
                { title: "Custom Campaigns", desc: "Create special offers for rainy days or barangay fiestas with a few clicks.", icon: Store }
              ].map((item, i) => (
                <div key={i} className="flex gap-4">
                  <div className="bg-white/10 p-3 rounded-lg h-fit">
                    <item.icon className="w-6 h-6 text-tara-secondary" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg mb-1">{item.title}</h4>
                    <p className="text-gray-400 text-sm">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-10">
              <Link to="/partner" className="inline-block bg-tara-secondary text-tara-dark px-8 py-3 rounded-xl font-bold hover:bg-amber-400 transition-colors">
                Become a Partner Merchant
              </Link>
            </div>
          </div>

          <div className="lg:w-1/2 w-full">
            {/* Abstract Dashboard Visualization */}
            <div className="relative bg-gray-800 rounded-2xl border border-gray-700 shadow-2xl p-6 md:p-8">
              <div className="flex items-center justify-between mb-8 border-b border-gray-700 pb-4">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full bg-red-500"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                  <div className="w-3 h-3 rounded-full bg-green-500"></div>
                </div>
                <div className="text-gray-400 text-xs font-mono">merchant.sukinomics.ph</div>
              </div>
              
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="bg-gray-700/50 p-4 rounded-xl">
                  <p className="text-gray-400 text-xs uppercase mb-1">Today's Revenue</p>
                  <p className="text-2xl font-bold text-white">₱12,450</p>
                  <p className="text-emerald-400 text-xs flex items-center mt-1">
                    ↑ 12% vs last week
                  </p>
                </div>
                <div className="bg-gray-700/50 p-4 rounded-xl">
                  <p className="text-gray-400 text-xs uppercase mb-1">Active Suki</p>
                  <p className="text-2xl font-bold text-white">142</p>
                  <p className="text-tara-secondary text-xs flex items-center mt-1">
                    8 New today
                  </p>
                </div>
              </div>

              {/* Chart Placeholder */}
              <div className="h-48 bg-gray-700/30 rounded-xl mb-6 flex items-end justify-between px-4 pb-4 gap-2">
                {[40, 65, 45, 80, 55, 90, 70].map((h, i) => (
                  <div key={i} className="w-full bg-tara-primary rounded-t-sm opacity-80 hover:opacity-100 transition-opacity" style={{ height: `${h}%` }}></div>
                ))}
              </div>

              <div className="flex justify-between items-center text-sm text-gray-400">
                <span>Recent Transactions</span>
                <span className="text-tara-secondary cursor-pointer hover:underline">View All</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default MerchantSection;