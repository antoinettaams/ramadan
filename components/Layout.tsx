import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone, Heart, ShoppingBag } from 'lucide-react';
import { CONTACT_INFO } from '../constants';

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
 
  const isActive = (path: string) => location.pathname === path;

  const navLinks = [
    { name: 'Accueil', path: '/' },
    { name: 'Nos Produits', path: '/produits' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-stone-50 text-gray-800">
      {/* Top Bar */}
      <div className="bg-ramadan-green text-white py-2 text-center text-sm font-medium">
        <span>🕌 Livraison partout au Bénin - Paiement à la livraison 🚚</span>
      </div>

      {/* Header */}
      <header className="sticky top-0 z-50 bg-white shadow-sm border-b border-ramadan-gold/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <Link to="/" className="flex items-center space-x-2">
              <span className="text-2xl font-serif font-bold text-ramadan-green">Ramadan<span className="text-ramadan-gold">Bénin</span></span>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex space-x-8">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`text-sm uppercase tracking-wide font-medium transition-colors hover:text-ramadan-gold ${
                    isActive(link.path) ? 'text-ramadan-green font-bold' : 'text-gray-600'
                  }`}
                >
                  {link.name}
                </Link>
              ))}
            </nav>

            {/* CTA Button (Desktop) */}
            <div className="hidden md:flex">
              <a 
                href={`https://wa.me/${CONTACT_INFO.whatsapp.replace('+', '')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 bg-ramadan-green text-white px-4 py-2 rounded-full hover:bg-emerald-800 transition shadow-md"
              >
                <Phone size={16} />
                <span>Service Client</span>
              </a>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden">
              <button
                onClick={toggleMenu}
                className="text-gray-600 hover:text-ramadan-green focus:outline-none"
              >
                {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-100 absolute w-full shadow-lg">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsMenuOpen(false)}
                  className={`block px-3 py-4 rounded-md text-base font-medium text-center ${
                    isActive(link.path) ? 'bg-ramadan-green/10 text-ramadan-green' : 'text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-grow">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-ramadan-green text-white pt-10 pb-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
            <div>
              <h3 className="text-xl font-serif font-bold text-ramadan-gold mb-4">Ramadan Bénin</h3>
              <p className="text-gray-200 text-sm leading-relaxed">
                Votre partenaire de confiance pour un mois de Ramadan serein et spirituel. Des produits de qualité, sélectionnés avec soin pour la communauté musulmane au Bénin.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-bold mb-4">Liens Rapides</h3>
              <ul className="space-y-2 text-sm text-gray-200">
                <li><Link to="/produits" className="hover:text-ramadan-gold">Nos Produits</Link></li>
                <li><Link to="/contact" className="hover:text-ramadan-gold">Nous Contacter</Link></li>
                <li><Link to="/" className="hover:text-ramadan-gold">Accueil</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-bold mb-4">Contact</h3>
              <ul className="space-y-2 text-sm text-gray-200">
                <li className="flex items-center justify-center md:justify-start gap-2">
                  <Phone size={16} /> {CONTACT_INFO.phone}
                </li>
                <li className="flex items-center justify-center md:justify-start gap-2">
                  <ShoppingBag size={16} /> Cotonou, Bénin
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-emerald-800 mt-8 pt-6 text-center text-xs text-gray-400">
            <p>&copy; {new Date().getFullYear()} Ramadan Bénin. Tous droits réservés.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;