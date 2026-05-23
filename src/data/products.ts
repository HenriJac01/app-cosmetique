import type { Product } from '../types';

export const products: Product[] = [
  {
    id: 'serum',
    name: 'Sérum Éclat Suprême',
    price: '58 €',
    description: 'Un soin concentré pour réveiller l’éclat naturel de la peau.',
    image: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=400&q=70',
  },
  {
    id: 'crème',
    name: 'Crème Lumière Velours',
    price: '44 €',
    description: 'Hydratation légère et toucher soyeux pour une peau satinée.',
    image: 'https://images.unsplash.com/photo-1596755389378-c31d21fd1273?auto=format&fit=crop&w=400&q=70',
  },
  {
    id: 'masque',
    name: 'Masque Pureté Minérale',
    price: '39 €',
    description: 'Un masque sensoriel pour lisser et purifier en profondeur.',
    image: 'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&w=400&q=70',
  },
];