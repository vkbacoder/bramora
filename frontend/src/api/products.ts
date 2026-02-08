import apiClient from './apiClient';
import { Product, ProductCreate } from '../types/product';

export const getProducts = () => {
  return apiClient.get<Product[]>('/products/');
};

export const getProduct = (id: number) => {
  return apiClient.get<Product>(`/products/${id}`);
};

export const createProduct = (data: ProductCreate) => {
  return apiClient.post<Product>('/products/', data);
};
