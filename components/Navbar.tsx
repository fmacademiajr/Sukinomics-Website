import React, { useState } from 'react';
import { Menu, X, QrCode } from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { NavItem } from '../types';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  // Helper to scroll to hash if on home page, or navigate to home then scroll
  const handleNavClick = (href: string) => {
    setIsOpen(false);
    if (href.startsWith('#')) {
      const id = href.substring(1);
      
      if (location.pathname === '/') {
        // If already on home, just scroll
        const element = document.getElementById(id);
        element?.scrollIntoView({ behavior: 'smooth' });
      } else {
        // If not on home, go home first
        navigate('/');
        // Small timeout to allow Home component to mount before scrolling
        setTimeout(() => {
          const element = document.getElementById(id);
          element?.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      }
    }
  };

  return (
    <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          {/* Logo */}
          <Link to="/" className="flex-shrink-0 flex items-center gap-2 cursor-pointer" onClick={() => window.scrollTo(0,0)}>
            <div className="bg-tara-primary p-2 rounded-lg">
              <QrCode className="w-6 h-6 text-white" />
            </div>
            <span className="font-heading font-bold text-2xl tracking-tight text-tara-primary">
              Suki<span className="text-tara-secondary">nomics</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8">
            <button onClick={() => handleNavClick('#customers')} className="text-gray-600 hover:text-tara-primary font-medium transition-colors">
              For Customers
            </button>
            <button onClick={() => handleNavClick('#merchants')} className="text-gray-600 hover:text-tara-primary font-medium transition-colors">
              For Merchants
            </button>
            <Link to="/about" className="text-gray-600 hover:text-tara-primary font-medium transition-colors">
              Our Story
            </Link>
            <Link to="/rewards" className="text-gray-600 hover:text-tara-primary font-medium transition-colors">
              Rewards
            </Link>
            <Link to="/download" className="bg-tara-primary text-white px-6 py-2.5 rounded-full font-semibold hover:bg-teal-800 transition-all shadow-lg shadow-teal-700/20">
              Download App
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-600 hover:text-tara-primary p-2"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden absolute w-full bg-white border-b border-gray-100 shadow-lg animate-fade-in-down">
          <div className="px-4 pt-2 pb-6 space-y-2 flex flex-col">
            <button 
              onClick={() => handleNavClick('#customers')}
              className="text-left px-3 py-3 text-base font-medium text-gray-600 hover:text-tara-primary hover:bg-gray-50 rounded-lg"
            >
              For Customers
            </button>
            <button 
              onClick={() => handleNavClick('#merchants')}
              className="text-left px-3 py-3 text-base font-medium text-gray-600 hover:text-tara-primary hover:bg-gray-50 rounded-lg"
            >
              For Merchants
            </button>
            <Link 
              to="/about"
              onClick={() => setIsOpen(false)}
              className="block px-3 py-3 text-base font-medium text-gray-600 hover:text-tara-primary hover:bg-gray-50 rounded-lg"
            >
              Our Story
            </Link>
             <Link 
              to="/rewards"
              onClick={() => setIsOpen(false)}
              className="block px-3 py-3 text-base font-medium text-gray-600 hover:text-tara-primary hover:bg-gray-50 rounded-lg"
            >
              Rewards
            </Link>
            <div className="pt-4">
              <Link to="/download" className="block text-center w-full bg-tara-primary text-white px-6 py-3 rounded-xl font-semibold hover:bg-teal-800 transition-colors">
                Download App
              </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;