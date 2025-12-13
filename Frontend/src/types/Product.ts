export interface Product {
  _id?: string;
  sku: string;
  name: string;
  brand: string;
  description: string;
  price: number;
  category: string;
  quantity: number;
  isActive: boolean;
  imageUrl?: string;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface CreateProductDTO {
  sku: string;
  name: string;
  brand: string;
  description: string;
  price: number;
  category: string;
  quantity: number;
  isActive: boolean;
  imageUrl?: string;
}

export interface UpdateProductDTO {
  sku?: string;
  name?: string;
  brand?: string;
  description?: string;
  price?: number;
  category?: string;
  quantity?: number;
  isActive?: boolean;
  imageUrl?: string;
}
