import React, { useState } from 'react';
import { Menu, X, Phone, Mail } from 'lucide-react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="bg-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          {/* Logo */}
          <div className="flex items-center">
            <div className="text-2xl font-bold text-blue-800">
              Panorama Montaggi S.R.L.S
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8">
            <a href="#home" className="text-gray-700 hover:text-blue-800 transition-colors duration-200">Home</a>
            <a href="#services" className="text-gray-700 hover:text-blue-800 transition-colors duration-200">Servizi</a>
            <a href="#portfolio" className="text-gray-700 hover:text-blue-800 transition-colors duration-200">Portfolio</a>
            <a href="#about" className="text-gray-700 hover:text-blue-800 transition-colors duration-200">Chi Siamo</a>
            <a href="#contact" className="text-gray-700 hover:text-blue-800 transition-colors duration-200">Contatti</a>
          </nav>

          {/* Contact Info */}
          <div className="hidden lg:flex items-center space-x-4">
            <div className="flex items-center text-sm text-gray-600">
              <Phone className="h-4 w-4 mr-1" />
              <span>+39 123 456 7890</span>
            </div>
            <div className="flex items-center text-sm text-gray-600">
              <Mail className="h-4 w-4 mr-1" />
              <span>Panoramamontaggi88@gmail.com</span>
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-700 hover:text-blue-800 transition-colors duration-200"
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-200">
            <nav className="flex flex-col space-y-4">
              <a href="#home" className="text-gray-700 hover:text-blue-800 transition-colors duration-200">Home</a>
              <a href="#services" className="text-gray-700 hover:text-blue-800 transition-colors duration-200">Servizi</a>
              <a href="#portfolio" className="text-gray-700 hover:text-blue-800 transition-colors duration-200">Portfolio</a>
              <a href="#about" className="text-gray-700 hover:text-blue-800 transition-colors duration-200">Chi Siamo</a>
              <a href="#contact" className="text-gray-700 hover:text-blue-800 transition-colors duration-200">Contatti</a>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;