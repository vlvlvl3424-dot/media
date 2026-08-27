import React from 'react';
import { Category } from '../types';

interface CategoryBadgeProps {
  categoryId: string;
  categories: Category[];
  size?: 'sm' | 'md';
}

export const CategoryBadge: React.FC<CategoryBadgeProps> = ({ categoryId, categories, size = 'sm' }) => {
  const category = categories.find((c) => c.id === categoryId);
  if (!category) return null;

  const sizeClasses = size === 'sm' ? 'text-xs px-2 py-0.5' : 'text-sm px-3 py-1';

  return (
    <span
      className={`inline-flex items-center font-medium rounded-full border shadow-sm ${category.color} ${sizeClasses}`}
    >
      {category.name}
    </span>
  );
};
