import React, { useState } from 'react';
import { Search, Sparkles, ArrowRight, Building2, Users, ShieldCheck, Map as MapIcon } from 'lucide-react';
import { motion } from 'motion/react';

interface HomePageProps {
  onExplore: () => void;
  onAISearch: (query: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onExplore, onAISearch }) => {
  const [searchQuery, setSearchQuery] = useState('');

  const handleAISubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      onAISearch(searchQuery);
    }
  };

  return (
    <div className="min-h-screen bg-white flex flex-col pt-16">
      {/* Hero Section */}
      <section className="relative min-h-[70vh] md:h-[85vh] flex items-center justify-center overflow-hidden py-12 md:py-0">
        {/* Blurred Background */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1449824913935-59a10b8d2000?auto=format&fit=crop&w=1920&q=80" 
            alt="City Background" 
            className="w-full h-full object-cover blur-[2px] md:blur-[4px] brightness-[0.5] md:brightness-[0.6]"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-transparent to-white/10" />
        </div>

        <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-black text-white mb-4 md:mb-6 tracking-tight leading-tight">
              Find Your Perfect Space in <span className="text-google-blue bg-white px-2 md:px-4 rounded-xl md:rounded-2xl">Haryana</span>
            </h1>
            <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-gray-200 mb-8 md:mb-12 max-w-3xl mx-auto font-medium">
              Hyper-local rentals for students and businesses. Verified listings, zero brokerage, and AI-powered search.
            </p>

            {/* AI Search Bar */}
            <form 
              onSubmit={handleAISubmit}
              className="max-w-2xl mx-auto relative group"
            >
              <div className="absolute -inset-1 bg-gradient-to-r from-google-blue to-blue-400 rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
              <div className="relative flex items-center bg-white rounded-xl md:rounded-2xl p-1.5 md:p-2 shadow-2xl">
                <div className="pl-2 md:pl-4 text-google-blue">
                  <Sparkles size={20} className="md:w-6 md:h-6" />
                </div>
                <input 
                  type="text" 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Ask our AI: Find me a shop..."
                  className="w-full p-2 md:p-4 outline-none text-gray-800 text-sm sm:text-base md:text-lg font-medium placeholder:text-gray-400"
                />
                <button 
                  type="submit"
                  className="bg-google-blue text-white p-2.5 md:p-4 rounded-lg md:rounded-xl hover:bg-google-blue-dark transition-all shadow-lg shadow-google-blue/20"
                >
                  <Search size={20} className="md:w-6 md:h-6" />
                </button>
              </div>
            </form>

            <div className="mt-6 flex flex-wrap justify-center gap-2">
              <span className="text-white/60 text-xs font-bold uppercase tracking-wider w-full mb-1">Quick Jump:</span>
              {['Model Town', 'Main Market', 'Bus Stand', 'HUDA Colony'].map((loc) => (
                <button
                  key={loc}
                  onClick={() => onAISearch(`Show me properties in ${loc}`)}
                  className="px-3 py-1.5 bg-white/10 hover:bg-white/20 border border-white/20 rounded-full text-xs font-bold text-white transition-all backdrop-blur-sm"
                >
                  {loc}
                </button>
              ))}
            </div>

            <div className="mt-8 md:mt-12 flex flex-wrap justify-center gap-3 md:gap-4">
              <button 
                onClick={onExplore}
                className="flex items-center gap-2 bg-white text-google-blue px-6 md:px-8 py-3 md:py-4 rounded-xl md:rounded-2xl font-bold text-sm md:text-lg hover:bg-gray-50 transition-all shadow-xl"
              >
                <MapIcon size={18} className="md:w-5 md:h-5" />
                Explore Map
              </button>
              <button className="flex items-center gap-2 bg-transparent border-2 border-white text-white px-6 md:px-8 py-3 md:py-4 rounded-xl md:rounded-2xl font-bold text-sm md:text-lg hover:bg-white/10 transition-all">
                Learn More
                <ArrowRight size={18} className="md:w-5 md:h-5" />
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="relative z-20 -mt-12 md:-mt-16 max-w-6xl mx-auto w-full px-6">
        <div className="bg-white rounded-2xl md:rounded-3xl shadow-2xl border border-gray-100 p-6 md:p-12 grid grid-cols-1 sm:grid-cols-3 gap-6 md:gap-0 divide-y sm:divide-y-0 sm:divide-x divide-gray-100">
          <div className="flex flex-col items-center text-center px-4 py-4 sm:py-0">
            <div className="p-3 md:p-4 bg-blue-50 text-google-blue rounded-xl md:rounded-2xl mb-3 md:mb-4">
              <Building2 size={24} className="md:w-8 md:h-8" />
            </div>
            <h3 className="text-2xl md:text-3xl font-black text-gray-900">50+</h3>
            <p className="text-google-gray font-bold uppercase tracking-wider text-[10px] md:text-sm">Verified Shops</p>
          </div>
          <div className="flex flex-col items-center text-center px-4 py-4 sm:py-0">
            <div className="p-3 md:p-4 bg-green-50 text-green-600 rounded-xl md:rounded-2xl mb-3 md:mb-4">
              <Users size={24} className="md:w-8 md:h-8" />
            </div>
            <h3 className="text-2xl md:text-3xl font-black text-gray-900">200+</h3>
            <p className="text-google-gray font-bold uppercase tracking-wider text-[10px] md:text-sm">Student Rooms</p>
          </div>
          <div className="flex flex-col items-center text-center px-4 py-4 sm:py-0">
            <div className="p-3 md:p-4 bg-amber-50 text-amber-600 rounded-xl md:rounded-2xl mb-3 md:mb-4">
              <ShieldCheck size={24} className="md:w-8 md:h-8" />
            </div>
            <h3 className="text-2xl md:text-3xl font-black text-gray-900">0%</h3>
            <p className="text-google-gray font-bold uppercase tracking-wider text-[10px] md:text-sm">Brokerage</p>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 md:py-24 px-6 max-w-7xl mx-auto w-full">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl font-black text-gray-900 mb-4 tracking-tight">Why Choose GeoLease?</h2>
          <p className="text-google-gray text-base md:text-lg font-medium max-w-2xl mx-auto">We're revolutionizing how people find rentals in Naraingarh and beyond.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {[
            { title: 'GPS Verified', desc: 'Every listing is verified by physical presence to ensure 100% authenticity.', icon: <MapPin className="text-google-blue" /> },
            { title: 'AI Assistant', desc: 'Our intelligent bot helps you find exactly what you need in seconds.', icon: <Sparkles className="text-google-blue" /> },
            { title: 'Direct Contact', desc: 'Connect directly with owners. No middlemen, no hidden fees.', icon: <Users className="text-google-blue" /> }
          ].map((feature, i) => (
            <div key={i} className="p-6 md:p-8 rounded-2xl md:rounded-3xl border border-gray-100 hover:border-google-blue/20 hover:bg-blue-50/30 transition-all group">
              <div className="w-10 h-10 md:w-12 md:h-12 bg-blue-50 rounded-lg md:rounded-xl flex items-center justify-center mb-4 md:mb-6 group-hover:scale-110 transition-transform">
                {feature.icon}
              </div>
              <h4 className="text-lg md:text-xl font-bold text-gray-900 mb-2 md:mb-3">{feature.title}</h4>
              <p className="text-google-gray text-sm md:text-base leading-relaxed">{feature.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-auto py-12 border-t border-gray-100 bg-gray-50 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <div className="p-1.5 bg-google-blue rounded-lg">
              <Building2 className="text-white" size={20} />
            </div>
            <span className="text-xl font-bold text-google-blue tracking-tight">GeoLease</span>
          </div>
          <p className="text-google-gray text-sm">© 2026 GeoLease Haryana. Built for MM(DU) Community.</p>
          <div className="flex gap-6 text-google-gray text-sm font-bold">
            <a href="#" className="hover:text-google-blue">Privacy</a>
            <a href="#" className="hover:text-google-blue">Terms</a>
            <a href="#" className="hover:text-google-blue">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

import { MapPin } from 'lucide-react';
