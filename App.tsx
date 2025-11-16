import React, { useState, useEffect, useCallback } from 'react';
import Header from './components/Header';
import FilterSidebar from './components/FilterSidebar';
import PropertyList from './components/PropertyList';
import PropertyDetailModal from './components/PropertyDetailModal';
import { MOCK_PROPERTIES } from './constants';
import { Property, Filters } from './types';
// FIX: Import `CloseIcon` to resolve "Cannot find name 'CloseIcon'" error.
import { FilterIcon, CloseIcon } from './components/IconComponents';

const App: React.FC = () => {
    const initialFilters: Filters = {
        location: { district: '', thana: '', area: '' },
        priceRange: { min: 0, max: 150000 },
        propertyType: 'All',
        amenities: [],
        availability: 'All',
        sortBy: 'newest',
    };

    const [filters, setFilters] = useState<Filters>(initialFilters);
    const [properties, setProperties] = useState<Property[]>(MOCK_PROPERTIES);
    const [filteredProperties, setFilteredProperties] = useState<Property[]>(MOCK_PROPERTIES);
    const [selectedProperty, setSelectedProperty] = useState<Property | null>(null);
    const [isFilterSidebarOpen, setIsFilterSidebarOpen] = useState(false);

    const handleFilterChange = useCallback(<K extends keyof Filters>(key: K, value: Filters[K]) => {
        setFilters(prev => ({ ...prev, [key]: value }));
    }, []);

    const resetFilters = useCallback(() => {
        setFilters(initialFilters);
    }, [initialFilters]);

    useEffect(() => {
        let result = [...properties];

        // Price Filter
        result = result.filter(p => p.price >= filters.priceRange.min && p.price <= filters.priceRange.max);

        // Property Type Filter
        if (filters.propertyType !== 'All') {
            result = result.filter(p => p.type === filters.propertyType);
        }

        // Availability Filter
        if (filters.availability !== 'All') {
            result = result.filter(p => p.status === filters.availability);
        }

        // Amenities Filter
        if (filters.amenities.length > 0) {
            result = result.filter(p => filters.amenities.every(amenity => p.amenities.includes(amenity)));
        }

        // Sorting
        switch (filters.sortBy) {
            case 'price_asc':
                result.sort((a, b) => a.price - b.price);
                break;
            case 'price_desc':
                result.sort((a, b) => b.price - a.price);
                break;
            case 'views_desc':
                result.sort((a, b) => b.views - a.views);
                break;
            case 'newest':
            default:
                result.sort((a, b) => new Date(b.postedDate).getTime() - new Date(a.postedDate).getTime());
                break;
        }

        setFilteredProperties(result);
    }, [filters, properties]);

    return (
        <div className="min-h-screen bg-gray-50">
            <Header />
            <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <div className="flex flex-col lg:flex-row gap-8">
                    {/* Filter Sidebar for large screens */}
                    <aside className="hidden lg:block lg:w-1/4 xl:w-1/5">
                        <div className="sticky top-24">
                            <FilterSidebar 
                                filters={filters} 
                                onFilterChange={handleFilterChange} 
                                onResetFilters={resetFilters} 
                            />
                        </div>
                    </aside>

                    {/* Main Content */}
                    <div className="w-full lg:w-3/4 xl:w-4/5">
                        <PropertyList
                            properties={filteredProperties}
                            onSelectProperty={setSelectedProperty}
                            sortBy={filters.sortBy}
                            onSortChange={(value) => handleFilterChange('sortBy', value)}
                        />
                    </div>
                </div>
            </main>

            {/* Mobile Filter Button */}
             <div className="lg:hidden fixed bottom-4 right-4 z-30">
                <button
                    onClick={() => setIsFilterSidebarOpen(true)}
                    className="bg-indigo-600 text-white rounded-full p-4 shadow-lg hover:bg-indigo-700 transition-transform transform hover:scale-110"
                >
                    <FilterIcon className="h-6 w-6" />
                </button>
            </div>


            {/* Mobile Filter Sidebar (Drawer) */}
            {isFilterSidebarOpen && (
                 <div className="lg:hidden fixed inset-0 bg-black bg-opacity-50 z-40" onClick={() => setIsFilterSidebarOpen(false)}>
                    <div 
                        className="fixed top-0 left-0 h-full w-4/5 max-w-sm bg-gray-50 shadow-xl overflow-y-auto p-4 animate-slide-in"
                        onClick={e => e.stopPropagation()}
                    >
                        <button 
                            onClick={() => setIsFilterSidebarOpen(false)}
                            className="absolute top-4 right-4 text-gray-500 hover:text-gray-800"
                        >
                            <CloseIcon/>
                        </button>
                        <FilterSidebar 
                            filters={filters} 
                            onFilterChange={handleFilterChange} 
                            onResetFilters={resetFilters} 
                        />
                    </div>
                 </div>
            )}

            <PropertyDetailModal property={selectedProperty} onClose={() => setSelectedProperty(null)} />
             <style>{`
                @keyframes fade-in {
                    from { opacity: 0; }
                    to { opacity: 1; }
                }
                .animate-fade-in { animation: fade-in 0.3s ease-out; }
                
                @keyframes slide-in {
                    from { transform: translateX(-100%); }
                    to { transform: translateX(0); }
                }
                .animate-slide-in { animation: slide-in 0.3s ease-out; }
            `}</style>
        </div>
    );
};

export default App;