import axios from 'axios';

const API_URL = 'http://localhost:3000/api';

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

// Helper function for better error handling
const handleApiError = (error: unknown, operation: string) => {
  if (axios.isAxiosError(error)) {
    console.error(`❌ ${operation} - Status:`, error.response?.status);
    console.error(`❌ ${operation} - Response:`, error.response?.data);
    console.error(`❌ ${operation} - Message:`, error.message);
    
    // Return a more helpful error
    const errorMessage = error.response?.data?.message || error.message;
    throw new Error(`${operation}: ${errorMessage}`);
  }
  console.error(`❌ ${operation}:`, error);
  throw error;
};

// Obtener todos los productos
export const getAllProducts = async (): Promise<Product[]> => {
  try {
    const response = await axios.get(`${API_URL}/products`);
    return response.data.data;
  } catch (error) {
    handleApiError(error, 'Error al obtener productos');
    return []; // Fallback (won't reach here due to throw)
  }
};

// Obtener un producto por ID
export const getProductById = async (id: string): Promise<Product> => {
  try {
    const response = await axios.get(`${API_URL}/products/${id}`);
    return response.data.data;
  } catch (error) {
    handleApiError(error, 'Error al obtener producto');
    throw error;
  }
};

// Crear un nuevo producto (addProduct)
export const addProduct = async (product: CreateProductDTO): Promise<Product> => {
  try {
    // Debug: Log what we're sending
    console.log('📤 Enviando producto:', JSON.stringify(product, null, 2));
    
    // Validate data before sending
    if (!product.sku?.trim()) throw new Error('SKU es requerido');
    if (!product.name?.trim()) throw new Error('Nombre es requerido');
    if (!product.brand?.trim()) throw new Error('Marca es requerida');
    if (product.price <= 0) throw new Error('Precio debe ser mayor a 0');
    if (product.quantity < 0) throw new Error('Cantidad no puede ser negativa');
    
    const response = await axios.post(`${API_URL}/products`, product);
    console.log('✅ Producto creado:', response.data);
    return response.data.data;
  } catch (error) {
    handleApiError(error, 'Error al crear producto');
    throw error;
  }
};

// Alias para createProduct
export const createProduct = addProduct;

// Actualizar un producto
export const updateProduct = async (id: string, product: UpdateProductDTO): Promise<Product> => {
  try {
    console.log('📤 Actualizando producto:', id, product);
    const response = await axios.put(`${API_URL}/products/${id}`, product);
    console.log('✅ Producto actualizado:', response.data);
    return response.data.data;
  } catch (error) {
    handleApiError(error, 'Error al actualizar producto');
    throw error;
  }
};

// Eliminar un producto
export const deleteProduct = async (id: string): Promise<void> => {
  try {
    await axios.delete(`${API_URL}/products/${id}`);
    console.log('✅ Producto eliminado:', id);
  } catch (error) {
    handleApiError(error, 'Error al eliminar producto');
  }
}