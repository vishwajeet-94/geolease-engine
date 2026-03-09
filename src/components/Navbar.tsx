import React, { useState, useRef, useEffect } from 'react';
import { User, LogOut, Heart, List, Plus, Building2, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface NavbarProps {
  onListProperty: () => void;
  onNavigate: (page: 'home' | 'map') => void;
  currentPage: 'home' | 'map';
}

export const Navbar: React.FC<NavbarProps> = ({ onListProperty, onNavigate, currentPage }) => {
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsProfileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <nav className="fixed top-0 left-0 right-0 h-16 bg-white border-b border-gray-200 z-[2000] px-4 md:px-6 flex items-center justify-between shadow-sm">
      <div className="flex items-center gap-8">
        <button 
          onClick={() => onNavigate('home')}
          className="flex items-center gap-2 hover:opacity-80 transition-opacity"
        >
          <div className="p-1.5 bg-google-blue rounded-lg">
            <Building2 className="text-white" size={20} />
          </div>
          <span className="text-xl font-bold text-google-blue tracking-tight hidden sm:block">GeoLease</span>
        </button>

        <div className="hidden md:flex items-center gap-1">
          <button 
            onClick={() => onNavigate('home')}
            className={`px-4 py-2 rounded-lg text-sm font-bold transition-colors ${
              currentPage === 'home' ? 'text-google-blue bg-blue-50' : 'text-google-gray hover:bg-gray-50'
            }`}
          >
            Home
          </button>
          <button 
            onClick={() => onNavigate('map')}
            className={`px-4 py-2 rounded-lg text-sm font-bold transition-colors ${
              currentPage === 'map' ? 'text-google-blue bg-blue-50' : 'text-google-gray hover:bg-gray-50'
            }`}
          >
            Explore Map
          </button>
        </div>
      </div>

      <div className="flex items-center gap-3 md:gap-6">
        <button 
          onClick={onListProperty}
          className="flex items-center gap-2 bg-google-blue text-white px-4 py-2 rounded-full text-sm font-bold hover:bg-google-blue-dark transition-all shadow-md shadow-google-blue/20"
        >
          <Plus size={18} />
          <span className="hidden sm:inline">List Your Property</span>
          <span className="sm:hidden">List</span>
        </button>

        <div className="relative" ref={dropdownRef}>
          <button 
            onClick={() => setIsProfileOpen(!isProfileOpen)}
            className="flex items-center gap-2 p-1 pr-2 rounded-full hover:bg-gray-100 transition-colors border border-gray-200"
          >
            <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-google-blue">
              <User size={18} />
            </div>
            <ChevronDown size={16} className={`text-google-gray transition-transform ${isProfileOpen ? 'rotate-180' : ''}`} />
          </button>

          <AnimatePresence>
            {isProfileOpen && (
              <motion.div 
                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 10, scale: 0.95 }}
                className="absolute right-0 mt-2 w-56 bg-white rounded-2xl shadow-2xl border border-gray-100 py-2 overflow-hidden"
              >
                <div className="px-4 py-2 border-b border-gray-100 mb-1">
                  <p className="text-xs font-bold text-google-gray uppercase tracking-wider">Account</p>
                  <p className="text-sm font-medium text-gray-900 truncate">user@example.com</p>
                </div>

                <div className="md:hidden border-b border-gray-100 mb-1">
                  <button 
                    onClick={() => { onNavigate('home'); setIsProfileOpen(false); }}
                    className={`w-full flex items-center gap-3 px-4 py-2.5 text-sm font-bold transition-colors ${
                      currentPage === 'home' ? 'text-google-blue bg-blue-50' : 'text-gray-700 hover:bg-gray-50'
                    }`}
                  >
                    Home
                  </button>
                  <button 
                    onClick={() => { onNavigate('map'); setIsProfileOpen(false); }}
                    className={`w-full flex items-center gap-3 px-4 py-2.5 text-sm font-bold transition-colors ${
                      currentPage === 'map' ? 'text-google-blue bg-blue-50' : 'text-gray-700 hover:bg-gray-50'
                    }`}
                  >
                    Explore Map
                  </button>
                </div>
                
                <button className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 transition-colors">
                  <Heart size={18} className="text-google-gray" />
                  My Saved Houses
                </button>
                <button className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 transition-colors">
                  <List size={18} className="text-google-gray" />
                  My Listings
                </button>
                <div className="h-px bg-gray-100 my-1" />
                <button className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 transition-colors">
                  <LogOut size={18} />
                  Log Out
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </nav>
  );
};
