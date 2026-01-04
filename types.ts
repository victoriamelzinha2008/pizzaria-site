
export type Category = 'Tradicionais' | 'Especiais' | 'Doces' | 'Bebidas';
export type ViewState = 'home' | 'menu' | 'about' | 'admin';

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: Category;
  image: string;
  available: boolean;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface Order {
  id: string;
  customerName: string;
  items: CartItem[];
  total: number;
  status: 'Pendente' | 'Preparando' | 'Enviado' | 'Finalizado';
  timestamp: number;
  address: string;
  payment: string;
}

export interface PizzeriaInfo {
  name: string;
  phone: string;
  address: string;
  hours: string;
  instagram: string;
}
