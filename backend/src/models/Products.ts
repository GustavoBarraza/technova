import mongoose, { Schema, Model } from 'mongoose';

export interface IProduct {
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

const ProductSchema = new Schema<IProduct>(
  {
    sku: { 
      type: String, 
      required: true, 
      unique: true,
      trim: true,
      uppercase: true
    },
    name: { type: String, required: true },
    brand: { type: String, required: true },
    description: { type: String, required: true },
    price: { type: Number, required: true, min: 0 },
    category: { type: String, required: true },
    quantity: { type: Number, required: true, default: 0, min: 0 },
    isActive: { type: Boolean, default: true },
    imageUrl: { type: String },
  },
  {
    timestamps: true,
  }
);

const productStore: Model<IProduct> = 
  mongoose.models.Product || mongoose.model<IProduct>('Product', ProductSchema);

export default productStore;
export { productStore };