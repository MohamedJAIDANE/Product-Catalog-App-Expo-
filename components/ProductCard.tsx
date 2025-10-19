import React from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { AntDesign } from '@expo/vector-icons';
import { ProductCardProps } from '../types';

const { width } = Dimensions.get('window');
const CARD_WIDTH = (width - 48) / 2;


export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onToggleFavorite,
}) => {
  const handleFavoritePress = () => {
    onToggleFavorite(product.id);
  };

  const renderStars = (rating: number) => {
    const stars = [];
    const rounded = Math.round(rating);
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <AntDesign
          key={i}
          name={"star"}
          size={12}
          color={i <= rounded ? "#FFD700" : "#CCCCCC"}
        />
      );
    }
    return stars;
  };

  return (
    <View className="bg-white rounded-xl p-3 m-1.5 shadow-sm border border-gray-100" style={{ width: CARD_WIDTH }}>
      <View className="relative items-center mb-2">
        <Image 
          source={{ uri: product.image }} 
          className="w-full h-32" 
          resizeMode="contain" 
        />
        <TouchableOpacity
          className="absolute top-1 right-1 bg-white/90 rounded-full p-1"
          onPress={handleFavoritePress}
        >
          <AntDesign
            name={"heart"}
            size={16}
            color={product.isFavorite ? "#EF4444" : "#9CA3AF"}
          />
        </TouchableOpacity>
      </View>

      <View className="flex-1">
        <Text className="text-sm font-semibold text-gray-800 mb-1" numberOfLines={2}>
          {product.title}
        </Text>
        <Text className="text-xs text-gray-500 capitalize mb-1" numberOfLines={1}>
          {product.category}
        </Text>
        <Text className="text-base font-bold text-blue-600 mb-2">
          ${product.price.toFixed(2)}
        </Text>
        
        <View className="flex-row items-center">
          <View className="flex-row mr-1">
            {renderStars(product.rating.rate)}
          </View>
          <Text className="text-xs text-gray-500">({product.rating.count})</Text>
        </View>
      </View>
    </View>
  );
};