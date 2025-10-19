import React from 'react';
import { View, TextInput, TouchableOpacity, Text } from 'react-native';
import { SearchHeaderProps } from 'types';


export const SearchHeader: React.FC<SearchHeaderProps> = ({
  searchQuery,
  onSearchChange,
  onFilterPress,
  resultsCount,
}) => {
  return (
    <View className="bg-white p-4 border-b border-gray-200">
      <View className="flex-row items-center mb-2">
        <TextInput
          className="flex-1 h-12 border border-gray-300 rounded-lg px-4 mr-3 text-base"
          placeholder="Search products..."
          value={searchQuery}
          onChangeText={onSearchChange}
          returnKeyType="search"
        />
        <TouchableOpacity 
          className="bg-blue-500 px-4 py-3 rounded-lg"
          onPress={onFilterPress}
        >
          <Text className="text-white font-semibold">Filter</Text>
        </TouchableOpacity>
      </View>
      <Text className="text-gray-600 text-sm">
        {resultsCount} product{resultsCount !== 1 ? 's' : ''} found
      </Text>
    </View>
  );
};