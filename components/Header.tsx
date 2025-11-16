
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="bg-white shadow-sm sticky top-0 z-40">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex-shrink-0">
            <a href="#" className="text-2xl font-bold text-indigo-600">
              <i className="fa-solid fa-house-chimney-window mr-2"></i> Bayt
            </a>
          </div>
          <nav className="hidden md:flex md:items-center md:space-x-8">
            <a href="#" className="text-gray-500 hover:text-gray-900">Browse</a>
            <a href="#" className="text-gray-500 hover:text-gray-900">Post a Property</a>
            <a href="#" className="text-gray-500 hover:text-gray-900">About Us</a>
            <a href="#" className="text-gray-500 hover:text-gray-900">Contact</a>
          </nav>
          <div className="flex items-center space-x-4">
            <button className="px-4 py-2 text-sm font-medium text-indigo-600 border border-indigo-600 rounded-md hover:bg-indigo-50 transition">
              Log In
            </button>
            <button className="px-4 py-2 text-sm font-medium text-white bg-indigo-600 rounded-md hover:bg-indigo-700 transition">
              Sign Up
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
