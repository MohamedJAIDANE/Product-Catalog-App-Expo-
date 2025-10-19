export interface Product {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
  rating: {
    rate: number;
    count: number;
  };
  isFavorite: boolean;
}


export type SortOption = 'price-asc' | 'price-desc' | 'none';

export interface FilterState {
  category: string;
  sort: SortOption;
  searchQuery: string;
}

export interface FilterModalProps {
  visible: boolean;
  categories: string[];
  selectedCategory: string;
  sortOption: SortOption;
  onApply: (category: string, sort: SortOption) => void;
  onClose: () => void;
}

export interface ProductCardProps {
  product: Product;
  onToggleFavorite: (productId: number) => void;
}




export interface SearchHeaderProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  onFilterPress: () => void;
  resultsCount: number;
}


export interface ErrorStateProps {
  message: string;
  onRetry: () => void;
}
