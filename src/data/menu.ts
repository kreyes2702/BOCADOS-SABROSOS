import { MenuItem, Promotion, Testimonial, FAQItem, GalleryItem } from '../types';

export const MENU_ITEMS: MenuItem[] = [
  // SALADOS
  {
    id: 'emp-carne',
    name: 'Empanadillas de Carne Artesanales',
    category: 'salados',
    description: 'Empanadillas doradas y crujientes rellenas de jugosa carne molida sazonada con especias de la casa.',
    price: 1.50,
    image: 'https://images.unsplash.com/photo-1626700051175-6818013e1d4f?auto=format&fit=crop&w=600&q=80',
    popular: true,
    badge: 'Más Vendido 🌟',
    rating: 4.9,
    prepTime: '8 min',
    ingredients: ['Carne vacuna fresca', 'Masa artesanal', 'Cebolla', 'Pimientos', 'Especias secretas'],
    calories: 220
  },
  {
    id: 'emp-pollo',
    name: 'Empanadillas de Pollo & Queso',
    category: 'salados',
    description: 'Tierna pechuga de pollo desmechada con suave queso derretido en fina masa hojaldrada.',
    price: 1.50,
    image: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?auto=format&fit=crop&w=600&q=80',
    popular: true,
    badge: 'Favorito Familiar ❤️',
    rating: 4.8,
    prepTime: '8 min',
    ingredients: ['Pollo desmechado', 'Queso mozzarella', 'Masa hojaldrada'],
    calories: 210
  },
  {
    id: 'deditos-queso',
    name: 'Deditos de Queso (Tequeños)',
    category: 'salados',
    description: 'Palitos crocantes dorados a la perfección con generoso corazón de queso blanco derretido.',
    price: 1.25,
    image: 'https://images.unsplash.com/photo-1541592106381-b31e9677c0e5?auto=format&fit=crop&w=600&q=80',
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
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=600&q=80',
    popular: true,
    badge: 'Receta Ancestral 🐟',
    rating: 4.9,
    prepTime: '10 min',
    ingredients: ['Plátano verde', 'Pasta de maní artesanal', 'Pescado fresco', 'Cilantro'],
    calories: 250
  },
  {
    id: 'pancitos-sal',
    name: 'Pancitos de Sal Calientitos (Portio/6)',
    category: 'salados',
    description: 'Suaves y esponjosos panecillos salados horneados con mantequilla artesanal y un toque de ajonjolí.',
    price: 2.00,
    image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=600&q=80',
    popular: false,
    badge: 'Recién Horneado 🥖',
    rating: 4.7,
    prepTime: '5 min',
    ingredients: ['Harina de trigo premium', 'Mantequilla', 'Sal marina', 'Sésamo'],
    calories: 180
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
    ingredients: ['Harina', 'Aron de vainilla natural', 'Manjar de leche', 'Glaseado dulce'],
    calories: 240
  },
  {
    id: 'emp-dulce-guayaba',
    name: 'Empanadillas Dulces Guayaba & Queso',
    category: 'dulces',
    description: 'Fina masa azucarada rellena con dulce artesanal de guayaba y suave queso crema.',
    price: 1.50,
    image: 'https://images.unsplash.com/photo-1587314168485-3236d6710814?auto=format&fit=crop&w=600&q=80',
    popular: true,
    badge: 'Delicia Tropical 🌺',
    rating: 4.8,
    prepTime: '6 min',
    ingredients: ['Pasta de guayaba natural', 'Queso crema', 'Toque de canela'],
    calories: 215
  },
  {
    id: 'mini-donas-chocolate',
    name: 'Mini Donas Glaseadas de Chocolate',
    category: 'dulces',
    description: 'Suaves mini donas artesanales bañadas en chocolate cobertura y chispas de colores.',
    price: 2.50,
    image: 'https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?auto=format&fit=crop&w=600&q=80',
    popular: false,
    badge: 'Para Niños 🍩',
    rating: 4.9,
    prepTime: '4 min',
    ingredients: ['Masa esponjosa', 'Cacao puro 60%', 'Chispas de colores'],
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
    id: 'jugo-naranjilla',
    name: 'Jugo Natural de Naranjilla / Maracuyá',
    category: 'bebidas',
    description: 'Refrescante jugo cítrico artesanal preparado al instante, súper refrescante.',
    price: 1.50,
    image: 'https://images.unsplash.com/photo-1613478223719-2ab802602423?auto=format&fit=crop&w=600&q=80',
    popular: true,
    badge: 'Refrescante 🍊',
    rating: 4.8,
    prepTime: '3 min',
    ingredients: ['Naranjilla / Maracuyá', 'Hielo', 'Toque de lima'],
    calories: 105
  },
  {
    id: 'gaseosas',
    name: 'Gaseosa Helada 500ml',
    category: 'bebidas',
    description: 'Tus sodas favoritas servidas bien frías en botella o vaso con hielo y rodaja de limón.',
    price: 1.25,
    image: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&w=600&q=80',
    popular: false,
    badge: 'Fría 🧊',
    rating: 4.6,
    prepTime: '1 min',
    ingredients: ['Gaseosa a elección', 'Hielo'],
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
    description: 'Incluye 4 Empanadillas artesanales (Carne o Pollo) + 6 Deditos de queso derretido + 2 Pancitos dulces + 1 Litro de Jugo Natural a elección.',
    originalPrice: 12.00,
    discountPrice: 8.99,
    discountPercent: 25,
    badge: '🔥 Súper Oferta 25% OFF',
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=700&q=80',
    itemsIncluded: ['4 Empanadillas', '6 Deditos de queso', '2 Pancitos dulces', '1L Jugo natural']
  },
  {
    id: 'promo-pareja',
    title: 'Dúo Sabroso',
    subtitle: 'Ideales para tardes de antojo o trabajo',
    description: '2 Empanadillas de carne + 4 Deditos de queso + 2 Jugos naturales helados de mora o naranjilla.',
    originalPrice: 6.50,
    discountPrice: 4.99,
    discountPercent: 23,
    badge: '⭐ Mas Pedido',
    image: 'https://images.unsplash.com/photo-1561758033-d89a9ad46330?auto=format&fit=crop&w=700&q=80',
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
    image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=700&q=80',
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
    comment: 'Los corviches de plátano verde con maní son auténticos, crujientes por fuera y suavitos por dentro. Además el pedido por WhatsApp llega en menos de 20 minutos.',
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
    comment: 'Los pancitos dulces recién salidos del horno con un café pasado son la mejor recarga de energía durante las tardes de estudio. ¡Súper recomendado!',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80',
    date: 'Hace 5 días',
    favoriteDish: 'Pancitos Dulces Glaseados'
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
    imageUrl: 'https://images.unsplash.com/photo-1626700051175-6818013e1d4f?auto=format&fit=crop&w=800&q=80',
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
    imageUrl: 'https://images.unsplash.com/photo-1541592106381-b31e9677c0e5?auto=format&fit=crop&w=800&q=80',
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
    title: 'Jugos Naturales Helados',
    category: 'bocadillos',
    imageUrl: 'https://images.unsplash.com/photo-1553530666-ba11a7da3888?auto=format&fit=crop&w=800&q=80',
    caption: 'Frutas seleccionadas licuadas al instante.'
  }
];
