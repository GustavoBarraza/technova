import React from 'react';
import clsx from 'clsx';

type BadgeVariant = 'primary' | 'secondary' | 'warning' | 'success' | 'danger' | 'info';

interface BadgeProps {
  text: string;
  variant?: BadgeVariant;
}

const variantStyles: Record<BadgeVariant, string> = {
  primary: 'bg-blue-100 text-blue-700',
  secondary: 'bg-gray-100 text-gray-700',
  warning: 'bg-yellow-100 text-yellow-700',
  success: 'bg-green-100 text-green-700',
  danger: 'bg-red-100 text-red-700',
  info: 'bg-sky-100 text-sky-700', // 💙 nuevo estilo para "info"
};


const Badge: React.FC<BadgeProps> = ({ text, variant = 'primary' }) => (
  <span
    className={clsx(
      'px-3 py-1 rounded-full text-xs font-medium',
      variantStyles[variant as BadgeVariant] // ✅ asegura el tipo correcto
    )}
  >
    {text}
  </span>
);

export default Badge;
