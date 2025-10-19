import React from 'react';
import { View, Text } from 'react-native';
import { useNetwork } from '../hooks/useNetwork';

export const OfflineBanner: React.FC = () => {
  const { isOffline } = useNetwork();

  if (!isOffline) return null;

  return (
    <View className="bg-yellow-500 py-3 px-4">
      <Text className="text-white text-center text-sm font-medium">
         You are offline. Showing cached data.
      </Text>
    </View>
  );
};