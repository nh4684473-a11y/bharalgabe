
import React from 'react';
import { Property } from '../types';
import PropertyCard from './PropertyCard';

interface PropertyListProps {
  properties: Property[];
  onSelectProperty: (property: Property) => void;
  sortBy: string;
  onSortChange: (value: string) => void;
}

const PropertyList: React.FC<PropertyListProps> = ({ properties, onSelectProperty, sortBy, onSortChange }) => {
  return (
    <div className="w-full">
      <div className="bg-white p-4 rounded-lg shadow-sm mb-6 flex flex-col sm:flex-row justify-between items-center">
        <h2 className="text-xl font-bold text-gray-800 mb-2 sm:mb-0">
          {properties.length} Properties Found
        </h2>
        <div className="flex items-center space-x-2">
            <label htmlFor="sort" className="text-sm font-medium text-gray-700">Sort by:</label>
            <select
                id="sort"
                value={sortBy}
                onChange={(e) => onSortChange(e.target.value)}
                className="block w-full sm:w-auto pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 rounded-md"
            >
                <option value="newest">Newest</option>
                <option value="price_asc">Lowest Rent</option>
                <option value="price_desc">Highest Rent</option>
                <option value="views_desc">Most Viewed</option>
            </select>
        </div>
      </div>

      {properties.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {properties.map(property => (
            <PropertyCard key={property.id} property={property} onSelect={onSelectProperty} />
          ))}
        </div>
      ) : (
        <div className="text-center py-20 bg-white rounded-lg shadow-sm">
          <h3 className="text-2xl font-bold text-gray-800">No Properties Found</h3>
          <p className="text-gray-500 mt-2">Try adjusting your filters to find your perfect home.</p>
        </div>
      )}
    </div>
  );
};

export default PropertyList;
