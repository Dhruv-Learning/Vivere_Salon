export type Product = {
  id: string;
  name: string;
  description: string;
  price: number;
  imageUrl: string;
  imageHint: string;
  type?: 'product' | 'service' | 'generic';
  tags?: string[];
};

export type Service = {
  id: string;
  name: string;
  description: string;
  price: number;
  duration: number; // in minutes
};

export type CartItem = {
  product: Product;
  quantity: number;
};
