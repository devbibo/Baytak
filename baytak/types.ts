export interface Product {
  id: string;
  name: string;
  description: string;
  fullDescription: string;
  price: number;
  category: Category;
  rating: number;
  reviews: number;
  image: string;
  images: string[];
  isNew?: boolean;
  isBestSeller?: boolean;
  specifications: Record<string, string>;
}

export enum Category {
  POTS = 'Pots',
  PANS = 'Pans',
  CUTLERY = 'Cutlery',
  SETS = 'Cookware Sets',
  ACCESSORIES = 'Accessories'
}

export interface CartItem extends Product {
  quantity: number;
}

export interface User {
  name: string;
  email: string;
}

export enum OrderStatus {
  PENDING = 'Pending',
  SHIPPED = 'Shipped',
  DELIVERED = 'Delivered',
  CANCELLED = 'Cancelled'
}

export interface Order {
  id: string;
  customerName: string;
  date: string;
  total: number;
  status: OrderStatus;
  items: CartItem[];
}