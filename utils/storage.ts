import AsyncStorage from '@react-native-async-storage/async-storage';

const CACHE_KEY = 'products_cache';
const FAVORITES_KEY = 'favorites';
const CACHE_DURATION = 1 * 60 * 1000; // 1 minute

export const storage = {
  // Cache products with timestamp
  async cacheProducts(products: any[]): Promise<void> {
    try {
      const cacheData = {
        data: products,
        timestamp: Date.now()
      };
      await AsyncStorage.setItem(CACHE_KEY, JSON.stringify(cacheData));
    } catch (error) {
      console.error('Error caching products:', error);
    }
  },

  // Get cached products if not expired
  async getCachedProducts(): Promise<any[] | null> {
    try {
      const cached = await AsyncStorage.getItem(CACHE_KEY);
      if (cached) {
        const { data, timestamp } = JSON.parse(cached);
        if (Date.now() - timestamp < CACHE_DURATION) {
          return data;
        }
      }
    } catch (error) {
      console.error('Error getting cached products:', error);
    }
    return null;
  },

  // Save favorites
  async saveFavorites(favoriteIds: number[]): Promise<void> {
    try {
      await AsyncStorage.setItem(FAVORITES_KEY, JSON.stringify(favoriteIds));
    } catch (error) {
      console.error('Error saving favorites:', error);
    }
  },

  // Load favorites
  async loadFavorites(): Promise<number[]> {
    try {
      const favoritesJson = await AsyncStorage.getItem(FAVORITES_KEY);
      if (favoritesJson) {
        return JSON.parse(favoritesJson) as number[];
      }
    } catch (error) {
      console.error('Error loading favorites:', error);
    }
    return [];
  },
};