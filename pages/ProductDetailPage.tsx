import React, { useState, useEffect } from 'react';
import { useParams, Navigate } from 'react-router-dom';
import { Check, ShieldCheck, Clock, ShoppingCart, Star, Quote } from 'lucide-react';
import { PRODUCTS, REVIEWS } from '../constants';
import OrderModal from '../components/OrderModal';

const ProductDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const product = PRODUCTS.find(p => p.id === id);
  const [activeImage, setActiveImage] = useState<string>('');
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    if (product) {
      setActiveImage(product.imageUrl);
      // Scroll to top when loaded
      window.scrollTo(0, 0);
    }
  }, [product]);

  if (!product) {
    return <Navigate to="/produits" replace />;
  }

  return (
    <div className="bg-white min-h-screen pb-20">
      {/* Product Detail Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-16">
        <div className="lg:grid lg:grid-cols-2 lg:gap-x-12 lg:items-start">
          
          {/* Image Gallery */}
          <div className="flex flex-col-reverse">
            <div className="mt-6 w-full max-w-2xl mx-auto block lg:max-w-none">
              <div className="grid grid-cols-4 gap-4" aria-orientation="horizontal" role="tablist">
                <button 
                  onClick={() => setActiveImage(product.imageUrl)}
                  className={`relative h-24 bg-white rounded-md flex items-center justify-center text-sm font-medium uppercase cursor-pointer hover:bg-gray-50 focus:outline-none focus:ring focus:ring-opacity-50 focus:ring-offset-4 ${activeImage === product.imageUrl ? 'ring-2 ring-ramadan-green ring-offset-2' : 'border border-gray-200'}`}
                >
                   <img src={product.imageUrl} alt="" className="w-full h-full object-cover rounded-md" />
                </button>
                {product.gallery.map((img, idx) => (
                  <button 
                    key={idx}
                    onClick={() => setActiveImage(img)}
                    className={`relative h-24 bg-white rounded-md flex items-center justify-center text-sm font-medium uppercase cursor-pointer hover:bg-gray-50 focus:outline-none focus:ring focus:ring-opacity-50 focus:ring-offset-4 ${activeImage === img ? 'ring-2 ring-ramadan-green ring-offset-2' : 'border border-gray-200'}`}
                  >
                    <img src={img} alt="" className="w-full h-full object-cover rounded-md" />
                  </button>
                ))}
              </div>
            </div>

            <div className="w-full aspect-w-1 aspect-h-1">
              <img 
                src={activeImage} 
                alt={product.name} 
                className="w-full h-[400px] md:h-[600px] object-cover sm:rounded-2xl shadow-lg border border-gray-100" 
              />
            </div>
          </div>

          {/* Product Info */}
          <div className="mt-10 px-0 sm:px-0 sm:mt-16 lg:mt-0">
            <div className="flex items-center gap-2 mb-4">
              <div className="flex text-ramadan-gold">
                <Star size={18} fill="currentColor" />
                <Star size={18} fill="currentColor" />
                <Star size={18} fill="currentColor" />
                <Star size={18} fill="currentColor" />
                <Star size={18} fill="currentColor" />
              </div>
              <span className="text-sm text-gray-500">(12 avis clients)</span>
            </div>
            
            <h1 className="text-3xl font-serif font-extrabold tracking-tight text-gray-900 sm:text-4xl">{product.name}</h1>
            
            <div className="mt-4 bg-gray-50 p-4 rounded-xl inline-block border border-gray-100">
              <h2 className="sr-only">Product information</h2>
              <p className="text-3xl text-ramadan-green font-bold">{product.price.toLocaleString('fr-FR')} FCFA</p>
              <p className="mt-1 text-xs text-gray-500 font-medium uppercase tracking-wide">Paiement à la livraison inclus</p>
            </div>

            <div className="mt-8">
              <h3 className="sr-only">Description</h3>
              <div className="text-base text-gray-700 space-y-6 leading-relaxed">
                <p>{product.fullDescription}</p>
              </div>
            </div>

            {/* Benefits List */}
            <div className="mt-8 pt-8">
              <h3 className="text-lg font-bold text-gray-900 font-serif mb-4">Pourquoi c'est utile pour le Ramadan ?</h3>
              <ul className="space-y-4">
                {product.benefits.map((benefit, index) => (
                  <li key={index} className="flex items-start bg-white border border-gray-100 p-3 rounded-lg shadow-sm">
                    <div className="flex-shrink-0">
                      <Check className="h-5 w-5 text-ramadan-green" aria-hidden="true" />
                    </div>
                    <p className="ml-3 text-sm text-gray-700 font-medium">{benefit}</p>
                  </li>
                ))}
              </ul>
            </div>

             {/* Target Audience */}
             <div className="mt-8 bg-green-50 p-5 rounded-xl border border-green-100">
               <h4 className="font-bold text-ramadan-green mb-1 text-sm uppercase tracking-wide">Pour qui ?</h4>
               <p className="text-gray-700 text-sm font-medium">{product.targetAudience}</p>
             </div>

             {/* Trust badges */}
             <div className="mt-8 grid grid-cols-2 gap-4">
               <div className="flex items-center gap-3 text-sm text-gray-600 bg-gray-50 p-3 rounded-lg">
                 <ShieldCheck className="text-ramadan-green" size={24}/>
                 <span className="font-medium">Satisfait ou remboursé</span>
               </div>
               <div className="flex items-center gap-3 text-sm text-gray-600 bg-gray-50 p-3 rounded-lg">
                 <Clock className="text-ramadan-green" size={24}/>
                 <span className="font-medium">Livraison 24h-48h</span>
               </div>
             </div>

            {/* Sticky CTA for Mobile & Standard for Desktop */}
            <div className="mt-10 flex sm:flex-col1">
              <button
                type="button"
                onClick={() => setIsModalOpen(true)}
                className="w-full bg-ramadan-green border border-transparent rounded-full py-4 px-8 flex items-center justify-center text-lg font-bold text-white hover:bg-emerald-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-ramadan-green shadow-xl transform transition hover:-translate-y-1"
              >
                <ShoppingCart className="mr-2" /> Commander Maintenant
              </button>
            </div>
            <p className="mt-3 text-center text-xs text-gray-500 font-medium">
              <ShieldCheck size={14} className="inline mr-1 text-gray-400"/> Aucun paiement en ligne requis. Simple et sûr.
            </p>
          </div>
        </div>
        
        {/* Reviews Section specific to product (Mocked generally) */}
        <div className="mt-20 border-t border-gray-100 pt-16">
          <h2 className="text-2xl font-serif font-bold text-gray-900 mb-8">Avis clients</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
             {REVIEWS.map((review) => (
                <div key={review.id} className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
                   <div className="flex justify-between items-start mb-4">
                     <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-stone-100 rounded-full flex items-center justify-center font-bold text-gray-600">
                          {review.author.charAt(0)}
                        </div>
                        <div>
                          <p className="font-bold text-sm text-gray-900">{review.author}</p>
                          <p className="text-xs text-gray-500">{review.location}</p>
                        </div>
                     </div>
                     <div className="flex text-ramadan-gold">
                        {[...Array(review.rating)].map((_, i) => <Star key={i} size={14} fill="currentColor" />)}
                     </div>
                   </div>
                   <p className="text-gray-600 text-sm leading-relaxed">"{review.text}"</p>
                </div>
             ))}
          </div>
        </div>

      </div>

      {/* Mobile Sticky CTA Bar */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-4 md:hidden z-40 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.1)]">
        <button
          onClick={() => setIsModalOpen(true)}
          className="w-full bg-ramadan-green text-white font-bold py-3 rounded-full shadow-lg flex items-center justify-center gap-2"
        >
          Commander - {product.price.toLocaleString('fr-FR')} FCFA
        </button>
      </div>

      <OrderModal 
        product={product}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </div>
  );
};

export default ProductDetailPage;