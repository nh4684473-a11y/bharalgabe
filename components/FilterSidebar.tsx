
import React from 'react';
import { Filters, AmenityId, PropertyType } from '../types';
import { AMENITIES, MOCK_PROPERTIES } from '../constants';

interface FilterSidebarProps {
  filters: Filters;
  onFilterChange: <K extends keyof Filters>(key: K, value: Filters[K]) => void;
  onResetFilters: () => void;
}

const FilterSidebar: React.FC<FilterSidebarProps> = ({ filters, onFilterChange, onResetFilters }) => {
  
  const handlePriceChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onFilterChange('priceRange', { ...filters.priceRange, [e.target.name]: Number(e.target.value) });
  };
  
  const handleAmenityChange = (amenityId: AmenityId) => {
    const newAmenities = filters.amenities.includes(amenityId)
      ? filters.amenities.filter(id => id !== amenityId)
      : [...filters.amenities, amenityId];
    onFilterChange('amenities', newAmenities);
  };
  
  return (
    <div className="bg-white p-6 rounded-lg shadow-lg w-full">
      <h3 className="text-2xl font-bold text-gray-800 mb-6">Find Your Home</h3>
      
      {/* Location Filters */}
      <div className="space-y-4 mb-6">
        <h4 className="font-semibold text-gray-700">Location</h4>
        {/* Simplified location for demo, could be dynamic dropdowns */}
        <input 
            type="text" 
            placeholder="Search by area, thana..." 
            className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
        />
      </div>

      {/* Price Range Filter */}
      <div className="mb-6">
        <h4 className="font-semibold text-gray-700 mb-2">Price Range (BDT)</h4>
        <div className="flex items-center space-x-2">
            <input 
                type="number" 
                name="min"
                value={filters.priceRange.min}
                onChange={handlePriceChange}
                placeholder="Min"
                className="w-full p-2 border border-gray-300 rounded-md"
            />
            <span className="text-gray-500">-</span>
            <input 
                type="number"
                name="max"
                value={filters.priceRange.max}
                onChange={handlePriceChange}
                placeholder="Max"
                className="w-full p-2 border border-gray-300 rounded-md"
            />
        </div>
      </div>

      {/* Property Type Filter */}
      <div className="mb-6">
        <h4 className="font-semibold text-gray-700 mb-2">Property Type</h4>
        <select 
            value={filters.propertyType} 
            onChange={e => onFilterChange('propertyType', e.target.value)}
            className="w-full p-2 border border-gray-300 rounded-md"
        >
            <option value="All">All Types</option>
            {Object.values(PropertyType).map(type => (
                <option key={type} value={type}>{type}</option>
            ))}
        </select>
      </div>

      {/* Amenities Filter */}
      <div className="mb-6">
        <h4 className="font-semibold text-gray-700 mb-2">Amenities</h4>
        <div className="grid grid-cols-2 gap-2">
          {AMENITIES.map(amenity => (
            <label key={amenity.id} className="flex items-center space-x-2 cursor-pointer">
              <input 
                type="checkbox" 
                checked={filters.amenities.includes(amenity.id)}
                onChange={() => handleAmenityChange(amenity.id)}
                className="h-4 w-4 text-indigo-600 border-gray-300 rounded focus:ring-indigo-500"
              />
              <span className="text-sm text-gray-600">{amenity.name}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Availability Filter */}
      <div className="mb-6">
        <h4 className="font-semibold text-gray-700 mb-2">Availability</h4>
        <select 
            value={filters.availability}
            onChange={e => onFilterChange('availability', e.target.value)}
            className="w-full p-2 border border-gray-300 rounded-md"
        >
            <option value="All">All</option>
            <option value="Available">Available</option>
            <option value="Booked">Booked</option>
        </select>
      </div>
      
      {/* Action Buttons */}
       <div className="mt-6">
        <button 
          onClick={onResetFilters}
          className="w-full text-center py-2 px-4 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition"
        >
          Reset Filters
        </button>
      </div>
    </div>
  );
};

export default FilterSidebar;
