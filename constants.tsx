
import { Product, PizzeriaInfo } from './types';

export const PIZZERIA_INFO: PizzeriaInfo = {
  name: "L'Artigiano Pizzaria",
  phone: "5511999999999",
  address: "Alameda das Estrelas, 888 - Jardins, São Paulo",
  hours: "Terça a Domingo: 18h às 23:45h",
  instagram: "@lartigiano_premium"
};

export const INITIAL_PRODUCTS: Product[] = [
  // Tradicionais
  {
    id: '1',
    name: 'Margherita Royale',
    description: 'Molho de tomate San Marzano DOP, muçarela de búfala fior di latte, manjericão fresco e azeite extravirgem.',
    price: 58.00,
    category: 'Tradicionais',
    image: 'https://images.unsplash.com/photo-1574071318508-1cdbad80ad38?auto=format&fit=crop&w=1200&q=80',
    available: true
  },
  {
    id: '2',
    name: 'Calabrese Artigianale',
    description: 'Calabresa artesanal defumada em lenha de macieira, cebolas roxas marinadas e orégano fresco.',
    price: 52.00,
    category: 'Tradicionais',
    image: 'https://images.unsplash.com/photo-1534308983496-4fabb1a015ee?auto=format&fit=crop&w=1200&q=80',
    available: true
  },
  {
    id: '3',
    name: 'Quatro Formaggi DOC',
    description: 'Gorgonzola Dolce, Parmigiano Reggiano 24 meses, Emental e Muçarela Premium.',
    price: 64.00,
    category: 'Tradicionais',
    image: 'https://images.unsplash.com/photo-1573821663912-569904385c18?auto=format&fit=crop&w=1200&q=80',
    available: true
  },
  // Especiais
  {
    id: '4',
    name: 'Trufas Negras & Cogumelos',
    description: 'Pasta de trufas negras italianas, mix de cogumelos frescos salteados e queijo brie derretido.',
    price: 89.00,
    category: 'Especiais',
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=1200&q=80',
    available: true
  },
  {
    id: '5',
    name: 'Parma e Stracciatella',
    description: 'Presunto de Parma fatiado na hora, stracciatella cremosa, raspas de limão siciliano e mel silvestre.',
    price: 82.00,
    category: 'Especiais',
    image: 'https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?auto=format&fit=crop&w=1200&q=80',
    available: true
  },
  {
    id: '6',
    name: 'Pesto e Pistache',
    description: 'Pesto de manjericão genovês, muçarela de búfala, pistaches tostados e tomates confitados.',
    price: 76.00,
    category: 'Especiais',
    image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=1200&q=80',
    available: true
  },
  {
    id: '12',
    name: 'Pepperoni Honey',
    description: 'Pepperoni premium crocante, muçarela e um toque final de mel picante artesanal.',
    price: 68.00,
    category: 'Especiais',
    image: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?auto=format&fit=crop&w=1200&q=80',
    available: true
  },
  {
    id: '13',
    name: 'Zucchine & Ricotta',
    description: 'Abobrinhas grelhadas no azeite, ricota cremosa temperada e raspas de limão siciliano.',
    price: 62.00,
    category: 'Especiais',
    image: 'https://images.unsplash.com/photo-1511689660979-10d2b1aada49?auto=format&fit=crop&w=1200&q=80',
    available: true
  },
  // Doces
  {
    id: '7',
    name: 'Nutella & Berries',
    description: 'Base crocante com Nutella original, mix de frutas vermelhas frescas e pó de ouro comestível.',
    price: 54.00,
    category: 'Doces',
    image: 'https://images.unsplash.com/photo-1590947132387-155cc02f3212?auto=format&fit=crop&w=1200&q=80',
    available: true
  },
  {
    id: '8',
    name: 'Banoffee Pizza',
    description: 'Doce de leite argentino, fatias de banana, canela e chantilly levemente batido.',
    price: 49.00,
    category: 'Doces',
    image: 'https://images.unsplash.com/photo-1617343253961-002f4317857d?auto=format&fit=crop&w=1200&q=80',
    available: true
  },
  // Bebidas
  {
    id: '9',
    name: 'Vinho Reserva L\'Artigiano',
    description: 'Cabernet Sauvignon encorpado, safra selecionada (750ml).',
    price: 125.00,
    category: 'Bebidas',
    image: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=1200&q=80',
    available: true
  },
  {
    id: '10',
    name: 'Cerveja Artesanal IPA',
    description: 'IPA local com notas cítricas, ideal para pizzas condimentadas (500ml).',
    price: 28.00,
    category: 'Bebidas',
    image: 'https://images.unsplash.com/photo-1535958636474-b021ee887b13?auto=format&fit=crop&w=1200&q=80',
    available: true
  }
];
