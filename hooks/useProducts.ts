import { useState, useEffect, useCallback } from 'react';
import { Product } from '../types';
import { api } from '../services/api';
import { storage } from '../utils/storage';
import { useFavorites } from './useFavorites';
import { useNetwork } from './useNetwork';

export const useProducts = () => {
  const { isFavorite, toggleFavorite } = useFavorites();
  const { isOffline } = useNetwork();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [refreshing, setRefreshing] = useState(false);

  // Fetch products
  const fetchProducts = useCallback(async (isRefresh: boolean = false) => {
    if (isRefresh) {
      setRefreshing(true);
    }

    try {
      setError(null);
      
      // Try to get cached data first if offline
      if (isOffline) {
        const cachedProducts = await storage.getCachedProducts();
        if (cachedProducts) {
          const productsWithFavorites = cachedProducts.map((product: Product) => ({
            ...product,
            isFavorite: isFavorite(product.id)
          }));
          setProducts(productsWithFavorites);
          return;
        } else {
          throw new Error('No cached data available');
        }
      }

      // Fetch from API
      const allProducts = await api.getProducts();
      
      // Cache the products
      await storage.cacheProducts(allProducts);

      const productsWithFavorites = allProducts.map(product => ({
        ...product,
        isFavorite: isFavorite(product.id)
      }));

      setProducts(productsWithFavorites);
      
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'An error occurred';
      setError(errorMessage);
      
      // If online and error, try to show cached data
      if (!isOffline) {
        const cachedProducts = await storage.getCachedProducts();
        if (cachedProducts) {
          const productsWithFavorites = cachedProducts.map((product: Product) => ({
            ...product,
            isFavorite: isFavorite(product.id)
          }));
          setProducts(productsWithFavorites);
          setError('Using cached data - ' + errorMessage);
        }
      }
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [isFavorite, isOffline]);

  // Refresh products
  const refreshProducts = useCallback(() => {
    fetchProducts(true);
  }, [fetchProducts]);

  // Initial load
  useEffect(() => {
    fetchProducts(false);
  }, [fetchProducts]);

  return {
    products,
    loading,
    error,
    refreshing,
    toggleFavorite,
    refreshProducts,
  };
};