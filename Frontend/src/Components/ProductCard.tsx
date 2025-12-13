import React from "react";
import type { Product } from "../types/Product";
import  { Button } from "../Components/UI/Button";

interface ProductCardProps {
  product: Product;
  onEdit: () => void;
  onDelete: () => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onEdit, onDelete }) => {
  return (
    <div className="border p-4 rounded-xl shadow flex flex-col gap-2">
      <img src={product.imageUrl} alt={product.name} className="h-32 object-cover rounded" />
      <h3 className="font-bold">{product.name}</h3>
      <p>Marca: {product.brand}</p>
      <p>Categoría: {product.category}</p>
      <p>Precio: ${product.price}</p>
      <p>Stock: {product.quantity}</p>
      <p>{product.isActive ? "Activo" : "Inactivo"}</p>
      <div className="flex gap-2">
        <Button variant="primary" onClick={onEdit}>Editar</Button>
        <Button variant="secondary" onClick={onDelete}>Eliminar</Button>
      </div>
    </div>
  );
};
