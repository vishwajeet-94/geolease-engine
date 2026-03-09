import React, { useState, useEffect } from 'react';
import { Property } from './types';
import { Sidebar } from './components/Sidebar';
import { Map } from './components/Map';
import { PropertyModal } from './components/PropertyModal';
import { Navbar } from './components/Navbar';
import { ListPropertyModal } from './components/ListPropertyModal';
import { HomePage } from './components/HomePage';
import { Menu, X } from 'lucide-react';

export default function App() {
  const [properties, setProperties] = useState<Property[]>([]);
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isLoading, setIsLoading] = useState(true);
  const [isListModalOpen, setIsListModalOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState<'home' | 'map'>('home');
  const [initialChatQuery, setInitialChatQuery] = useState<string | null>(null);

  useEffect(() => {
    const fetchProperties = async () => {
      try {
        const response = await fetch('/api/properties');
        const data = await response.json();
        setProperties(data);
      } catch (error) {
        console.error('Failed to fetch properties:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchProperties();
  }, []);

  const handleSelectProperty = (property: Property) => {
    setSelectedProperty(property);
    // On mobile, close sidebar when a property is selected
    if (window.innerWidth < 768) {
      setIsSidebarOpen(false);
    }
  };

  const handleAddProperty = (newProperty: Property) => {
    setProperties(prev => [newProperty, ...prev]);
    setSelectedProperty(newProperty);
    setCurrentPage('map');
  };

  const handleAISearch = (query: string) => {
    setInitialChatQuery(query);
    setCurrentPage('map');
  };

  return (
    <div className="flex flex-col h-screen w-screen overflow-hidden bg-gray-50 font-sans">
      <Navbar 
        onListProperty={() => setIsListModalOpen(true)} 
        onNavigate={setCurrentPage}
        currentPage={currentPage}
      />

      <div className="flex-1 relative overflow-hidden">
        {currentPage === 'home' ? (
          <HomePage 
            onExplore={() => setCurrentPage('map')} 
            onAISearch={handleAISearch}
          />
        ) : (
          <div className="flex h-full pt-16 relative overflow-hidden">
            {/* Mobile Menu Toggle */}
            <button 
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              className="md:hidden fixed bottom-6 right-6 z-[3000] p-4 bg-google-blue text-white rounded-full shadow-2xl hover:scale-110 active:scale-95 transition-all"
            >
              {isSidebarOpen ? <X size={24} /> : <Menu size={24} />}
            </button>

            {/* Sidebar */}
            <div className={`
              fixed inset-y-0 left-0 z-[1001] transform transition-transform duration-300 ease-in-out md:relative md:translate-x-0 pt-16 md:pt-0
              ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}
            `}>
              <Sidebar 
                properties={properties} 
                onSelectProperty={handleSelectProperty} 
                initialQuery={initialChatQuery}
                onClearQuery={() => setInitialChatQuery(null)}
              />
            </div>

            {/* Main Content (Map) */}
            <main className="flex-1 relative">
              {isLoading ? (
                <div className="absolute inset-0 flex items-center justify-center bg-white z-50">
                  <div className="flex flex-col items-center gap-4">
                    <div className="w-12 h-12 border-4 border-google-blue border-t-transparent rounded-full animate-spin"></div>
                    <p className="text-google-blue font-bold animate-pulse">Loading GeoLease...</p>
                  </div>
                </div>
              ) : (
                <Map 
                  properties={properties} 
                  selectedProperty={selectedProperty}
                  onSelectProperty={handleSelectProperty}
                />
              )}
            </main>
          </div>
        )}
      </div>

      {/* Property Details Modal */}
      <PropertyModal 
        property={selectedProperty} 
        onClose={() => setSelectedProperty(null)} 
      />

      {/* List Your Property Modal */}
      <ListPropertyModal 
        isOpen={isListModalOpen}
        onClose={() => setIsListModalOpen(false)}
        onAddProperty={handleAddProperty}
      />
    </div>
  );
}
