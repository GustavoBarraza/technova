import React from 'react';
import { Button } from './Button';
import Badge from './Badge';

interface CardProps {
  title: string;
  sku: string;
  brand: string;
  description: string;
  price: number;
  quantity: number;
  imageUrl?: string;
  isActive: boolean;
  category: string;
  onEdit: () => void;
  onDelete: () => void;
}

export const Card: React.FC<CardProps> = ({
  title,
  sku,
  brand,
  description,
  price,
  quantity,
  imageUrl,
  isActive,
  category,
  onEdit,
  onDelete
}) => {
  return (
    <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden w-full max-w-[320px] flex flex-col">
      {/* Imagen */}
      <div className="w-full h-48 bg-gray-100 dark:bg-gray-800 flex items-center justify-center overflow-hidden">
        {imageUrl ? (
          <img
            src={imageUrl}
            alt={title}
            className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
          />
        ) : (
          <div className="text-gray-400 text-sm">Sin imagen</div>
        )}
      </div>

      {/* Contenido */}
      <div className="flex flex-col flex-grow p-5 space-y-2">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 line-clamp-1">
            {title}
          </h3>
          <Badge
            text={isActive ? 'Activo' : 'Inactivo'}
            variant={isActive ? 'success' : 'danger'}
          />
        </div>

        <p className="text-sm text-gray-500 dark:text-gray-400">
          <span className="font-medium text-gray-700 dark:text-gray-300">Marca:</span> {brand}
        </p>
        <p className="text-sm text-gray-500 dark:text-gray-400">
          <span className="font-medium text-gray-700 dark:text-gray-300">Categoría:</span> {category}
        </p>

        <p className="text-sm text-gray-500 dark:text-gray-400 line-clamp-2 mt-2">
          {description || 'Sin descripción'}
        </p>

        <div className="mt-3 flex justify-between items-center">
          <div>
            <p className="text-lg font-bold text-blue-600 dark:text-blue-400">${price.toFixed(2)}</p>
            <p className="text-xs text-gray-500">Stock: {quantity}</p>
          </div>
          <p className="text-xs text-gray-400">SKU: {sku}</p>
        </div>
      </div>

      {/* Botones */}
      <div className="flex justify-between items-center border-t border-gray-200 dark:border-gray-800 p-4 mt-auto bg-gray-50 dark:bg-gray-950">
        <Button
          variant="secondary"
          onClick={onEdit}
          className="text-sm px-3 py-2"
        >
          Editar
        </Button>
        <Button
          variant="danger"
          onClick={onDelete}
          className="text-sm px-3 py-2"
        >
          Eliminar
        </Button>
      </div>
    </div>
  );
};
