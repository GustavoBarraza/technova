import axios from "axios";
import { Product } from "../types/Product";

const API_URL = "http://localhost:3000/api/products";

export async function getProducts(): Promise<Product[]> {
  const res = await axios.get(API_URL);
  return res.data;
}

export async function postProduct(product: Product): Promise<Product> {
  const res = await axios.post(API_URL, product);
  return res.data;
}

export async function updateProduct(id: string, product: Partial<Product>): Promise<Product> {
  const res = await axios.put(`${API_URL}/${id}`, product);
  return res.data;
}

export async function deleteProduct(id: string): Promise<void> {
  await axios.delete(`${API_URL}/${id}`);
}
