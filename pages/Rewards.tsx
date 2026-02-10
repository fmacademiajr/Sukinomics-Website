import React from 'react';
import { RewardItem } from '../types';
import { ShoppingBag, Ticket, Gift } from 'lucide-react';

const mockRewards: RewardItem[] = [
  { id: '1', name: '₱50 GCash Load', points: 500, category: 'Digital', image: 'https://images.unsplash.com/photo-1556742049-0cfed4f7a07d?auto=format&fit=crop&q=80&w=400' },
  { id: '2', name: 'Jollibee Chickenjoy Solo', points: 850, category: 'Food', image: 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&q=80&w=400' },
  { id: '3', name: '2kg Jasmine Rice', points: 1200, category: 'Groceries', image: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&q=80&w=400' },
  { id: '4', name: 'National Bookstore Voucher', points: 1000, category: 'School', image: 'https://images.unsplash.com/photo-1554415707-6e8cfc93fe23?auto=format&fit=crop&q=80&w=400' },
  { id: '5', name: 'Free Haircut @ Reyes', points: 1500, category: 'Services', image: 'https://images.unsplash.com/photo-1585747860715-2ba37e788b70?auto=format&fit=crop&q=80&w=400' },
  { id: '6', name: 'Cinema Ticket', points: 2000, category: 'Entertainment', image: 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&q=80&w=400' },
];

const Rewards: React.FC = () => {
  return (
    <div className="pt-12 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-3xl md:text-5xl font-heading font-bold text-gray-900 mb-4">Rewards Catalog</h1>
          <p className="text-lg text-gray-600">Exchange your hard-earned points for things that matter.</p>
        </div>

        {/* Categories */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {['All', 'Food', 'Groceries', 'Digital', 'Services'].map((cat, i) => (
            <button key={i} className={`px-6 py-2 rounded-full font-medium transition-colors ${i === 0 ? 'bg-tara-primary text-white' : 'bg-white border border-gray-200 text-gray-600 hover:bg-gray-50'}`}>
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {mockRewards.map((reward) => (
            <div key={reward.id} className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100">
              <div className="aspect-[4/3] overflow-hidden bg-gray-100 relative">
                <img src={reward.image} alt={reward.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-lg text-xs font-bold uppercase tracking-wider text-gray-600">
                  {reward.category}
                </div>
              </div>
              <div className="p-6">
                <h3 className="font-bold text-lg text-gray-900 mb-2 group-hover:text-tara-primary transition-colors">{reward.name}</h3>
                <div className="flex items-center justify-between mt-4">
                  <div className="flex items-center text-tara-secondary font-bold">
                    <Ticket className="w-4 h-4 mr-1" />
                    {reward.points.toLocaleString()} PTS
                  </div>
                  <button className="text-sm font-semibold text-tara-primary hover:underline">
                    Redeem
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Rewards;