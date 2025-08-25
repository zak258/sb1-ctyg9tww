import React from 'react';
import { Facebook, Instagram, Linkedin, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="lg:col-span-2">
            <div className="text-2xl font-bold mb-4">Panorama Montaggi</div>
            <p className="text-gray-300 mb-6 leading-relaxed">
              Esperti in montaggi di alluminio dal 2001. Offriamo soluzioni professionali 
              per serramenti, facciate continue e carpenteria metallica con qualità certificata 
              e garanzia decennale.
            </p>
            
            {/* Social Links */}
            <div className="flex space-x-4">
              <a href="#" className="bg-gray-800 p-3 rounded-lg hover:bg-blue-600 transition-colors duration-200">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="bg-gray-800 p-3 rounded-lg hover:bg-pink-600 transition-colors duration-200">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="bg-gray-800 p-3 rounded-lg hover:bg-blue-700 transition-colors duration-200">
                <Linkedin className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Link Utili</h3>
            <ul className="space-y-2">
              <li><a href="#home" className="text-gray-300 hover:text-white transition-colors duration-200">Home</a></li>
              <li><a href="#services" className="text-gray-300 hover:text-white transition-colors duration-200">Servizi</a></li>
              <li><a href="#portfolio" className="text-gray-300 hover:text-white transition-colors duration-200">Portfolio</a></li>
              <li><a href="#about" className="text-gray-300 hover:text-white transition-colors duration-200">Chi Siamo</a></li>
              <li><a href="#contact" className="text-gray-300 hover:text-white transition-colors duration-200">Contatti</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Contatti</h3>
            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <MapPin className="h-5 w-5 text-blue-400 mt-0.5" />
                <div className="text-gray-300">
                  <div>VIA DEGLI ZOCCOLANTI,21</div>
                  <div>fossombrone, Italia</div>
                   <div>cap: 61034</div>
                   <div>partita IVA : 02841510411</div>
                   <div>codice Fiscale: 02841510411 </div>
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-blue-400" />
                <div className="text-gray-300">+39 3206765754</div>
              </div>
              
              <div className="flex items-center space-x-3">
                <Mail className="h-5 w-5 text-blue-400" />
                <div className="text-gray-300">Panoramamontaggi88@gmail.com</div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-gray-800 mt-12 pt-8">
          <div className="grid md:grid-cols-2 gap-4 items-center">
            <div className="text-gray-400 text-sm">
              © 2024 Panorama Montaggi. Tutti i diritti riservati.
            </div>
            <div className="flex flex-wrap gap-6 text-sm text-gray-400 md:justify-end">
              <a href="#" className="hover:text-white transition-colors duration-200">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors duration-200">Cookie Policy</a>
              <a href="#" className="hover:text-white transition-colors duration-200">Termini di Servizio</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;