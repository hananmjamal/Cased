export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  category: 'iPhone' | 'Samsung' | 'Pixel' | 'Accessories';
  tag?: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: number;
}

export interface Category {
  id: string;
  title: string;
  image: string;
  linkText: string;
}