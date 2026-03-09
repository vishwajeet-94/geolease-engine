import React from 'react';
import { Property } from '../types';
import { X, Phone, Navigation, User, MapPin } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface PropertyModalProps {
  property: Property | null;
  onClose: () => void;
}

export const PropertyModal: React.FC<PropertyModalProps> = ({ property, onClose }) => {
  if (!property) return null;

  const handleNavigate = () => {
    const url = `https://www.google.com/maps/dir/?api=1&destination=${property.lat},${property.lng}`;
    window.open(url, '_blank');
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[2000] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl overflow-hidden"
        >
          <div className="relative h-64 sm:h-80">
            <img 
              src={property.image} 
              alt={property.title}
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            <button 
              onClick={onClose}
              className="absolute top-4 right-4 p-2 bg-white/80 hover:bg-white rounded-full shadow-lg transition-colors"
            >
              <X size={20} className="text-google-gray" />
            </button>
            <div className="absolute bottom-4 left-4 bg-google-blue text-white px-4 py-1 rounded-full font-bold shadow-lg">
              ₹{property.price.toLocaleString()}/mo
            </div>
          </div>

          <div className="p-4 sm:p-6">
            <div className="flex flex-col sm:flex-row justify-between items-start mb-4 gap-2">
              <div>
                <div className="flex items-center gap-2 mb-1 flex-wrap">
                  <h2 className="text-xl sm:text-2xl font-bold text-gray-900">{property.title}</h2>
                  {property.isNew && (
                    <span className="bg-green-100 text-green-700 text-[10px] font-black px-2 py-0.5 rounded-full border border-green-200">NEW LISTING</span>
                  )}
                </div>
                <div className="flex flex-wrap items-center text-google-gray text-xs sm:text-sm gap-2 sm:gap-3">
                  <div className="flex items-center">
                    <MapPin size={14} className="mr-1" />
                    {property.address}
                  </div>
                  <div className="flex items-center font-bold text-google-blue">
                    <div className="hidden sm:block w-1 h-1 bg-gray-300 rounded-full mr-3" />
                    {property.sqft.toLocaleString()} sq. ft.
                  </div>
                </div>
              </div>
              <span className={`px-3 py-1 rounded-full text-[10px] sm:text-xs font-bold uppercase tracking-wider ${
                property.type === 'shop' ? 'bg-blue-100 text-blue-700' : 'bg-green-100 text-green-700'
              }`}>
                {property.type}
              </span>
            </div>

            <p className="text-sm sm:text-base text-gray-600 mb-6 leading-relaxed">
              {property.description}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
              <div className="flex items-center p-3 bg-gray-50 rounded-xl">
                <User size={20} className="text-google-blue mr-3" />
                <div>
                  <p className="text-xs text-google-gray uppercase font-bold">Owner</p>
                  <p className="font-medium">{property.owner}</p>
                </div>
              </div>
              <div className="flex items-center p-3 bg-gray-50 rounded-xl">
                <Phone size={20} className="text-google-blue mr-3" />
                <div>
                  <p className="text-xs text-google-gray uppercase font-bold">Contact</p>
                  <p className="font-medium">{property.contact}</p>
                </div>
              </div>
            </div>

            <div className="flex gap-4">
              <button 
                onClick={handleNavigate}
                className="flex-1 flex items-center justify-center gap-2 bg-google-blue text-white py-3 rounded-xl font-bold hover:bg-google-blue-dark transition-all shadow-lg shadow-google-blue/20"
              >
                <Navigation size={20} />
                Navigate
              </button>
              <a 
                href={`tel:${property.contact}`}
                className="flex items-center justify-center p-3 border-2 border-google-blue text-google-blue rounded-xl hover:bg-google-blue/5 transition-colors"
              >
                <Phone size={20} />
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
