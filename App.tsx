import './global.css';
import React, { useState, useMemo, useCallback } from 'react';
import {
  View,
  FlatList,
  RefreshControl,
  Text,
  Dimensions,
  SafeAreaView,
  StatusBar,
} from 'react-native';
import { useProducts } from './hooks/useProducts';
import { ProductCard } from './components/ProductCard';
import { SearchHeader } from './components/SearchHeader';
import { FilterModal } from './components/FilterModal';
import { OfflineBanner } from './components/OfflineBanner';
import { ErrorStateProps, SortOption } from './types';
import { LoadingIndicator } from './components/LoadingIndicator';

const { width } = Dimensions.get('window');
const NUM_COLUMNS = width > 768 ? 3 : 2;


const ErrorState: React.FC<ErrorStateProps> = ({ message, onRetry }) => (
  <View className="flex-1 justify-center items-center p-8">
    <Text className="text-red-500 text-lg text-center mb-4">Error: {message}</Text>
    <View className="bg-blue-500 px-6 py-3 rounded-lg">
      <Text className="text-white font-semibold" onPress={onRetry}>Try Again</Text>
    </View>
  </View>
);

export default function App() {
  const { 
    products, 
    loading, 
    error, 
    refreshing, 
    toggleFavorite, 
    refreshProducts 
  } = useProducts();
  
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortOption, setSortOption] = useState<SortOption>('none');
  const [filterModalVisible, setFilterModalVisible] = useState(false);

  // Extract unique categories
  const categories = useMemo(() => {
    const uniqueCategories = Array.from(new Set(products.map(p => p.category)));
    return uniqueCategories.sort();
  }, [products]);

  // Filter, search, and sort products
  const filteredAndSortedProducts = useMemo(() => {
    let filtered = products.filter(product => {
      const matchesSearch = product.title.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });

    if (sortOption === 'price-asc') {
      filtered.sort((a, b) => a.price - b.price);
    } else if (sortOption === 'price-desc') {
      filtered.sort((a, b) => b.price - a.price);
    }

    return filtered;
  }, [products, searchQuery, selectedCategory, sortOption]);

  const handleFilterApply = useCallback((category: string, sort: SortOption) => {
    setSelectedCategory(category);
    setSortOption(sort);
    setFilterModalVisible(false);
  }, []);

  const renderProductItem = useCallback(({ item }: { item: any }) => (
    <ProductCard
      product={item}
      onToggleFavorite={toggleFavorite}
    />
  ), [toggleFavorite]);

  if (loading && !refreshing) {
    return (
      <SafeAreaView className="flex-1 bg-gray-50">
        <StatusBar barStyle="dark-content" />
        <LoadingIndicator />
      </SafeAreaView>
    );
  }

  if (error && filteredAndSortedProducts.length === 0) {
    return (
      <SafeAreaView className="flex-1 bg-gray-50">
        <StatusBar barStyle="dark-content" />
        <ErrorState message={error} onRetry={refreshProducts} />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      <StatusBar barStyle="dark-content" />
      
      {/* Header */}
      <View className="bg-blue-500 py-4 px-4">
        <Text className="text-white text-xl font-bold text-center">Product Catalog</Text>
      </View>

      <OfflineBanner />
      
      <SearchHeader
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onFilterPress={() => setFilterModalVisible(true)}
        resultsCount={filteredAndSortedProducts.length}
      />

      {error && filteredAndSortedProducts.length > 0 && (
        <View className="bg-yellow-100 p-3 border-b border-yellow-400">
          <Text className="text-yellow-800 text-sm text-center">{error}</Text>
        </View>
      )}

      <FlatList
        data={filteredAndSortedProducts}
        renderItem={renderProductItem}
        keyExtractor={(item) => item.id.toString()}
        numColumns={NUM_COLUMNS}
        contentContainerStyle={{ padding: 6 }}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={refreshProducts}
            colors={['#3b82f6']}
          />
        }
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View className="flex-1 justify-center items-center p-8">
            <Text className="text-gray-500 text-lg text-center">
              No products found matching your criteria.
            </Text>
          </View>
        }
      />

      <FilterModal
        visible={filterModalVisible}
        categories={categories}
        selectedCategory={selectedCategory}
        sortOption={sortOption}
        onApply={handleFilterApply}
        onClose={() => setFilterModalVisible(false)}
      />
    </SafeAreaView>
  );
}