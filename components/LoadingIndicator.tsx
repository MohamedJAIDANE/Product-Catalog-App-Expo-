import React from 'react';
import { View, Text, ActivityIndicator } from 'react-native';

export const LoadingIndicator: React.FC = () => (
  <View className="flex-1 justify-center items-center p-8">
    <ActivityIndicator size="large" color="#3b82f6" />
    <Text className="text-gray-600 mt-4 text-lg">Loading products...</Text>
  </View>
);