import React from 'react';
import { Link } from 'react-router-dom';
import { PRODUCTS, REVIEWS } from '../constants';
import { ArrowRight, Star, Quote } from 'lucide-react';

const ProductListPage: React.FC = () => {
  return (
    <div className="bg-stone-50 py-12 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="inline-block py-1 px-3 rounded-full bg-ramadan-green/10 text-ramadan-green border border-ramadan-green/20 text-xs font-semibold tracking-wider mb-4">
            BOUTIQUE RAMADAN
          </span>
          <h1 className="text-3xl md:text-4xl font-serif font-bold text-ramadan-green mb-4">
            Nos produits sélectionnés
          </h1>
          <p className="text-gray-600">
            Faites votre choix parmi notre sélection exclusive. 
            Cliquez sur un produit pour voir les détails et commander.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12 mb-20">
          {PRODUCTS.map((product) => (
            <article key={product.id} className="bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-100 flex flex-col h-full group">
              <Link to={`/produit/${product.id}`} className="block relative h-72 overflow-hidden">
                <img 
                  src={product.imageUrl} 
                  alt={product.name} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute top-4 right-4 bg-white/95 backdrop-blur px-3 py-1.5 rounded-full text-xs font-bold text-ramadan-green shadow-sm flex items-center gap-1">
                  <Star size={12} className="fill-current text-ramadan-gold"/> Top Vente
                </div>
              </Link>
              
              <div className="p-6 flex flex-col flex-grow">
                <Link to={`/produit/${product.id}`} className="group">
                  <h2 className="text-2xl font-serif font-bold text-gray-900 mb-3 group-hover:text-ramadan-green transition-colors">
                    {product.name}
                  </h2>
                </Link>
                <p className="text-gray-600 mb-6 flex-grow line-clamp-3">
                  {product.shortDescription}
                </p>
                
                <div className="mt-auto pt-6 border-t border-gray-100 flex items-center justify-between">
                  <span className="text-2xl font-bold text-ramadan-green">
                    {product.price.toLocaleString('fr-FR')} FCFA
                  </span>
                  <Link 
                    to={`/produit/${product.id}`}
                    className="flex items-center gap-2 text-sm font-bold text-ramadan-gold hover:text-yellow-600 transition-colors uppercase tracking-wider bg-yellow-50 px-3 py-2 rounded-lg hover:bg-yellow-100"
                  >
                    Voir <ArrowRight size={16} />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Reviews Summary Section */}
        <div className="bg-white rounded-3xl p-8 md:p-12 shadow-sm border border-gray-100">
          <div className="text-center mb-10">
            <h2 className="text-2xl font-serif font-bold text-gray-900">Avis récents de la communauté</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
             {REVIEWS.slice(0, 4).map((review) => (
               <div key={review.id} className="flex gap-4 items-start p-4 rounded-xl hover:bg-gray-50 transition-colors">
                  <div className="flex-shrink-0 w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center font-bold text-gray-600">
                    {review.author.charAt(0)}
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                       <h4 className="font-bold text-gray-900 text-sm">{review.author}</h4>
                       <span className="text-xs text-gray-400">• {review.location}</span>
                    </div>
                    <div className="flex mb-2">
                       {[...Array(5)].map((_, i) => (
                        <Star key={i} size={12} className={`${i < review.rating ? 'text-ramadan-gold fill-current' : 'text-gray-300'}`} />
                      ))}
                    </div>
                    <p className="text-sm text-gray-600 italic">"{review.text}"</p>
                  </div>
               </div>
             ))}
          </div>
        </div>

      </div>
    </div>
  );
};

export default ProductListPage;