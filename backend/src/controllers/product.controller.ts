import { Request, Response } from 'express';
import productStore, { CreateProductDTO, UpdateProductDTO, IProduct } from '../models/Products';

// Obtener todos los productos con filtros opcionales
export const getAllProducts = async (req: Request, res: Response): Promise<void> => {
  try {
    const { category, brand, isActive } = req.query;
    
    // Construir filtros dinámicamente
    const filters: any = {};
    
    if (category) {
      filters.category = { $regex: category as string, $options: 'i' };
    }
    
    if (brand) {
      filters.brand = { $regex: brand as string, $options: 'i' };
    }
    
    if (isActive !== undefined) {
      filters.isActive = isActive === 'true';
    }

    const products = await productStore.find(filters).sort({ createdAt: -1 });
    res.status(200).json({ success: true, data: products });
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Error desconocido';
    res.status(500).json({ success: false, error: errorMessage });
  }
};

// Obtener un producto por ID
export const getProductById = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const product = await productStore.findById(id);
    
    if (!product) {
      res.status(404).json({ success: false, message: 'Producto no encontrado' });
      return;
    }
    
    res.status(200).json({ success: true, data: product });
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Error desconocido';
    res.status(500).json({ success: false, error: errorMessage });
  }
};

// Crear un nuevo producto
export const createProduct = async (req: Request, res: Response): Promise<void> => {
  try {
    const productData: CreateProductDTO = req.body;
    
    // Validar que el SKU sea único
    const existingProduct = await productStore.findOne({ sku: productData.sku });
    if (existingProduct) {
      res.status(400).json({ 
        success: false, 
        error: `El SKU ${productData.sku} ya existe. Por favor, use un SKU único.` 
      });
      return;
    }

    const newProduct = await productStore.create(productData);
    res.status(201).json({ success: true, data: newProduct });
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Error desconocido';
    res.status(400).json({ success: false, error: errorMessage });
  }
};

// Actualizar un producto
export const updateProduct = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const updateData: UpdateProductDTO = req.body;
    
    const product = await productStore.findByIdAndUpdate(id, updateData, {
      new: true,
      runValidators: true,
    });
    
    if (!product) {
      res.status(404).json({ success: false, message: 'Producto no encontrado' });
      return;
    }
    
    res.status(200).json({ success: true, data: product });
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Error desconocido';
    res.status(400).json({ success: false, error: errorMessage });
  }
};

// Eliminar un producto
export const deleteProduct = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const deletedProduct = await productStore.deleteOne({ _id: id });
    
    if (!deletedProduct.deletedCount) {
      res.status(404).json({ success: false, message: 'Producto no encontrado' });
      return;
    }
    
    res.status(200).json({ success: true, message: 'Producto eliminado exitosamente' });
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Error desconocido';
    res.status(400).json({ success: false, error: errorMessage });
  }
};