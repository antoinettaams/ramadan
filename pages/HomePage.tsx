import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Truck, CheckCircle, Heart, Star, Quote } from 'lucide-react';
import { PRODUCTS, REVIEWS } from '../constants';

const HomePage: React.FC = () => {
  return (
    <div className="flex flex-col">
      {/* Hero Section - Split Layout */}
      <section className="relative bg-white overflow-hidden border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            
            {/* Left: Image */}
            <div className="order-1 md:order-1 relative">
              <div className="absolute inset-0 bg-ramadan-gold rounded-3xl transform rotate-3 opacity-20"></div>
              <img 
                src="https://i.pinimg.com/736x/39/13/8c/39138cfba956a50f2fda5a183350bcf9.jpg" 
                alt="Ambiance Ramadan" 
                className="relative rounded-3xl shadow-2xl w-full h-[400px] md:h-[500px] object-cover transform -rotate-2 hover:rotate-0 transition-transform duration-500"
              />
              <div className="absolute -bottom-6 -right-6 bg-white p-4 rounded-xl shadow-lg border border-gray-100 hidden md:block">
                <div className="flex items-center gap-2 text-ramadan-green font-bold">
                  <span className="flex text-ramadan-gold"><Star size={20} fill="currentColor" /><Star size={20} fill="currentColor" /><Star size={20} fill="currentColor" /><Star size={20} fill="currentColor" /><Star size={20} fill="currentColor" /></span>
                  <span>4.9/5</span>
                </div>
                <p className="text-xs text-gray-500">Basé sur +100 clients satisfaits</p>
              </div>
            </div>

            {/* Right: Text */}
            <div className="order-2 md:order-2 text-center md:text-left">
              <span className="inline-block py-1 px-3 rounded-full bg-ramadan-green/10 text-ramadan-green border border-ramadan-green/20 text-xs font-semibold tracking-wider mb-6">
                SPÉCIAL RAMADAN 2026 🌙
              </span>
              <h1 className="text-4xl md:text-6xl font-serif font-bold text-gray-900 leading-tight mb-6">
                Préparez un Ramadan plus <br className="hidden md:block"/>
                <span className="text-ramadan-green">serein et organisé</span>
              </h1>
              <p className="mt-4 text-lg md:text-xl text-gray-600 mb-8 leading-relaxed">
                Une sélection exclusive de produits essentiels pour faciliter votre quotidien et élever votre spiritualité durant ce mois béni. 
                Livraison rapide partout au Bénin.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
                <Link
                  to="/produits"
                  className="px-8 py-4 bg-ramadan-green text-white font-bold rounded-full shadow-lg hover:bg-emerald-900 transition-all transform hover:scale-105 flex items-center justify-center gap-2"
                >
                  Voir les offres <ArrowRight size={20} />
                </Link>
                <div className="flex items-center justify-center gap-2 text-gray-500 text-sm px-6 py-4">
                  <CheckCircle size={18} className="text-ramadan-gold"/> Paiement à la livraison
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 bg-stone-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-serif font-bold text-ramadan-green">Pourquoi nous choisir ?</h2>
            <div className="w-24 h-1 bg-ramadan-gold mx-auto mt-4 rounded-full"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-8 bg-white rounded-2xl text-center hover:shadow-xl transition-shadow border border-gray-100 group">
              <div className="w-16 h-16 bg-green-50 text-ramadan-green rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                <Truck size={32} />
              </div>
              <h3 className="text-xl font-bold mb-3">Livraison Rapide</h3>
              <p className="text-gray-600">Nous livrons partout au Bénin rapidement (Cotonou, Calavi, Porto-Novo, Parakou...).</p>
            </div>
            <div className="p-8 bg-white rounded-2xl text-center hover:shadow-xl transition-shadow border border-gray-100 group">
              <div className="w-16 h-16 bg-green-50 text-ramadan-green rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                <CheckCircle size={32} />
              </div>
              <h3 className="text-xl font-bold mb-3">Paiement à la livraison</h3>
              <p className="text-gray-600">Commandez en toute confiance. Vérifiez votre produit avant de payer.</p>
            </div>
            <div className="p-8 bg-white rounded-2xl text-center hover:shadow-xl transition-shadow border border-gray-100 group">
              <div className="w-16 h-16 bg-green-50 text-ramadan-green rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                <Heart size={32} />
              </div>
              <h3 className="text-xl font-bold mb-3">Qualité Supérieure</h3>
              <p className="text-gray-600">Des produits durables et utiles, sélectionnés pour vous accompagner.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Products Preview */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12">
            <div className="text-center md:text-left w-full md:w-auto">
              <h2 className="text-3xl font-serif font-bold text-ramadan-green">Nos Essentiels Ramadan</h2>
              <p className="mt-2 text-gray-600">Découvrez nos produits phares pour ce mois sacré</p>
            </div>
            <Link to="/produits" className="hidden md:flex items-center gap-2 text-ramadan-gold font-bold hover:text-yellow-600">
              Voir toute la boutique <ArrowRight size={20}/>
            </Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {PRODUCTS.map((product) => (
              <div key={product.id} className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden hover:shadow-2xl transition-all duration-300 flex flex-col group">
                <div className="h-64 overflow-hidden relative">
                  <img 
                    src={product.imageUrl} 
                    alt={product.name} 
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-60"></div>
                  <div className="absolute bottom-4 left-4 text-white">
                    <p className="font-bold text-lg">{product.price.toLocaleString('fr-FR')} FCFA</p>
                  </div>
                </div>
                <div className="p-6 flex-grow flex flex-col">
                  <h3 className="text-xl font-bold text-gray-900 mb-2 font-serif group-hover:text-ramadan-green transition-colors">{product.name}</h3>
                  <p className="text-gray-600 text-sm mb-6 line-clamp-3 flex-grow">{product.shortDescription}</p>
                  <Link
                    to={`/produit/${product.id}`}
                    className="block w-full py-3 bg-gray-50 text-gray-900 border border-gray-200 text-center font-bold rounded-lg hover:bg-ramadan-green hover:text-white hover:border-ramadan-green transition-all"
                  >
                    Voir détails
                  </Link>
                </div>
              </div>
            ))}
          </div>
           <div className="mt-8 text-center md:hidden">
            <Link to="/produits" className="inline-flex items-center gap-2 text-ramadan-gold font-bold hover:text-yellow-600">
              Voir toute la boutique <ArrowRight size={20}/>
            </Link>
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section className="py-20 bg-ramadan-green/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-serif font-bold text-ramadan-green">Ce que disent nos clients</h2>
            <p className="mt-4 text-gray-600">Ils nous ont fait confiance pour leur Ramadan</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {REVIEWS.slice(0, 3).map((review) => (
              <div key={review.id} className="bg-white p-8 rounded-2xl shadow-md border border-gray-100 relative">
                <Quote className="absolute top-6 right-6 text-ramadan-gold/20 w-10 h-10" />
                <div className="flex mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={16} className={`${i < review.rating ? 'text-ramadan-gold fill-current' : 'text-gray-300'}`} />
                  ))}
                </div>
                <p className="text-gray-700 italic mb-6 leading-relaxed">"{review.text}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-ramadan-green text-white flex items-center justify-center font-bold">
                    {review.author.charAt(0)}
                  </div>
                  <div>
                    <p className="font-bold text-gray-900">{review.author}</p>
                    <p className="text-xs text-gray-500">{review.location}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
           {/* Trust Banner */}
           <div className="mt-16 bg-white rounded-2xl p-8 shadow-sm border border-gray-100 flex flex-col md:flex-row items-center justify-between gap-6">
             <div className="flex items-center gap-4">
                <div className="bg-green-100 p-3 rounded-full">
                  <Star className="text-ramadan-green w-6 h-6 fill-current"/>
                </div>
                <div>
                  <h4 className="font-bold text-lg">Satisfaction Garanti</h4>
                  <p className="text-sm text-gray-500">Plus de 500 clients satisfaits au Bénin</p>
                </div>
             </div>
             <div className="h-px w-full md:w-px md:h-12 bg-gray-200"></div>
             <div className="flex items-center gap-4">
                <div className="bg-green-100 p-3 rounded-full">
                  <Truck className="text-ramadan-green w-6 h-6"/>
                </div>
                 <div>
                  <h4 className="font-bold text-lg">Livraison Cotonou & Environs</h4>
                  <p className="text-sm text-gray-500">Expédition sous 24h/48h</p>
                </div>
             </div>
             <div className="h-px w-full md:w-px md:h-12 bg-gray-200"></div>
              <div className="flex items-center gap-4">
                <div className="bg-green-100 p-3 rounded-full">
                  <CheckCircle className="text-ramadan-green w-6 h-6"/>
                </div>
                 <div>
                  <h4 className="font-bold text-lg">Service Client</h4>
                  <p className="text-sm text-gray-500">Disponible sur WhatsApp 7j/7</p>
                </div>
             </div>
           </div>

        </div>
      </section>
    </div>
  );
};

export default HomePage;