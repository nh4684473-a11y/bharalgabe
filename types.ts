
export enum PropertyType {
  Room = 'Room',
  Flat = 'Flat',
  FamilyHouse = 'Family House',
  Shop = 'Shop',
  Office = 'Office',
  Sublet = 'Sublet',
  Hostel = 'Hostel',
}

export enum AmenityId {
  Gas = 'gas',
  Lift = 'lift',
  Generator = 'generator',
  Parking = 'parking',
  Wifi = 'wifi',
  Ac = 'ac',
  Security = 'security',
  Balcony = 'balcony',
}

export interface Amenity {
  id: AmenityId;
  name: string;
}

export interface Location {
  district: string;
  thana: string;
  area: string;
}

export interface Owner {
  id: string;
  name: string;
  isVerified: boolean;
  avatar: string;
}

export interface Property {
  id: string;
  title: string;
  price: number;
  deposit: number;
  location: Location;
  type: PropertyType;
  bedrooms: number;
  bathrooms: number;
  size: number; // in square feet
  images: string[];
  amenities: AmenityId[];
  owner: Owner;
  status: 'Available' | 'Booked';
  views: number;
  postedDate: string; // ISO 8601 format
  description: string;
  floor: number;
}

export interface Filters {
  location: {
    district: string;
    thana: string;
    area: string;
  };
  priceRange: {
    min: number;
    max: number;
  };
  propertyType: string;
  amenities: AmenityId[];
  availability: string;
  sortBy: string;
}
