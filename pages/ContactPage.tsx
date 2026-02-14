import React from 'react';
import { Phone, MessageCircle, MapPin, Clock } from 'lucide-react';
import { CONTACT_INFO } from '../constants';

const ContactPage: React.FC = () => {
  return (
    <div className="bg-stone-50 min-h-screen py-16">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-3xl font-serif font-bold text-ramadan-green mb-4">Contactez-nous</h1>
          <p className="text-gray-600">
            Une question sur un produit ? Besoin d'aide pour commander ? 
            Notre équipe est disponible pour vous assister.
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="p-8 space-y-8">
            
            {/* WhatsApp - Priority */}
            <a 
              href={`https://wa.me/${CONTACT_INFO.whatsapp.replace('+', '')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center p-6 bg-green-50 rounded-xl hover:bg-green-100 transition-colors border border-green-100 group"
            >
              <div className="flex-shrink-0 w-14 h-14 bg-green-500 rounded-full flex items-center justify-center text-white shadow-md group-hover:scale-110 transition-transform">
                <MessageCircle size={28} />
              </div>
              <div className="ml-6">
                <h3 className="text-lg font-bold text-gray-900">WhatsApp</h3>
                <p className="text-gray-600 mb-1">Réponse rapide (7j/7)</p>
                <span className="text-green-700 font-bold">{CONTACT_INFO.whatsapp}</span>
              </div>
            </a>

            {/* Phone Call */}
            <a 
              href={`tel:${CONTACT_INFO.phone.replace(/\s/g, '')}`}
              className="flex items-center p-6 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors border border-gray-100 group"
            >
              <div className="flex-shrink-0 w-14 h-14 bg-gray-800 rounded-full flex items-center justify-center text-white shadow-md group-hover:scale-110 transition-transform">
                <Phone size={28} />
              </div>
              <div className="ml-6">
                <h3 className="text-lg font-bold text-gray-900">Appel Direct</h3>
                <p className="text-gray-600 mb-1">Service client vocal</p>
                <span className="text-gray-800 font-bold">{CONTACT_INFO.phone}</span>
              </div>
            </a>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6 border-t border-gray-100">
              <div className="flex items-start">
                <MapPin className="text-ramadan-gold mt-1 mr-3" />
                <div>
                  <h4 className="font-bold text-gray-900">Adresse</h4>
                  <p className="text-gray-600 text-sm">Cotonou, Bénin</p>
                  <p className="text-gray-500 text-xs mt-1">Livraison dans tout le pays</p>
                </div>
              </div>
              <div className="flex items-start">
                <Clock className="text-ramadan-gold mt-1 mr-3" />
                <div>
                  <h4 className="font-bold text-gray-900">Horaires</h4>
                  <p className="text-gray-600 text-sm">Lundi - Dimanche</p>
                  <p className="text-gray-600 text-sm">08h00 - 20h00</p>
                </div>
              </div>
            </div>

          </div>
        </div>

        <div className="mt-12 text-center bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <h3 className="font-serif font-bold text-xl text-ramadan-green mb-2">Engagement Qualité</h3>
          <p className="text-gray-600 text-sm">
            Nous nous engageons à vous fournir des produits conformes aux descriptions. 
            Votre satisfaction est notre priorité en ce mois sacré.
          </p>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;