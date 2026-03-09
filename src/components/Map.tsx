import React, { useState, useEffect, useRef } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import { Property } from '../types';
import { Navigation, Phone, Info, Home, Building2, MapPin, ChevronDown } from 'lucide-react';
import { renderToStaticMarkup } from 'react-dom/server';

// Create custom icons using Lucide components
const createCustomIcon = (type: 'shop' | 'house', isSelected: boolean, isNew?: boolean) => {
  const color = isSelected ? '#174ea6' : '#1a73e8';
  const iconMarkup = renderToStaticMarkup(
    <div style={{ position: 'relative' }}>
      <div style={{ 
        backgroundColor: color, 
        padding: '8px', 
        borderRadius: '50%', 
        color: 'white',
        boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
        border: isSelected ? '2px solid white' : 'none',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }}>
        {type === 'house' ? <Home size={20} /> : <Building2 size={20} />}
      </div>
      {isNew && (
        <div style={{
          position: 'absolute',
          top: '-8px',
          right: '-8px',
          backgroundColor: '#34a853',
          color: 'white',
          fontSize: '8px',
          fontWeight: 'bold',
          padding: '2px 6px',
          borderRadius: '10px',
          border: '1px solid white',
          boxShadow: '0 2px 4px rgba(0,0,0,0.2)',
          zIndex: 10
        }}>
          NEW
        </div>
      )}
    </div>
  );

  return L.divIcon({
    html: iconMarkup,
    className: 'custom-map-icon',
    iconSize: [36, 36],
    iconAnchor: [18, 18],
  });
};

interface MapProps {
  properties: Property[];
  selectedProperty: Property | null;
  onSelectProperty: (property: Property) => void;
}

const LOCATIONS = [
  { name: 'Model Town', lat: 30.4780, lng: 77.1250 },
  { name: 'Main Market', lat: 30.4750, lng: 77.1300 },
  { name: 'Bus Stand', lat: 30.4720, lng: 77.1280 },
  { name: 'HUDA Colony', lat: 30.4850, lng: 77.1200 },
  { name: 'Civil Hospital', lat: 30.4760, lng: 77.1350 },
  { name: 'Police Station', lat: 30.4740, lng: 77.1260 },
];

function ChangeView({ center }: { center: [number, number] }) {
  const map = useMap();
  useEffect(() => {
    map.setView(center, 15);
  }, [center, map]);
  return null;
}

export const Map: React.FC<MapProps> = ({ properties, selectedProperty, onSelectProperty }) => {
  const [mapCenter, setMapCenter] = useState<[number, number]>([30.4755, 77.1285]);
  const [isLocationMenuOpen, setIsLocationMenuOpen] = useState(false);

  useEffect(() => {
    if (selectedProperty) {
      setMapCenter([selectedProperty.lat, selectedProperty.lng]);
    }
  }, [selectedProperty]);

  const handleLocationSelect = (loc: typeof LOCATIONS[0]) => {
    setMapCenter([loc.lat, loc.lng]);
    setIsLocationMenuOpen(false);
  };

  return (
    <div className="w-full h-full relative">
      {/* Location Selector Overlay */}
      <div className="absolute top-4 left-4 z-[1000] flex flex-col gap-2">
        <div className="relative">
          <button 
            onClick={() => setIsLocationMenuOpen(!isLocationMenuOpen)}
            className="flex items-center gap-2 bg-white px-4 py-2.5 rounded-xl shadow-xl border border-gray-100 font-bold text-sm text-google-blue hover:bg-gray-50 transition-all"
          >
            <MapPin size={18} />
            Select Location
            <ChevronDown size={16} className={`transition-transform ${isLocationMenuOpen ? 'rotate-180' : ''}`} />
          </button>

          {isLocationMenuOpen && (
            <div className="absolute top-full left-0 mt-2 w-56 bg-white rounded-2xl shadow-2xl border border-gray-100 py-2 overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200">
              <div className="px-4 py-2 border-b border-gray-100 mb-1">
                <p className="text-[10px] font-black text-google-gray uppercase tracking-widest">Popular Areas</p>
              </div>
              {LOCATIONS.map((loc) => (
                <button
                  key={loc.name}
                  onClick={() => handleLocationSelect(loc)}
                  className="w-full text-left px-4 py-2.5 text-sm text-gray-700 hover:bg-blue-50 hover:text-google-blue transition-colors flex items-center gap-3"
                >
                  <div className="w-1.5 h-1.5 bg-google-blue rounded-full opacity-40" />
                  {loc.name}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      <MapContainer 
        center={mapCenter} 
        zoom={14} 
        className="w-full h-full"
        zoomControl={false}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        
        <ChangeView center={mapCenter} />

        {properties.map((property) => (
          <Marker 
            key={property.id} 
            position={[property.lat, property.lng]}
            icon={createCustomIcon(property.type, selectedProperty?.id === property.id, property.isNew)}
            eventHandlers={{
              click: () => onSelectProperty(property),
            }}
          >
            <Popup>
              <div className="p-1">
                <h3 className="font-bold text-google-blue">{property.title}</h3>
                <p className="text-sm font-semibold">₹{property.price.toLocaleString()}/mo</p>
                <p className="text-xs text-google-gray">{property.sqft} sq. ft.</p>
                <button 
                  onClick={() => onSelectProperty(property)}
                  className="mt-2 w-full text-xs bg-google-blue text-white px-2 py-1.5 rounded hover:bg-google-blue-dark transition-colors font-bold"
                >
                  View Details
                </button>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
};
