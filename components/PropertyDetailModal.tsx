import React, { useState, useEffect } from 'react';
import { Property, AmenityId } from '../types';
import { AMENITIES } from '../constants';
import { 
    BedIcon, BathIcon, AreaIcon, GasIcon, LiftIcon, GeneratorIcon, 
    ParkingIcon, WifiIcon, AcIcon, SecurityIcon, BalconyIcon, CloseIcon,
    MapPinIcon, VerifiedIcon, ShareIcon, FloorIcon
} from './IconComponents';

interface PropertyDetailModalProps {
  property: Property | null;
  onClose: () => void;
}

const amenityIcons: Record<AmenityId, React.ReactElement> = {
  [AmenityId.Gas]: <GasIcon />,
  [AmenityId.Lift]: <LiftIcon />,
  [AmenityId.Generator]: <GeneratorIcon />,
  [AmenityId.Parking]: <ParkingIcon />,
  [AmenityId.Wifi]: <WifiIcon />,
  [AmenityId.Ac]: <AcIcon />,
  [AmenityId.Security]: <SecurityIcon />,
  [AmenityId.Balcony]: <BalconyIcon />,
};

const PropertyDetailModal: React.FC<PropertyDetailModalProps> = ({ property, onClose }) => {
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);

  // State for the contact form
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactMessage, setContactMessage] = useState('');

  useEffect(() => {
    if (property) {
      setActiveImageIndex(0);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [property]);
  
  if (!property) return null;

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactName || !contactEmail || !contactMessage) {
      alert('Please fill out all fields.');
      return;
    }
    console.log('Sending message:', {
      to: property.owner.name,
      from: { name: contactName, email: contactEmail },
      message: contactMessage,
    });
    alert('Your message has been sent to the owner!');
    
    // Reset form and close modal
    setContactName('');
    setContactEmail('');
    setContactMessage('');
    setIsContactModalOpen(false);
  };

  const getAmenityName = (id: AmenityId) => AMENITIES.find(a => a.id === id)?.name || id;

  return (
    <>
      <div 
        className="fixed inset-0 bg-black bg-opacity-70 z-50 flex justify-center items-center p-4 animate-fade-in"
        onClick={onClose}
      >
        <div 
          className="bg-gray-50 rounded-xl shadow-2xl w-full max-w-4xl h-full max-h-[90vh] flex flex-col relative overflow-hidden"
          onClick={e => e.stopPropagation()}
        >
          <button 
            onClick={onClose}
            className="absolute top-4 right-4 z-10 text-white bg-black bg-opacity-50 rounded-full p-2 hover:bg-opacity-75 transition"
          >
            <CloseIcon />
          </button>
          
          <div className="w-full h-1/2 md:h-2/5 flex-shrink-0 relative">
              <img src={property.images[activeImageIndex]} alt={property.title} className="w-full h-full object-cover"/>
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex space-x-2">
                  {property.images.map((_, index) => (
                      <button 
                          key={index}
                          onClick={() => setActiveImageIndex(index)}
                          className={`w-3 h-3 rounded-full ${index === activeImageIndex ? 'bg-white' : 'bg-white/50'} transition`}
                      />
                  ))}
              </div>
          </div>

          <div className="flex-grow p-6 overflow-y-auto">
            <div className="flex flex-col md:flex-row justify-between items-start mb-4">
              <div>
                <span className="bg-indigo-100 text-indigo-800 text-xs font-medium px-2.5 py-0.5 rounded-full">{property.type}</span>
                <h2 className="text-3xl font-bold text-gray-900 mt-2">{property.title}</h2>
                <div className="flex items-center text-gray-500 mt-1">
                  <MapPinIcon className="mr-2" />
                  <p className="text-md">{property.location.area}, {property.location.thana}, {property.location.district}</p>
                </div>
              </div>
              <div className="text-right mt-4 md:mt-0 flex-shrink-0">
                  <p className="text-3xl font-extrabold text-indigo-600">BDT {property.price.toLocaleString()}</p>
                  <p className="text-gray-500">/ month</p>
              </div>
            </div>

            <div className="flex flex-wrap gap-4 text-center my-6 border-y py-4">
              <div className="flex-1 min-w-[80px]">
                  <BedIcon className="mx-auto text-indigo-600 text-2xl mb-1" />
                  <p className="font-bold">{property.bedrooms}</p><p className="text-sm text-gray-500">Beds</p>
              </div>
              <div className="flex-1 min-w-[80px]">
                  <BathIcon className="mx-auto text-indigo-600 text-2xl mb-1" />
                  <p className="font-bold">{property.bathrooms}</p><p className="text-sm text-gray-500">Baths</p>
              </div>
              <div className="flex-1 min-w-[80px]">
                  <AreaIcon className="mx-auto text-indigo-600 text-2xl mb-1" />
                  <p className="font-bold">{property.size} <span className="font-normal">sqft</span></p><p className="text-sm text-gray-500">Area</p>
              </div>
               <div className="flex-1 min-w-[80px]">
                  <FloorIcon className="mx-auto text-indigo-600 text-2xl mb-1" />
                  <p className="font-bold">{property.floor}th</p><p className="text-sm text-gray-500">Floor</p>
              </div>
              <div className="flex-1 min-w-[80px]">
                  <p className="text-2xl font-bold text-indigo-600">BDT {property.deposit.toLocaleString()}</p>
                  <p className="text-sm text-gray-500">Deposit</p>
              </div>
            </div>
            
            <div className="mb-6">
              <h3 className="text-xl font-bold text-gray-800 mb-3">Description</h3>
              <p className="text-gray-600 leading-relaxed">{property.description}</p>
            </div>
            
            <div className="mb-6">
              <h3 className="text-xl font-bold text-gray-800 mb-3">Amenities</h3>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {property.amenities.map(id => (
                  <div key={id} className="flex items-center text-gray-700">
                    <span className="text-indigo-500 mr-3">{amenityIcons[id]}</span>
                    {getAmenityName(id)}
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white p-4 rounded-lg border">
              <h3 className="text-xl font-bold text-gray-800 mb-3">Owner Information</h3>
              <div className="flex items-center">
                <img src={property.owner.avatar} alt={property.owner.name} className="w-16 h-16 rounded-full mr-4"/>
                <div>
                  <p className="font-semibold text-lg text-gray-900">{property.owner.name}</p>
                  {property.owner.isVerified && (
                    <div className="flex items-center text-sm text-blue-600">
                      <VerifiedIcon className="mr-1.5" />
                      Verified Owner
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
          
          <div className="p-6 border-t bg-white flex-shrink-0 flex flex-col sm:flex-row justify-between items-center gap-4">
              <button className="flex items-center justify-center w-full sm:w-auto px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50">
                  <ShareIcon className="mr-2"/> Share
              </button>
              <button 
                onClick={() => setIsContactModalOpen(true)}
                className="w-full sm:w-1/2 bg-indigo-600 text-white font-bold py-3 px-6 rounded-lg hover:bg-indigo-700 transition duration-300"
              >
                Contact Owner
              </button>
          </div>
        </div>
      </div>

      {isContactModalOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-60 z-[60] flex justify-center items-center p-4 animate-fade-in"
          onClick={() => setIsContactModalOpen(false)}
        >
          <div 
            className="bg-white rounded-lg shadow-xl w-full max-w-md relative p-6 sm:p-8"
            onClick={e => e.stopPropagation()}
          >
            <button 
              onClick={() => setIsContactModalOpen(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition"
            >
              <CloseIcon />
            </button>

            <h3 className="text-2xl font-bold text-gray-800 mb-2">Contact Owner</h3>
            <p className="text-gray-500 mb-6">Send a message to {property.owner.name}.</p>

            <form onSubmit={handleContactSubmit}>
              <div className="space-y-4">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700">Your Name</label>
                  <input 
                    type="text" 
                    id="name" 
                    value={contactName}
                    onChange={e => setContactName(e.target.value)}
                    className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700">Your Email</label>
                  <input 
                    type="email" 
                    id="email" 
                    value={contactEmail}
                    onChange={e => setContactEmail(e.target.value)}
                    className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-700">Message</label>
                  <textarea 
                    id="message" 
                    rows={4}
                    value={contactMessage}
                    onChange={e => setContactMessage(e.target.value)}
                    className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                    placeholder={`I'm interested in the property at ${property.location.area}...`}
                    required
                  />
                </div>
              </div>
              <div className="mt-6 flex justify-end space-x-3">
                <button 
                  type="button" 
                  onClick={() => setIsContactModalOpen(false)}
                  className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 transition"
                >
                  Cancel
                </button>
                <button 
                  type="submit"
                  className="px-4 py-2 text-sm font-medium text-white bg-indigo-600 rounded-md hover:bg-indigo-700 transition"
                >
                  Send Message
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
};

export default PropertyDetailModal;