import React from 'react';
import { Quote } from 'lucide-react';
import { StoryItem } from '../types';

const stories: StoryItem[] = [
  {
    id: '1',
    title: "Tripled my Suki base in 3 months",
    author: "Aling Nena",
    role: "Sari-Sari Store Owner",
    content: "Before Sukinomics, I just used a notebook to list credits. Now, my customers come back just to scan and spin the wheel. My sales have gone up significantly!",
    image: "https://images.unsplash.com/photo-1541752171745-4176eee47556?auto=format&fit=crop&q=80&w=400"
  },
  {
    id: '2',
    title: "Groceries for the whole family",
    author: "Marco D.",
    role: "Kapamilya Member",
    content: "We pooled our points with my siblings and parents. Last Christmas, we redeemed enough rice and ham for Noche Buena entirely from points!",
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=400"
  },
  {
    id: '3',
    title: "Data-driven decisions for my Cafe",
    author: "Sarah J.",
    role: "Coffee Shop Owner",
    content: "The dashboard showed me that most of my customers return on Tuesdays. I started a 'Double Points Tuesday' promo and now it's my busiest day.",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=400"
  }
];

const Stories: React.FC = () => {
  return (
    <div className="pt-20 pb-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-3xl md:text-5xl font-heading font-bold text-gray-900 mb-4">Success Stories</h1>
          <p className="text-lg text-gray-600">Real people, real rewards, real growth.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {stories.map((story) => (
            <div key={story.id} className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-center gap-4 mb-6">
                <img src={story.image} alt={story.author} className="w-16 h-16 rounded-full object-cover border-2 border-tara-light" />
                <div>
                  <h4 className="font-bold text-gray-900">{story.author}</h4>
                  <p className="text-sm text-tara-primary font-medium">{story.role}</p>
                </div>
              </div>
              <Quote className="w-8 h-8 text-tara-secondary/20 mb-4" />
              <h3 className="font-bold text-xl mb-3">{story.title}</h3>
              <p className="text-gray-600 italic">"{story.content}"</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Stories;