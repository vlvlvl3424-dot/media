export interface Category {
  id: string;
  name: string;
  color: string; // Tailwind color class or hex
}

export interface MediaItem {
  id: string;
  title: string;
  categoryIds: string[]; // Supports multiple categories
  watchDate: string; // YYYY-MM-DD
  rating: number; // 1 to 5
  episode?: string; // e.g., "12화 (완결)", "시즌 2 4화"
  status: 'completed' | 'watching' | 'planned';
  review: string;
  imageUrl?: string;
  createdAt: number;
}

export type ViewMode = 'calendar' | 'weekly' | 'list' | 'categories';
