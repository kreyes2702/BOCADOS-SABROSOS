import { MenuItem, Promotion, Testimonial, FAQItem, GalleryItem } from '../types';
import empanadaCarneImg from '../assets/images/empanada_carne_1784909133283.jpg';
import empanadaQuesoImg from '../assets/images/empanada_queso_1784909212303.jpg';
import deditosQuesoImg from '../assets/images/deditos_queso_tequenos_1784909146655.jpg';
import corvicheImg from '../assets/images/corviche_platano_pescado_1784909158671.jpg';
import empanadaPinaImg from '../assets/images/empanada_pina_1784909171171.jpg';
import miniDonasImg from '../assets/images/mini_donas_glaseadas_1784909183082.jpg';
import jugoNaranjaImg from '../assets/images/jugo_naranja_fresco_1784909193825.jpg';
import promoComboFamiliarImg from '../assets/images/promo_combo_familiar_1784909478147.jpg';
import promoDuoSabrosoImg from '../assets/images/promo_duo_sabroso_1784909491416.jpg';
import promoDesayunoImg from '../assets/images/promo_desayuno_merienda_1784909502434.jpg';
import gaseosa500mlImg from '../assets/images/gaseosas_ecuador_500ml_1784909654822.jpg';
import panEnroladoImg from '../assets/images/panes_enrolados_mantecados_1784909915795.jpg';

export const MENU_ITEMS: MenuItem[] = [
  // SALADOS
  {
    id: 'emp-carne',
    name: 'Empanadillas de Carne Artesanales',
    category: 'salados',
    description: 'Empanadillas doradas y crujientes rellenas de jugosa carne molida sazonada con especias de la casa.',
    price: 1.50,
    image: empanadaCarneImg,
    popular: true,
    badge: 'Más Vendido 🌟',
    rating: 4.9,
    prepTime: '8 min',
    ingredients: ['Carne vacuna fresca', 'Masa artesanal', 'Cebolla', 'Pimientos', 'Especias secretas'],
    calories: 220
  },
  {
    id: 'emp-queso',
    name: 'Empanadillas de Queso',
    category: 'salados',
    description: 'Doradas y crujientes empanadillas rellenas con abundante queso blanco artesanal derretido.',
    price: 1.50,
    image: empanadaQuesoImg,
    popular: true,
    badge: 'Favorito Familiar ❤️',
    rating: 4.8,
    prepTime: '8 min',
    ingredients: ['Queso blanco derretible', 'Masa artesanal hojaldrada', 'Toque de mantequilla'],
    calories: 210
  },
  {
    id: 'deditos-queso',
    name: 'Deditos de Queso (Tequeños)',
    category: 'salados',
    description: 'Palitos crocantes dorados a la perfección con generoso corazón de queso blanco derretido.',
    price: 1.25,
    image: deditosQuesoImg,
    popular: true,
    badge: 'Clásico Infaltable 🧀',
    rating: 5.0,
    prepTime: '5 min',
    ingredients: ['Queso blanco derretible', 'Masa crocante de trigo', 'Mantequilla especial'],
    calories: 190
  },
  {
    id: 'corviches-pescado',
    name: 'Corviches de Plátano & Pescado',
    category: 'salados',
    description: 'Tradicionales corviches de plátano verde rallado condimentado con maní, rebozado y relleno de pescado fresco.',
    price: 1.75,
    image: corvicheImg,
    popular: true,
    badge: 'Receta Ancestral 🐟',
    rating: 4.9,
    prepTime: '10 min',
    ingredients: ['Plátano verde', 'Pasta de maní artesanal', 'Pescado fresco', 'Cilantro'],
    calories: 250
  },
  {
    id: 'pancitos-sal',
    name: 'Pancitos de Sal (Porción/6)',
    category: 'salados',
    description: 'Tradicionales panes enrolados y mantecados recién horneados, suaves, doraditos y con rico sabor a mantequilla.',
    price: 2.00,
    image: panEnroladoImg,
    popular: false,
    badge: 'Recién Horneado 🥖',
    rating: 4.8,
    prepTime: '5 min',
    ingredients: ['Harina de trigo premium', 'Mantequilla artesanal', 'Toque de manteca tradicional', 'Sal marina'],
    calories: 195
  },

  // DULCES
  {
    id: 'pancitos-dulces',
    name: 'Pancitos Dulces Glaseados (Portio/6)',
    category: 'dulces',
    description: 'Bollitos dulces horneados rellenos de suave crema pastelera o manjar blanco con glaseado brillante.',
    price: 2.25,
    image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=600&q=80',
    popular: true,
    badge: 'Sabor Cautivador 🍯',
    rating: 4.9,
    prepTime: '5 min',
    ingredients: ['Harina', 'Aroma de vainilla natural', 'Manjar de leche', 'Glaseado dulce'],
    calories: 240
  },
  {
    id: 'emp-dulce-pina',
    name: 'Empanadillas Dulces de Piña',
    category: 'dulces',
    description: 'Fina masa crocante rellena de mermelada artesanal de piña dulce, espolvoreada con azúcar fina.',
    price: 1.50,
    image: empanadaPinaImg,
    popular: true,
    badge: 'Delicia Tropical 🍍',
    rating: 4.8,
    prepTime: '6 min',
    ingredients: ['Mermelada artesanal de piña', 'Masa hojaldrada', 'Toque de azúcar'],
    calories: 215
  },
  {
    id: 'mini-donas-glaseadas',
    name: 'Mini Donas Glaseadas',
    category: 'dulces',
    description: 'Suaves y esponjosas mini donas artesanales bañadas en glaseado colorido con chispas de dulce.',
    price: 2.50,
    image: miniDonasImg,
    popular: false,
    badge: 'Favorito Dulce 🍩',
    rating: 4.9,
    prepTime: '4 min',
    ingredients: ['Masa esponjosa', 'Glaseado artesanal', 'Chispas de colores'],
    calories: 260
  },

  // BEBIDAS
  {
    id: 'jugo-mora',
    name: 'Jugo Natural de Mora Fresca',
    category: 'bebidas',
    description: 'Jugo 100% natural helado hecho con moras silvestres recién licuadas con toque de menta.',
    price: 1.50,
    image: 'https://images.unsplash.com/photo-1553530666-ba11a7da3888?auto=format&fit=crop&w=600&q=80',
    popular: true,
    badge: '100% Fruta 🍇',
    rating: 4.9,
    prepTime: '3 min',
    ingredients: ['Mora pura', 'Agua purificada', 'Hielo artesanal', 'Endulzante natural'],
    calories: 110
  },
  {
    id: 'jugo-naranja',
    name: 'Jugo Natural de Naranja',
    category: 'bebidas',
    description: 'Refrescante jugo 100% natural de naranjas frescas recién exprimidas con hielo.',
    price: 1.50,
    image: jugoNaranjaImg,
    popular: true,
    badge: '100% Cítrico 🍊',
    rating: 4.8,
    prepTime: '3 min',
    ingredients: ['Naranjas frescas seleccionadas', 'Hielo artesanal'],
    calories: 105
  },
  {
    id: 'gaseosas',
    name: 'Gaseosa Helada 500ml',
    category: 'bebidas',
    description: 'Tus gaseosas favoritas bien frías de 500ml (Coca-Cola, Fanta, Sprite, Pepsi) servidas con hielo.',
    price: 1.25,
    image: gaseosa500mlImg,
    popular: false,
    badge: 'Fría 🧊',
    rating: 4.6,
    prepTime: '1 min',
    ingredients: ['Coca-Cola, Fanta, Sprite o Pepsi 500ml', 'Hielo artesanal'],
    calories: 140
  },
  {
    id: 'cafe-pasado',
    name: 'Café Pasado de Pasión / Capuchino',
    category: 'bebidas',
    description: 'Aromático café artesanal de grano seleccionado de altura, recién pasado con vapor suave.',
    price: 1.50,
    image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=600&q=80',
    popular: true,
    badge: 'Aroma Intenso ☕',
    rating: 5.0,
    prepTime: '4 min',
    ingredients: ['Grano de café arábica 100%', 'Agua de vertiente'],
    calories: 15
  }
];

export const PROMOTIONS: Promotion[] = [
  {
    id: 'promo-combo-familiar',
    title: 'Combo Familiar "Gran Bocado"',
    subtitle: 'La combinación perfecta para compartir en familia',
    description: 'Incluye 4 Empanadillas artesanales (Carne o Queso) + 6 Deditos de queso derretido + 2 Pancitos dulces + 1 Litro de Jugo Natural a elección.',
    originalPrice: 12.00,
    discountPrice: 8.99,
    discountPercent: 25,
    badge: '🔥 Súper Oferta 25% OFF',
    image: promoComboFamiliarImg,
    itemsIncluded: ['4 Empanadillas', '6 Deditos de queso', '2 Pancitos dulces', '1L Jugo natural']
  },
  {
    id: 'promo-pareja',
    title: 'Dúo Sabroso',
    subtitle: 'Ideales para tardes de antojo o trabajo',
    description: '2 Empanadillas de carne + 4 Deditos de queso + 2 Jugos naturales helados de naranja o mora.',
    originalPrice: 6.50,
    discountPrice: 4.99,
    discountPercent: 23,
    badge: '⭐ Mas Pedido',
    image: promoDuoSabrosoImg,
    itemsIncluded: ['2 Empanadillas', '4 Deditos de queso', '2 Jugos naturales']
  },
  {
    id: 'promo-desayuno',
    title: 'Desayuno o Merienda Feliz',
    subtitle: 'Comienza o termina el día con el mejor sabor',
    description: 'Portio de 6 Pancitos dulces o salados recién horneados + 1 Café pasado aromático o Capuchino especial.',
    originalPrice: 3.75,
    discountPrice: 2.99,
    discountPercent: 20,
    badge: '🥐 Promo del Día',
    image: promoDesayunoImg,
    itemsIncluded: ['6 Pancitos calientes', '1 Café especial']
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'test-1',
    name: 'Carolina Mendoza',
    role: 'Mamá & Cliente Frecuente',
    comment: '¡A mis hijos les encantan los deditos de queso con bigotito! El ambiente es hermoso, todo súper limpio y las empanadillas tienen una sazón casera inigualable.',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80',
    date: 'Hace 2 días',
    favoriteDish: 'Deditos de queso'
  },
  {
    id: 'test-2',
    name: 'Roberto Gómez',
    role: 'Vecino del Barrio',
    comment: 'Los corviches de plátano verde con maní y pescado son auténticos, crujientes por fuera y suavitos por dentro. Además el pedido por WhatsApp llega volando.',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
    date: 'Hace 1 semana',
    favoriteDish: 'Corviche de Plátano'
  },
  {
    id: 'test-3',
    name: 'Valeria & Familia',
    role: 'Clientes de Fin de Semana',
    comment: 'Pedimos el Combo Familiar para el cumpleaños de mi sobrino y fue todo un éxito. La atención del equipo es encantadora y la calidad es 100% garantizada.',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80',
    date: 'Hace 3 días',
    favoriteDish: 'Combo Familiar Gran Bocado'
  },
  {
    id: 'test-4',
    name: 'Santiago Andrade',
    role: 'Estudiante Universitario',
    comment: 'Las empanadillas de piña con un vaso de jugo de naranja heladito son la mejor recarga de energía durante las tardes. ¡Súper recomendado!',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80',
    date: 'Hace 5 días',
    favoriteDish: 'Empanadillas de Piña'
  }
];

export const FAQ_ITEMS: FAQItem[] = [
  {
    question: '¿Cuál es el horario de atención de Bocados Sabrosos?',
    answer: 'Atendemos de Lunes a Domingo de 8:00 AM a 9:30 PM de forma continua. ¡Siempre hay bocadillos recién horneados y fritos al instante!',
    category: 'pedidos'
  },
  {
    question: '¿Hacen entregas a domicilio y cuál es el alcance?',
    answer: 'Sí, realizamos envíos directos a todo el sector urbano en un radio de hasta 8 km. Puedes realizar tu pedido fácilmente desde el carrito de nuestra web o enviándonos un mensaje directo a WhatsApp.',
    category: 'envios'
  },
  {
    question: '¿Los bocadillos se preparan al momento de pedir?',
    answer: '¡Absolutamente! Mantenemos nuestras masas frescas y cada empanadilla, dedito de queso y corviche se fríe u hornea al instante de tu orden para garantizar máxima crocancia y temperatura.',
    category: 'ingredientes'
  },
  {
    question: '¿Atienden pedidos para eventos familiares o corporativos?',
    answer: '¡Por supuesto! Contamos con bandejas especiales de bocaditos variados para fiestas, reuniones y eventos empresariales. Recomendamos solicitar pedidos grandes con 24 horas de anticipación.',
    category: 'eventos'
  },
  {
    question: '¿Qué métodos de pago aceptan?',
    answer: 'Aceptamos dinero en efectivo al momento de la entrega, transferencias bancarias directas y pagos con tarjeta de crédito/débito.',
    category: 'pedidos'
  }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'Empanadillas Recién Fritas',
    category: 'bocadillos',
    imageUrl: empanadaCarneImg,
    caption: 'Masa dorada y crujiente elaborada todas las mañanas.'
  },
  {
    id: 'gal-2',
    title: 'Nuestras Instalaciones Familiares',
    category: 'ambiente',
    imageUrl: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80',
    caption: 'Espacios cómodos, alegres y llenos de color para compartir.'
  },
  {
    id: 'gal-3',
    title: 'Deditos con Queso Estirado',
    category: 'bocadillos',
    imageUrl: deditosQuesoImg,
    caption: 'Sabor inolvidable que se derrite en tu boca.'
  },
  {
    id: 'gal-4',
    title: 'Cocina & Preparación Artesanal',
    category: 'cocina',
    imageUrl: 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=800&q=80',
    caption: 'Ingredientes 100% frescos de productores locales.'
  },
  {
    id: 'gal-5',
    title: 'Clientes Felices Disfrutando',
    category: 'clientes',
    imageUrl: 'https://images.unsplash.com/photo-1543007630-9710e4a00a20?auto=format&fit=crop&w=800&q=80',
    caption: 'Momentos inolvidables con pequeños bocados y grandes sonrisas.'
  },
  {
    id: 'gal-6',
    title: 'Jugo Natural de Naranja Helado',
    category: 'bocadillos',
    imageUrl: jugoNaranjaImg,
    caption: 'Naranjas seleccionadas recién exprimidas al instante.'
  }
];

