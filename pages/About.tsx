import React from 'react';
import { Heart, Globe, Lightbulb, ShieldCheck, Users, TrendingUp } from 'lucide-react';

const About: React.FC = () => {
  return (
    <div className="pt-20 pb-32">
      {/* Hero / Header */}
      <div className="bg-tara-light py-20 mb-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-5" style={{ backgroundImage: 'radial-gradient(#0F766E 1px, transparent 1px)', backgroundSize: '24px 24px' }}></div>
        <div className="max-w-7xl mx-auto px-4 text-center relative z-10">
          <h1 className="text-4xl md:text-6xl font-heading font-bold text-tara-dark mb-6">
             The <span className="text-tara-primary">Suki</span> Economy
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            We are building a networked, gamified loyalty platform to help Filipino small businesses build genuine relationships that circulate prosperity throughout their local communities.
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="prose prose-lg mx-auto text-gray-600">
          
          {/* The Why Statement */}
          <div className="mb-16">
            <h2 className="text-3xl font-heading font-bold text-tara-dark mb-6">Why We Exist</h2>
            <p className="mb-6 text-lg">
              We believe the Filipino <em>suki</em> relationship is one of the most beautiful examples of how business should work—where everyone genuinely cares about each other's success and prosperity flows naturally through the community.
            </p>
            <p className="mb-6">
              While the world builds loyalty programs that trap customers and addictive apps that drain wallets, we saw a chance to show what happens when businesses actually help each other thrive. 
            </p>
            <blockquote className="border-l-4 border-tara-secondary pl-6 italic text-gray-800 bg-gray-50 p-4 rounded-r-lg">
              "Sukinomics exists because when your neighborhood bakery's success helps the pharmacy next door, and their success helps everyone else, the entire community becomes stronger."
            </blockquote>
          </div>

          {/* Founder's Story */}
          <div className="mb-16 flex flex-col md:flex-row gap-8 items-start">
            <div className="flex-1">
              <h2 className="text-3xl font-heading font-bold text-tara-dark mb-4">Our Origin</h2>
              <p className="mb-4">
                Our founder spent over 15 years in the digital marketing and marketing technology space. He helped enterprise giants with customer acquisition and retention tools.
              </p>
              <p className="mb-4">
                But he realized a gap. The technology that powered big corporations was inaccessible to the backbone of the Philippine economy: the MSMEs. 
              </p>
              <p>
                He founded Sukinomics to prove that the way Filipinos have always done business—with heart, trust, and shared success—can become the foundation for how digital commerce works everywhere.
              </p>
            </div>
          </div>

          {/* The Suki Economy Concept */}
          <div className="mb-16 bg-gradient-to-br from-teal-50 to-white p-8 rounded-2xl border border-teal-100">
            <h3 className="text-2xl font-bold text-tara-primary mb-4">Creating the "Suki Economy"</h3>
            <p className="mb-4">
              The traditional <em>suki</em> relationship is going digital. Sukinomics is creating the first <strong>Suki Economy</strong>—where the trust and loyalty of traditional relationships are networked into communities.
            </p>
            <ul className="list-none space-y-3 pl-0">
               <li className="flex gap-3">
                 <div className="mt-1 bg-tara-secondary/20 p-1 rounded-full"><TrendingUp className="w-4 h-4 text-tara-secondary" /></div>
                 <span><strong>Networked Loyalty:</strong> Points earned at one store can be impactful at neighboring businesses, keeping money circulating locally.</span>
               </li>
               <li className="flex gap-3">
                 <div className="mt-1 bg-tara-accent/20 p-1 rounded-full"><Heart className="w-4 h-4 text-tara-accent" /></div>
                 <span><strong>Gamified Engagement:</strong> We turn everyday shopping into an engaging experience that strengthens the neighborhood, giving customers the same dopamine rush of games but with real-world community value.</span>
               </li>
            </ul>
          </div>

          {/* Core Values from Master Doc */}
          <h2 className="text-3xl font-heading font-bold text-tara-dark mb-8 text-center">Our Core Values</h2>
          
          <div className="grid md:grid-cols-2 gap-6 not-prose mb-12">
            <div className="p-6 bg-white rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
              <ShieldCheck className="w-8 h-8 text-tara-primary mb-3" />
              <h4 className="font-bold text-lg mb-2 text-gray-900">Trust & Transparency</h4>
              <p className="text-sm">Ethical data handling and honest communication. We build secure, reliable platforms because trust is the currency of a <em>suki</em>.</p>
            </div>
            <div className="p-6 bg-white rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
              <Users className="w-8 h-8 text-tara-secondary mb-3" />
              <h4 className="font-bold text-lg mb-2 text-gray-900">Bayanihan & Community</h4>
              <p className="text-sm">We foster cooperation. When one merchant grows, the whole ecosystem thrives. We connect businesses to build collective success.</p>
            </div>
            <div className="p-6 bg-white rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
              <Lightbulb className="w-8 h-8 text-tara-accent mb-3" />
              <h4 className="font-bold text-lg mb-2 text-gray-900">Innovation & Fun</h4>
              <p className="text-sm">Infusing playfulness into commerce. We gamify routine transactions to make loyalty rewarding and enjoyable.</p>
            </div>
            <div className="p-6 bg-white rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
              <Globe className="w-8 h-8 text-blue-600 mb-3" />
              <h4 className="font-bold text-lg mb-2 text-gray-900">Inclusivity</h4>
              <p className="text-sm">Accessible to businesses of all sizes and beneficial to customers of all backgrounds. No one is left offline.</p>
            </div>
          </div>
          
          <div className="text-center mt-12">
             <p className="text-xl font-heading font-bold text-tara-primary">
               "Tara na, let's build the future of Filipino loyalty together!"
             </p>
          </div>

        </div>
      </div>
    </div>
  );
};

export default About;