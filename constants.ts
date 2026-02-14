import { Product } from './types';

export const PRODUCTS: Product[] = [
{
  id: 'art-mural-ramadan-bois-acrylique',
  name: 'Art Mural Islamique Ramadan Kareem – Bois & Acrylique',
  shortDescription: 'Décoration murale islamique en bois et acrylique pour sublimer votre intérieur pendant le Ramadan et l’Aïd.',
  fullDescription: 'Apportez une touche spirituelle et élégante à votre maison avec cet art mural islamique Ramadan Kareem en bois et acrylique. Son design raffiné avec calligraphie et motifs décoratifs en fait une pièce idéale pour le salon, le coin prière ou l’entrée. Léger, résistant et facile à installer, il transforme instantanément votre espace pour les périodes de Ramadan et de l’Aïd.',
  price: 12000,
  imageUrl: 'https://s.alicdn.com/@sc04/kf/Hf24af20f20964f7db4cf76f9bec92990k.png?avif=close&webp=close',
  gallery: [
    'https://s.alicdn.com/@sc04/kf/Hcf88effb0b87467aa9bf63ddaf68dbbe2.png?avif=close&webp=close',
    'https://s.alicdn.com/@sc04/kf/H1210bec0ff444156afcd5070cf278d75T.jpg?avif=close&webp=close',
],
  benefits: [
    'Design islamique élégant Ramadan Kareem',
    'Matériaux combinés bois + acrylique durable',
    'Décoration murale légère et facile à poser',
    'Parfait pour salon, entrée ou coin prière',
    'Idée cadeau idéale pour Ramadan et Aïd'
  ],
  targetAudience: 'Familles musulmanes, amateurs de décoration islamique et organisateurs d’événements Ramadan / Aïd.'
},
{
  id: 'decor-table-ramadan-eid',
  name: 'Décoration de Table Ramadan & Eid Mubarak – Bois & Acrylique',
  shortDescription: 'Décoration de table islamique en bois et acrylique pour embellir vos repas de Ramadan et fêtes de l’Aïd.',
  fullDescription: 'Ajoutez une touche élégante et spirituelle à votre table avec cette décoration Ramadan & Eid Mubarak en bois et acrylique. Parfaite pour les tables d’Iftar, réceptions et célébrations de l’Aïd, cette pièce décorative combine design islamique et finitions modernes. Stable, légère et réutilisable, elle met en valeur votre espace de réception et crée une ambiance festive.',
  price: 7000,
  imageUrl: 'https://s.alicdn.com/@sc04/kf/H7b5e3d86a4bc4ed786aa23d1d8cbe123u.jpg?avif=close&webp=close',
  gallery: [
    'https://s.alicdn.com/@sc04/kf/H1f362217e712440ca9ecd206508db1aa3.jpg?avif=close&webp=close',
    'https://s.alicdn.com/@sc04/kf/H9417eeac605d40ce8636b4370107828c0.jpg?avif=close&webp=close',
    'https://s.alicdn.com/@sc04/kf/H486ad15af0804c7890a9dc69884a1794g.jpg?avif=close&webp=close'
  ],
  benefits: [
    'Design Ramadan & Eid Mubarak élégant',
    'Matériaux bois + acrylique durables',
    'Parfait pour décoration de table d’Iftar',
    'Stable et facile à installer',
    'Réutilisable chaque année',
    'Excellente idée de cadeau Eid'
  ],
  targetAudience: 'Familles musulmanes, hôtes de réceptions Ramadan, organisateurs d’événements et cadeaux de l’Aïd.'
},
{
  id: 'encensoir-croissant-metal',
  name: 'Encensoir Métal Croissant Noir & Or',
  shortDescription: 'Encensoir décoratif en métal noir et or, style croissant, idéal pour l’aromathérapie et le coin prière.',
  fullDescription: 'Cet encensoir en métal noir et or au design croissant apporte une touche élégante et spirituelle à votre intérieur. Conçu pour brûler encens, bakhoor ou résines parfumées, il est parfait pour créer une ambiance apaisante dans le salon, le coin prière ou lors des moments religieux. Compact et décoratif, il peut aussi servir d’ornement oriental raffiné.',
  price: 7000,
  imageUrl: 'https://s.alicdn.com/@sc04/kf/Hd1dc7cfdcd3446358d9e158e7c0dc9a5V.jpg?avif=close&webp=close',
  gallery: [
    'https://s.alicdn.com/@sc04/kf/H6c07b9f94ecf4c48ad73247e83bdcef8Z.jpg?avif=close&webp=close',
    'https://s.alicdn.com/@sc04/kf/H548eb94a7b2e4c09b1156d3f5f36ddb74.jpg?avif=close&webp=close',
    'https://s.alicdn.com/@sc04/kf/H442a1fd4ceab48a7b39bc30fe84e6082r.jpg?avif=close&webp=close'
  ],
  benefits: [
    'Métal résistant avec finition noir et or élégante',
    'Design croissant décoratif style Moyen-Orient',
    'Adapté pour encens, bakhoor et résines parfumées',
    'Format compact facile à transporter',
    'Parfait pour aromathérapie et ambiance spirituelle'
  ],
  targetAudience: 'Idéal pour les amateurs de parfums d’intérieur, les familles musulmanes et la décoration de salon ou d’espace religieux.'
}
];

export const CONTACT_INFO = {
  whatsapp: '+2290143757982',
  phone: '+229 01 43 75 79 82',
  email: 'contact@ramadanbenin.com',
  address: 'Cotonou, Bénin'
};

export const REVIEWS = [
  {
    id: 1,
    productId: 'encensoir-ramadan-eid',
    author: "Fatoumata B.",
    location: "Cotonou",
    text: "L’encensoir est magnifique, très bon rendu avec la fumée d’encens. Il apporte une vraie ambiance spirituelle à la maison.",
    rating: 5
  },
  {
    id: 2,
    productId: 'encensoir-ramadan-eid',
    author: "Ibrahim S.",
    location: "Porto-Novo",
    text: "Très belle finition et facile à utiliser. Parfait pour parfumer la pièce pendant les prières du Ramadan.",
    rating: 5
  },
  {
    id: 3,
    productId: 'encensoir-ramadan-eid',
    author: "Aïcha K.",
    location: "Parakou",
    text: "Design élégant et bonne résistance à la chaleur. L’odeur se diffuse bien dans toute la pièce.",
    rating: 5
  },
  {
    id: 4,
    productId: 'encensoir-ramadan-eid',
    author: "Moussa D.",
    location: "Abomey-Calavi",
    text: "Produit conforme aux images, très décoratif et pratique. Bon rapport qualité-prix.",
    rating: 4
  },
  {
    id: 5,
    productId: 'encensoir-croissant-metal',
    author: "Karim L.",
    location: "Cotonou",
    text: "L’encensoir noir et or est vraiment élégant. Il parfume bien la pièce et fait une belle décoration orientale.",
    rating: 5
  },
  {
    id: 6,
    productId: 'encensoir-croissant-metal',
    author: "Oumar T.",
    location: "Bohicon",
    text: "Petit format mais très pratique. Parfait pour le bakhoor pendant le Ramadan. Bonne finition métal.",
    rating: 5
  }
];