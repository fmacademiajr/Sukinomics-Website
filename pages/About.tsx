import React from 'react';
import { Heart, Globe, Lightbulb } from 'lucide-react';

const About: React.FC = () => {
  return (
    <div className="pt-20 pb-32">
      <div className="bg-tara-light py-20 mb-20">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-heading font-bold text-tara-dark mb-6">Our Story</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Reimagining the Filipino <span className="italic">suki</span> relationship for the digital age.
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="prose prose-lg mx-auto text-gray-600">
          <p className="mb-8">
            In the Philippines, the word <strong>"Suki"</strong> means more than just a regular customer. It represents a bond of trust, a relationship built over years of small interactions, extra scoops, and friendly banter at the local market.
          </p>
          <p className="mb-8">
            Sukinomics was born from a simple observation: while big mall chains have sophisticated loyalty cards, the <strong>sari-sari stores</strong>, <strong>carinderias</strong>, and local MSMEs that form the backbone of our economy were being left behind.
          </p>
          <p className="mb-12">
            We built a platform that digitizes this relationship without losing its soul. By creating a coalition of small businesses, we give them the collective power to reward their loyal customers just as generously as the giants do.
          </p>

          <h3 className="text-2xl font-bold text-tara-dark mb-6">Our Core Values</h3>
          
          <div className="grid md:grid-cols-3 gap-8 not-prose mb-12">
            <div className="p-6 bg-white rounded-xl shadow-sm border border-gray-100">
              <Heart className="w-8 h-8 text-tara-accent mb-4" />
              <h4 className="font-bold text-lg mb-2">Bayanihan</h4>
              <p className="text-sm">We believe in communal unity and cooperation. When one merchant grows, the whole ecosystem thrives.</p>
            </div>
            <div className="p-6 bg-white rounded-xl shadow-sm border border-gray-100">
              <Globe className="w-8 h-8 text-tara-primary mb-4" />
              <h4 className="font-bold text-lg mb-2">Inclusivity</h4>
              <p className="text-sm">Technology should be accessible. Our offline-first approach ensures no one is left offline.</p>
            </div>
            <div className="p-6 bg-white rounded-xl shadow-sm border border-gray-100">
              <Lightbulb className="w-8 h-8 text-tara-secondary mb-4" />
              <h4 className="font-bold text-lg mb-2">Fun</h4>
              <p className="text-sm">Loyalty shouldn't be boring. We infuse joy and playfulness into every transaction.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;