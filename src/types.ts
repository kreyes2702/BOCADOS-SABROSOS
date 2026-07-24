export type ProductCategory = 'todos' | 'salados' | 'dulces' | 'bebidas';

export interface MenuItem {
  id: string;
  name: string;
  category: 'salados' | 'dulces' | 'bebidas';
  description: string;
  price: number;
  image: string;
  popular?: boolean;
  badge?: string;
  rating: number;
  prepTime?: string;
  ingredients?: string[];
  calories?: number;
}

export interface CartItem {
  menuItem: MenuItem;
  quantity: number;
  notes?: string;
}

export interface Promotion {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  originalPrice: number;
  discountPrice: number;
  discountPercent: number;
  badge: string;
  image: string;
  itemsIncluded: string[];
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  comment: string;
  rating: number;
  avatar: string;
  date: string;
  favoriteDish: string;
}

export interface FAQItem {
  question: string;
  answer: string;
  category: 'pedidos' | 'envios' | 'ingredientes' | 'eventos';
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'bocadillos' | 'ambiente' | 'clientes' | 'cocina';
  imageUrl: string;
  caption: string;
}

export interface OrderFormData {
  fullName: string;
  phone: string;
  email: string;
  address: string;
  deliveryMethod: 'domicilio' | 'retiro';
  paymentMethod: 'efectivo' | 'transferencia' | 'tarjeta';
  notes: string;
}
