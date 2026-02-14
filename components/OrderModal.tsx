import React, { useState } from 'react';
import { X, CheckCircle, Loader2 } from 'lucide-react';
import emailjs from '@emailjs/browser';
import toast, { Toaster } from 'react-hot-toast';
import { Product } from '../types';

// Initialisation d'EmailJS avec la clé qui commence par un chiffre
// Utilisation de la syntaxe avec crochets car la clé commence par un chiffre
emailjs.init(process.env['2Cxl4zAIlZtGPOPCt'] || '2Cxl4zAIlZtGPOPCt');

interface OrderModalProps {
  product: Product;
  isOpen: boolean;
  onClose: () => void;
}

const OrderModal: React.FC<OrderModalProps> = ({ product, isOpen, onClose }) => {
  const [step, setStep] = useState<'form' | 'success'>('form');
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    city: 'Cotonou',
    quantity: 1,
    neighborhood: ''
  });

  if (!isOpen) return null;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const sendEmail = async () => {
    // Template parameters pour EmailJS
    const templateParams = {
      to_name: 'Admin Ramadan Bénin',
      from_name: formData.name,
      from_phone: formData.phone,
      from_email: formData.phone + '@client.com', // Optionnel
      product_name: product.name,
      product_price: product.price,
      quantity: formData.quantity,
      total_price: product.price * formData.quantity,
      city: formData.city,
      neighborhood: formData.neighborhood,
      delivery_address: `${formData.neighborhood}, ${formData.city}`,
      message: `Nouvelle commande de ${formData.name} pour ${formData.quantity}x ${product.name}`,
      date: new Date().toLocaleString('fr-FR', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      })
    };

    try {
      // Remplace par tes IDs EmailJS
      const response = await emailjs.send(
        'service_9dyt6r5',      // Ton Service ID (à remplacer)
        'template_vj3tbqj',     // Ton Template ID (à remplacer)
        templateParams
        // Pas besoin de repasser la clé ici, déjà initialisée
      );
      
      console.log('Email envoyé avec succès!', response);
      return true;
    } catch (error) {
      console.error('Erreur détaillée:', error);
      throw error;
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    // Toast de chargement
    const loadingToast = toast.loading('Envoi de votre commande...');
    
    try {
      // Envoyer l'email
      await sendEmail();
      
      // Toast de succès
      toast.success('✓ Commande envoyée avec succès!', {
        id: loadingToast,
        duration: 5000,
        icon: '🎉',
        style: {
          background: '#10b981',
          color: '#fff',
          padding: '16px',
          borderRadius: '8px',
          fontWeight: '500',
        },
      });
      
      // Passer à l'étape succès
      setStep('success');
    } catch (error) {
      // Toast d'erreur
      toast.error('✗ Erreur lors de l\'envoi. Veuillez réessayer.', {
        id: loadingToast,
        duration: 5000,
        style: {
          background: '#ef4444',
          color: '#fff',
          padding: '16px',
          borderRadius: '8px',
          fontWeight: '500',
        },
      });
    } finally {
      setLoading(false);
    }
  };

  const cities = ['Cotonou', 'Porto-Novo', 'Parakou', 'Abomey-Calavi', 'Bohicon', 'Natitingou', 'Lokossa', 'Ouidah', 'Autre'];

  return (
    <>
      {/* Toaster pour les notifications */}
      <Toaster 
        position="top-center"
        reverseOrder={false}
        toastOptions={{
          success: {
            duration: 4000,
            style: {
              background: '#10b981',
              color: '#fff',
            },
          },
          error: {
            duration: 4000,
            style: {
              background: '#ef4444',
              color: '#fff',
            },
          },
          loading: {
            duration: Infinity,
            style: {
              background: '#3b82f6',
              color: '#fff',
            },
          },
        }}
      />

      <div className="fixed inset-0 z-[60] overflow-y-auto" aria-labelledby="modal-title" role="dialog" aria-modal="true">
        <div className="flex items-end justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
          
          {/* Overlay */}
          <div 
            className="fixed inset-0 bg-gray-900 bg-opacity-75 transition-opacity" 
            aria-hidden="true"
            onClick={onClose}
          ></div>

          <span className="hidden sm:inline-block sm:align-middle sm:h-screen" aria-hidden="true">&#8203;</span>

          {/* Modal Panel */}
          <div className="inline-block align-bottom bg-white rounded-lg text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-lg w-full">
            
            <div className="bg-white px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
              <div className="absolute top-0 right-0 pt-4 pr-4">
                <button
                  type="button"
                  className="bg-white rounded-md text-gray-400 hover:text-gray-500 focus:outline-none"
                  onClick={onClose}
                >
                  <span className="sr-only">Fermer</span>
                  <X className="h-6 w-6" aria-hidden="true" />
                </button>
              </div>

              {step === 'form' ? (
                <div>
                  <div className="text-center sm:text-left mb-6">
                    <h3 className="text-xl leading-6 font-serif font-bold text-gray-900" id="modal-title">
                      Finaliser votre commande
                    </h3>
                    <p className="mt-2 text-sm text-gray-500">
                      Produit : <span className="font-semibold text-ramadan-green">{product.name}</span>
                    </p>
                    <p className="text-sm text-gray-500">
                      Prix : <span className="font-bold text-ramadan-gold">{product.price.toLocaleString('fr-FR')} FCFA</span>
                    </p>
                  </div>

                  <form onSubmit={handleSubmit} autoComplete="off" className="space-y-4">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-gray-700">Nom & Prénom</label>
                      <input
                        type="text"
                        name="name"
                        id="name"
                        required
                        className="mt-1 block w-full border border-gray-300 rounded-md py-2 px-3 focus:outline-none focus:border-ramadan-green focus:ring-1 focus:ring-ramadan-green bg-white text-gray-900 sm:text-sm"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Ex: Moussa Diop"
                      />
                    </div>

                    <div>
                      <label htmlFor="phone" className="block text-sm font-medium text-gray-700">Numéro WhatsApp / Téléphone</label>
                      <input
                        type="tel"
                        name="phone"
                        id="phone"
                        required
                        className="mt-1 block w-full border border-gray-300 rounded-md py-2 px-3 focus:outline-none focus:border-ramadan-green focus:ring-1 focus:ring-ramadan-green bg-white text-gray-900 sm:text-sm"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="Ex: 97 00 00 00"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="city" className="block text-sm font-medium text-gray-700">Ville</label>
                        <select
                          id="city"
                          name="city"
                          className="mt-1 block w-full border border-gray-300 rounded-md py-2 px-3 focus:outline-none focus:border-ramadan-green focus:ring-1 focus:ring-ramadan-green bg-white text-gray-900 sm:text-sm"
                          value={formData.city}
                          onChange={handleChange}
                        >
                          {cities.map(city => <option key={city} value={city}>{city}</option>)}
                        </select>
                      </div>
                      <div>
                        <label htmlFor="quantity" className="block text-sm font-medium text-gray-700">Quantité</label>
                        <input
                          type="number"
                          min="1"
                          max="20"
                          name="quantity"
                          id="quantity"
                          required
                          className="mt-1 block w-full border border-gray-300 rounded-md py-2 px-3 focus:outline-none focus:border-ramadan-green focus:ring-1 focus:ring-ramadan-green bg-white text-gray-900 sm:text-sm"
                          value={formData.quantity}
                          onChange={handleChange}
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="neighborhood" className="block text-sm font-medium text-gray-700">Quartier (Précision)</label>
                      <input
                        type="text"
                        name="neighborhood"
                        id="neighborhood"
                        required
                        className="mt-1 block w-full border border-gray-300 rounded-md py-2 px-3 focus:outline-none focus:border-ramadan-green focus:ring-1 focus:ring-ramadan-green bg-white text-gray-900 sm:text-sm"
                        value={formData.neighborhood}
                        onChange={handleChange}
                        placeholder="Ex: Zongo, près de la mosquée..."
                      />
                    </div>

                    <div className="mt-5 sm:mt-6">
                      <button
                        type="submit"
                        disabled={loading}
                        className="w-full inline-flex justify-center rounded-md border border-transparent shadow-sm px-4 py-3 bg-ramadan-green text-base font-medium text-white hover:bg-emerald-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-ramadan-green sm:text-sm disabled:opacity-70 disabled:cursor-not-allowed transition-colors"
                      >
                        {loading ? (
                          <>
                            <Loader2 className="animate-spin -ml-1 mr-2 h-5 w-5" />
                            Envoi en cours...
                          </>
                        ) : (
                          `Valider la commande (${(product.price * formData.quantity).toLocaleString('fr-FR')} FCFA)`
                        )}
                      </button>
                      <p className="mt-2 text-xs text-center text-gray-500">
                        Paiement en espèces à la livraison. Aucun frais caché.
                      </p>
                    </div>
                  </form>
                </div>
              ) : (
                <div className="text-center py-6">
                  <div className="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-green-100 mb-4">
                    <CheckCircle className="h-10 w-10 text-green-600" />
                  </div>
                  <h3 className="text-lg leading-6 font-bold text-gray-900 mb-2">
                    Merci pour votre commande !
                  </h3>
                  <p className="text-sm text-gray-500 mb-6">
                    Nous avons bien reçu votre demande pour <strong>{formData.quantity}x {product.name}</strong>.
                    <br /><br />
                    Un email de confirmation a été envoyé. Notre équipe vous contactera rapidement au <strong>{formData.phone}</strong> pour confirmer la livraison à <strong>{formData.city} - {formData.neighborhood}</strong>.
                  </p>
                  <button
                    type="button"
                    className="w-full inline-flex justify-center rounded-md border border-transparent shadow-sm px-4 py-2 bg-gray-800 text-base font-medium text-white hover:bg-gray-700 focus:outline-none sm:text-sm transition-colors"
                    onClick={onClose}
                  >
                    Fermer
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default OrderModal;