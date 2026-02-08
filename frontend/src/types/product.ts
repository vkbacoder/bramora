export interface Product {
  id: number;
  name: string;
  description?: string;
  price: number;
  image_url?: string;
  category?: string;
  rating?: number;
}

export interface ProductCreate {
  name: string;
  description?: string;
  price: number;
  image_url?: string;
  category?: string;
}
