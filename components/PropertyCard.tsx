
import React from 'react';
import { Property } from '../types';
import { BedIcon, BathIcon, AreaIcon, MapPinIcon, VerifiedIcon } from './IconComponents';

interface PropertyCardProps {
  property: Property;
  onSelect: (property: Property) => void;
}

const PropertyCard: React.FC<PropertyCardProps> = ({ property, onSelect }) => {
  return (
    <div 
      className="bg-white rounded-lg shadow-md overflow-hidden transform hover:-translate-y-1 transition-all duration-300 cursor-pointer group"
      onClick={() => onSelect(property)}
    >
      <div className="relative">
        <img 
          src={property.images[0]} 
          alt={property.title} 
          className="w-full h-48 object-cover" 
        />
        <div className="absolute top-2 left-2 bg-indigo-600 text-white text-xs font-semibold px-2 py-1 rounded-full">
          {property.type}
        </div>
        {property.status === 'Available' ? (
          <div className="absolute top-2 right-2 bg-green-500 text-white text-xs font-semibold px-2 py-1 rounded-full">
            {property.status}
          </div>
        ) : (
          <div className="absolute top-2 right-2 bg-red-500 text-white text-xs font-semibold px-2 py-1 rounded-full">
            {property.status}
          </div>
        )}
         {property.owner.isVerified && (
            <div className="absolute bottom-2 left-2 flex items-center bg-white/80 backdrop-blur-sm px-2 py-1 rounded-full text-xs font-medium text-gray-800">
                <VerifiedIcon className="text-blue-500 mr-1" />
                Verified Owner
            </div>
        )}
      </div>
      <div className="p-4">
        <h3 className="text-lg font-bold text-gray-800 truncate group-hover:text-indigo-600 transition-colors">
          {property.title}
        </h3>
        <div className="flex items-center text-gray-500 mt-1">
          <MapPinIcon className="mr-2" />
          <p className="text-sm truncate">{property.location.area}, {property.location.thana}</p>
        </div>
        <div className="my-3">
          <p className="text-2xl font-extrabold text-indigo-600">
            BDT {property.price.toLocaleString()}
            <span className="text-sm font-normal text-gray-500"> / month</span>
          </p>
        </div>
        <div className="flex justify-between items-center text-sm text-gray-600 border-t pt-3">
          <div className="flex items-center space-x-3">
            <span className="flex items-center"><BedIcon className="mr-1.5" /> {property.bedrooms}</span>
            <span className="flex items-center"><BathIcon className="mr-1.5" /> {property.bathrooms}</span>
            <span className="flex items-center"><AreaIcon className="mr-1.5" /> {property.size} sqft</span>
          </div>
          <button className="text-indigo-600 hover:text-indigo-800 font-semibold">
            Details
          </button>
        </div>
      </div>
    </div>
  );
};

export default PropertyCard;
