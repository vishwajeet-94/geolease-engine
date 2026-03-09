import React, { useState, useEffect } from 'react';
import { X, Building2, Home, Upload, MapPin, ChevronRight, ChevronLeft, CheckCircle2, AlertCircle, ShieldCheck } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { MapContainer, TileLayer, Marker, useMapEvents } from 'react-leaflet';
import { Property } from '../types';

interface ListPropertyModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddProperty: (property: Property) => void;
}

// Haversine Formula to calculate distance in meters
const calculateDistance = (lat1: number, lon1: number, lat2: number, lon2: number) => {
  const R = 6371e3; // Earth's radius in meters
  const φ1 = (lat1 * Math.PI) / 180;
  const φ2 = (lat2 * Math.PI) / 180;
  const Δφ = ((lat2 - lat1) * Math.PI) / 180;
  const Δλ = ((lon2 - lon1) * Math.PI) / 180;

  const a = Math.sin(Δφ / 2) * Math.sin(Δφ / 2) +
    Math.cos(φ1) * Math.cos(φ2) *
    Math.sin(Δλ / 2) * Math.sin(Δλ / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

  return R * c; // Distance in meters
};

function LocationPicker({ position, setPosition }: { position: [number, number], setPosition: (pos: [number, number]) => void }) {
  useMapEvents({
    click(e) {
      setPosition([e.latlng.lat, e.latlng.lng]);
    },
  });

  return position ? <Marker position={position} /> : null;
}

export const ListPropertyModal: React.FC<ListPropertyModalProps> = ({ isOpen, onClose, onAddProperty }) => {
  const [step, setStep] = useState(1);
  const [userLocation, setUserLocation] = useState<[number, number] | null>(null);
  const [distance, setDistance] = useState<number | null>(null);
  const [isVerified, setIsVerified] = useState(false);
  const [locationError, setLocationError] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    type: 'shop' as 'shop' | 'house',
    price: '',
    colony: '',
    contact: '',
    description: '',
    lat: 30.4755,
    lng: 77.1285,
    image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=800&q=80' // Default placeholder
  });

  // Capture live location when modal opens
  useEffect(() => {
    if (isOpen) {
      if ("geolocation" in navigator) {
        navigator.geolocation.getCurrentPosition(
          (position) => {
            setUserLocation([position.coords.latitude, position.coords.longitude]);
            setLocationError(null);
          },
          (error) => {
            console.error("Geolocation error:", error);
            setLocationError("Could not access your live location. Please enable GPS.");
          },
          { enableHighAccuracy: true }
        );
      } else {
        setLocationError("Geolocation is not supported by your browser.");
      }
    }
  }, [isOpen]);

  // Update verification status whenever coordinates change
  useEffect(() => {
    if (userLocation) {
      const dist = calculateDistance(userLocation[0], userLocation[1], formData.lat, formData.lng);
      setDistance(dist);
      setIsVerified(dist < 100);
    }
  }, [userLocation, formData.lat, formData.lng]);

  if (!isOpen) return null;

  const handleNext = () => setStep(s => s + 1);
  const handleBack = () => setStep(s => s - 1);

  const handleSubmit = () => {
    if (!isVerified) return;

    const newProperty: Property = {
      id: Math.random().toString(36).substr(2, 9),
      type: formData.type,
      title: `${formData.type === 'shop' ? 'New Commercial Space' : 'New Residential Home'} in ${formData.colony}`,
      price: parseInt(formData.price),
      sqft: 1500, // Default
      address: `${formData.colony}, Naraingarh`,
      lat: formData.lat,
      lng: formData.lng,
      owner: "Current User",
      contact: formData.contact,
      image: formData.image,
      description: formData.description || `A newly listed ${formData.type} located in the prime area of ${formData.colony}.`,
      isNew: true
    };
    onAddProperty(newProperty);
    onClose();
    setStep(1);
  };

  const steps = [
    { title: 'Property Type', icon: <Building2 size={20} /> },
    { title: 'Photo', icon: <Upload size={20} /> },
    { title: 'Details', icon: <CheckCircle2 size={20} /> },
    { title: 'Location', icon: <MapPin size={20} /> },
  ];

  return (
    <div className="fixed inset-0 z-[3000] flex items-center justify-center p-4 bg-black/60 backdrop-blur-md">
      <motion.div 
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        className="bg-white rounded-3xl shadow-2xl w-full max-w-xl overflow-hidden flex flex-col max-h-[90vh]"
      >
        {/* Header */}
        <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-white sticky top-0 z-10">
          <div>
            <h2 className="text-xl font-bold text-gray-900">List Your Property</h2>
            <div className="flex gap-2 mt-2">
              {steps.map((s, i) => (
                <div 
                  key={i} 
                  className={`h-1.5 w-8 rounded-full transition-colors ${i + 1 <= step ? 'bg-google-blue' : 'bg-gray-200'}`} 
                />
              ))}
            </div>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
            <X size={20} className="text-google-gray" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6 md:p-8">
          <AnimatePresence mode="wait">
            {step === 1 && (
              <motion.div 
                key="step1"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <h3 className="text-base md:text-lg font-bold text-gray-800">What kind of property is it?</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <button 
                    onClick={() => setFormData({ ...formData, type: 'shop' })}
                    className={`p-4 md:p-6 rounded-2xl border-2 transition-all flex flex-col items-center gap-3 md:gap-4 ${
                      formData.type === 'shop' ? 'border-google-blue bg-blue-50' : 'border-gray-100 hover:border-gray-200'
                    }`}
                  >
                    <div className={`p-3 md:p-4 rounded-full ${formData.type === 'shop' ? 'bg-google-blue text-white' : 'bg-gray-100 text-google-gray'}`}>
                      <Building2 size={24} className="md:w-8 md:h-8" />
                    </div>
                    <span className="font-bold text-sm md:text-base">Commercial / Shop</span>
                  </button>
                  <button 
                    onClick={() => setFormData({ ...formData, type: 'house' })}
                    className={`p-4 md:p-6 rounded-2xl border-2 transition-all flex flex-col items-center gap-3 md:gap-4 ${
                      formData.type === 'house' ? 'border-google-blue bg-blue-50' : 'border-gray-100 hover:border-gray-200'
                    }`}
                  >
                    <div className={`p-3 md:p-4 rounded-full ${formData.type === 'house' ? 'bg-google-blue text-white' : 'bg-gray-100 text-google-gray'}`}>
                      <Home size={24} className="md:w-8 md:h-8" />
                    </div>
                    <span className="font-bold text-sm md:text-base">Residential / House</span>
                  </button>
                </div>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div 
                key="step2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <h3 className="text-lg font-bold text-gray-800">Upload a Photo</h3>
                <div className="aspect-video w-full rounded-2xl border-2 border-dashed border-gray-200 flex flex-col items-center justify-center bg-gray-50 overflow-hidden relative group">
                  {formData.image ? (
                    <>
                      <img src={formData.image} alt="Preview" className="w-full h-full object-cover" />
                      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                        <button className="bg-white text-gray-900 px-4 py-2 rounded-lg font-bold text-sm">Change Photo</button>
                      </div>
                    </>
                  ) : (
                    <>
                      <Upload size={48} className="text-gray-300 mb-4" />
                      <p className="text-sm text-google-gray font-medium">Click to upload or drag and drop</p>
                    </>
                  )}
                </div>
                <p className="text-xs text-google-gray italic text-center">Note: In this demo, we use a high-quality placeholder by default.</p>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div 
                key="step3"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-4"
              >
                <h3 className="text-lg font-bold text-gray-800">Enter Property Details</h3>
                <div>
                  <label className="block text-xs font-bold text-google-gray uppercase mb-1">Monthly Rent (₹)</label>
                  <input 
                    type="number" 
                    value={formData.price}
                    onChange={e => setFormData({ ...formData, price: e.target.value })}
                    className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-google-blue outline-none"
                    placeholder="e.g. 15000"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-google-gray uppercase mb-1">Colony / Area Name</label>
                  <input 
                    type="text" 
                    value={formData.colony}
                    onChange={e => setFormData({ ...formData, colony: e.target.value })}
                    className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-google-blue outline-none"
                    placeholder="e.g. Model Town"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-google-gray uppercase mb-1">Contact Number</label>
                  <input 
                    type="tel" 
                    value={formData.contact}
                    onChange={e => setFormData({ ...formData, contact: e.target.value })}
                    className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-google-blue outline-none"
                    placeholder="e.g. +91 98765 43210"
                  />
                </div>
              </motion.div>
            )}

            {step === 4 && (
              <motion.div 
                key="step4"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-4 h-full flex flex-col"
              >
                <div className="flex justify-between items-center">
                  <h3 className="text-lg font-bold text-gray-800">Pick Location on Map</h3>
                  {isVerified ? (
                    <div className="flex items-center gap-1.5 text-green-600 bg-green-50 px-3 py-1 rounded-full border border-green-100">
                      <ShieldCheck size={16} />
                      <span className="text-xs font-bold uppercase">GPS Verified</span>
                    </div>
                  ) : (
                    <div className="flex items-center gap-1.5 text-red-600 bg-red-50 px-3 py-1 rounded-full border border-red-100">
                      <AlertCircle size={16} />
                      <span className="text-xs font-bold uppercase">Verification Pending</span>
                    </div>
                  )}
                </div>
                
                <p className="text-sm text-google-gray">Click on the map to set the exact coordinates. You must be within 100m of the property.</p>
                
                <div className="h-64 rounded-2xl overflow-hidden border border-gray-200 relative z-0">
                  <MapContainer 
                    center={[30.4755, 77.1285]} 
                    zoom={14} 
                    className="h-full w-full"
                  >
                    <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
                    <LocationPicker 
                      position={[formData.lat, formData.lng]} 
                      setPosition={(pos) => setFormData({ ...formData, lat: pos[0], lng: pos[1] })} 
                    />
                  </MapContainer>
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between text-xs text-google-gray">
                    <span>Selected: {formData.lat.toFixed(4)}, {formData.lng.toFixed(4)}</span>
                    {distance !== null && (
                      <span className={isVerified ? 'text-green-600 font-bold' : 'text-red-600 font-bold'}>
                        Distance: {distance.toFixed(0)}m
                      </span>
                    )}
                  </div>

                  {!isVerified && distance !== null && (
                    <div className="p-3 bg-red-50 border border-red-100 rounded-xl flex gap-3 items-start">
                      <AlertCircle size={18} className="text-red-600 shrink-0 mt-0.5" />
                      <p className="text-xs text-red-700 leading-relaxed">
                        <strong>Verification Failed:</strong> You must be physically present at the property to list it. This ensures listing authenticity in our colonies.
                      </p>
                    </div>
                  )}

                  {locationError && (
                    <div className="p-3 bg-amber-50 border border-amber-100 rounded-xl flex gap-3 items-start">
                      <AlertCircle size={18} className="text-amber-600 shrink-0 mt-0.5" />
                      <p className="text-xs text-amber-700 leading-relaxed">
                        {locationError}
                      </p>
                    </div>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Footer */}
        <div className="p-6 border-t border-gray-100 bg-gray-50 flex justify-between items-center">
          {step > 1 ? (
            <button 
              onClick={handleBack}
              className="flex items-center gap-2 text-google-gray font-bold hover:text-gray-900 transition-colors"
            >
              <ChevronLeft size={20} />
              Back
            </button>
          ) : <div />}
          
          {step < 4 ? (
            <button 
              onClick={handleNext}
              disabled={step === 3 && (!formData.price || !formData.colony || !formData.contact)}
              className="flex items-center gap-2 bg-google-blue text-white px-6 py-3 rounded-xl font-bold hover:bg-google-blue-dark transition-all shadow-lg shadow-google-blue/20 disabled:opacity-50"
            >
              Next Step
              <ChevronRight size={20} />
            </button>
          ) : (
            <button 
              onClick={handleSubmit}
              disabled={!isVerified}
              className={`flex items-center gap-2 px-6 py-3 rounded-xl font-bold transition-all shadow-lg ${
                isVerified 
                  ? 'bg-green-600 text-white hover:bg-green-700 shadow-green-600/20' 
                  : 'bg-gray-300 text-gray-500 cursor-not-allowed'
              }`}
            >
              Finish & List Property
              <CheckCircle2 size={20} />
            </button>
          )}
        </div>
      </motion.div>
    </div>
  );
};

