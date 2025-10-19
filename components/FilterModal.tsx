import React, { useState, useEffect } from 'react';
import {
  Modal,
  View,
  Text,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import { SortOption , FilterModalProps } from '../types';

export const FilterModal: React.FC<FilterModalProps> = ({
  visible,
  categories,
  selectedCategory,
  sortOption,
  onApply,
  onClose,
}) => {
  const [currentCategory, setCurrentCategory] = useState(selectedCategory);
  const [currentSort, setCurrentSort] = useState<SortOption>(sortOption);

  useEffect(() => {
    if (visible) {
      setCurrentCategory(selectedCategory);
      setCurrentSort(sortOption);
    }
  }, [visible, selectedCategory, sortOption]);

  const handleApply = () => {
    onApply(currentCategory, currentSort);
  };

  const handleReset = () => {
    setCurrentCategory('all');
    setCurrentSort('none');
  };

  return (
    <Modal
      visible={visible}
      animationType="slide"
      presentationStyle="pageSheet"
    >
      <View className="flex-1 bg-white">
        <View className="flex-row justify-between items-center p-4 border-b border-gray-200">
          <Text className="text-lg font-bold">Filters & Sorting</Text>
          <TouchableOpacity onPress={onClose}>
            <Text className="text-xl text-gray-600">✕</Text>
          </TouchableOpacity>
        </View>

        <ScrollView className="flex-1 p-4">
          <View className="mb-6">
            <Text className="text-base font-semibold mb-3 text-gray-800">Category</Text>
            <TouchableOpacity
              className={`p-3 rounded-lg mb-2 ${currentCategory === 'all' ? 'bg-blue-500' : 'bg-gray-100'}`}
              onPress={() => setCurrentCategory('all')}
            >
              <Text className={`${currentCategory === 'all' ? 'text-white font-semibold' : 'text-gray-800'}`}>
                All Categories
              </Text>
            </TouchableOpacity>
            {categories.map(category => (
              <TouchableOpacity
                key={category}
                className={`p-3 rounded-lg mb-2 ${currentCategory === category ? 'bg-blue-500' : 'bg-gray-100'}`}
                onPress={() => setCurrentCategory(category)}
              >
                <Text className={`${currentCategory === category ? 'text-white font-semibold' : 'text-gray-800'}`}>
                  {category}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          <View className="mb-6">
            <Text className="text-base font-semibold mb-3 text-gray-800">Sort By</Text>
            <TouchableOpacity
              className={`p-3 rounded-lg mb-2 ${currentSort === 'none' ? 'bg-blue-500' : 'bg-gray-100'}`}
              onPress={() => setCurrentSort('none')}
            >
              <Text className={`${currentSort === 'none' ? 'text-white font-semibold' : 'text-gray-800'}`}>
                None
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              className={`p-3 rounded-lg mb-2 ${currentSort === 'price-asc' ? 'bg-blue-500' : 'bg-gray-100'}`}
              onPress={() => setCurrentSort('price-asc')}
            >
              <Text className={`${currentSort === 'price-asc' ? 'text-white font-semibold' : 'text-gray-800'}`}>
                Price: Low to High
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              className={`p-3 rounded-lg mb-2 ${currentSort === 'price-desc' ? 'bg-blue-500' : 'bg-gray-100'}`}
              onPress={() => setCurrentSort('price-desc')}
            >
              <Text className={`${currentSort === 'price-desc' ? 'text-white font-semibold' : 'text-gray-800'}`}>
                Price: High to Low
              </Text>
            </TouchableOpacity>
          </View>
        </ScrollView>

        <View className="flex-row p-4 border-t border-gray-200">
          <TouchableOpacity 
            className="flex-1 p-4 bg-gray-100 rounded-lg mr-2"
            onPress={handleReset}
          >
            <Text className="text-gray-600 font-semibold text-center">Reset</Text>
          </TouchableOpacity>
          <TouchableOpacity 
            className="flex-2 p-4 bg-blue-500 rounded-lg ml-2"
            onPress={handleApply}
          >
            <Text className="text-white font-semibold text-center">Apply Filters</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
};