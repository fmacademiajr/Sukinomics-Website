import React from 'react';
import { Star, Award, Crown } from 'lucide-react';
import { Tier } from '../types';

const tiers: Tier[] = [
  {
    name: "Kaibigan",
    translation: "Friend",
    benefits: ["Basic Point Earning (1x)", "Birthday Rewards", "Access to Public Raffles"],
    color: "bg-teal-50 border-teal-200 text-teal-700",
    icon: Star
  },
  {
    name: "Kapamilya",
    translation: "Family",
    benefits: ["1.5x Point Multiplier", "Family Pooling Unlocked", "Exclusive Merchant Deals"],
    color: "bg-blue-50 border-blue-200 text-blue-700",
    icon: UsersIcon
  },
  {
    name: "Kabayan",
    translation: "Compatriot",
    benefits: ["2x Point Multiplier", "Priority Support", "VIP Event Access", "No Expiry on Points"],
    color: "bg-amber-50 border-amber-200 text-amber-700",
    icon: Crown
  }
];

// Helper icon component since we can't import Users again easily if name conflicts
function UsersIcon(props: any) {
  return (
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      width="24" 
      height="24" 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      {...props}
    >
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  );
}

const Tiers: React.FC = () => {
  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-gray-900 mb-4">
            Grow Your Status
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            From a friendly face to a pillar of the community. Climb the ranks to unlock better rewards for you and your family.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {tiers.map((tier, index) => (
            <div key={index} className={`relative rounded-3xl p-8 border-2 ${tier.color} transition-transform hover:-translate-y-2`}>
              <div className="absolute top-0 right-0 p-6 opacity-10">
                <tier.icon className="w-24 h-24" />
              </div>
              
              <div className="relative z-10">
                <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center mb-6">
                  <tier.icon className="w-6 h-6" />
                </div>
                
                <h3 className="text-2xl font-bold mb-1">{tier.name}</h3>
                <p className="text-sm font-medium opacity-75 uppercase tracking-wider mb-6">{tier.translation}</p>
                
                <ul className="space-y-4">
                  {tier.benefits.map((benefit, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm font-medium">
                      <div className="mt-1 min-w-[6px] h-[6px] rounded-full bg-current opacity-60" />
                      {benefit}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Tiers;