import React from 'react';
import { Facebook, Twitter, Instagram, Mail, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-t border-gray-100 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <span className="font-heading font-bold text-2xl text-tara-primary">
                Suki<span className="text-tara-secondary">nomics</span>
              </span>
            </div>
            <p className="text-gray-500 mb-6 max-w-sm leading-relaxed">
              Empowering Philippine MSMEs and families through a unified, gamified loyalty platform. Made with ❤️ in Manila.
            </p>
            <div className="flex space-x-4">
              {[Facebook, Twitter, Instagram].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-gray-400 hover:bg-tara-primary hover:text-white transition-all">
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-bold text-gray-900 mb-6">Platform</h4>
            <ul className="space-y-4 text-gray-500">
              <li><Link to="/#customers" className="hover:text-tara-primary transition-colors">For Customers</Link></li>
              <li><Link to="/#merchants" className="hover:text-tara-primary transition-colors">For Merchants</Link></li>
              <li><Link to="/rewards" className="hover:text-tara-primary transition-colors">Rewards Catalog</Link></li>
              <li><Link to="/stories" className="hover:text-tara-primary transition-colors">Success Stories</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-gray-900 mb-6">Contact</h4>
            <ul className="space-y-4 text-gray-500">
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-tara-primary" />
                <span>support@sukinomics.ph</span>
              </li>
              <li className="flex items-center gap-3">
                <MapPin className="w-5 h-5 text-tara-primary" />
                <span>Makati City, Philippines</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-100 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-400 text-sm">© {new Date().getFullYear()} Sukinomics Inc. All rights reserved.</p>
          <div className="flex gap-6 text-sm text-gray-400">
            <Link to="/privacy" className="hover:text-gray-600">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-gray-600">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;