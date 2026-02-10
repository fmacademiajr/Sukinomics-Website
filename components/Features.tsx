import React from 'react';
import { Gamepad2, Users, QrCode, WifiOff } from 'lucide-react';
import { Feature } from '../types';

const features: Feature[] = [
  {
    title: "Gamified Rewards",
    description: "It's not just points. Play daily scratch cards, spin wheels, and trivia to earn badges and climb leaderboards.",
    icon: Gamepad2,
    color: "bg-purple-100 text-purple-600",
  },
  {
    title: "Family Sharing (Bayanihan)",
    description: "Pool points with your family circle. Achieve goals faster together and share rewards across the group.",
    icon: Users,
    color: "bg-blue-100 text-blue-600",
  },
  {
    title: "Scan & Earn Everywhere",
    description: "One QR code for hundreds of partners. Whether it's your local bakery or the hardware store, earn unified points.",
    icon: QrCode,
    color: "bg-tara-secondary/20 text-tara-secondary",
  },
  {
    title: "Offline-First Design",
    description: "Slow internet? No problem. Access your wallet and save transactions even when connectivity is low.",
    icon: WifiOff,
    color: "bg-emerald-100 text-emerald-600",
  }
];

const Features: React.FC = () => {
  return (
    <section id="customers" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-tara-primary font-semibold tracking-wide uppercase text-sm mb-3">Designed for You</h2>
          <h3 className="text-3xl md:text-4xl font-heading font-bold text-gray-900 mb-6">
            More Than Just a Loyalty Card
          </h3>
          <p className="text-lg text-gray-600">
            Sukinomics brings the <span className="italic font-medium">bayanihan</span> spirit to digital rewards. 
            We've built a platform that understands how Filipinos shop, play, and share.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 group">
              <div className={`w-14 h-14 rounded-xl flex items-center justify-center mb-6 ${feature.color} group-hover:scale-110 transition-transform`}>
                <feature.icon className="w-7 h-7" />
              </div>
              <h4 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h4>
              <p className="text-gray-600 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;