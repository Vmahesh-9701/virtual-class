import React from 'react';
import { TouchableOpacity, Text } from 'react-native';

export default function Button({ title, onPress, className }) {
  return (
    <TouchableOpacity
      className={`bg-primary py-3 px-4 rounded-lg items-center justify-center ${className}`}
      onPress={onPress}
    >
      <Text className="text-white font-bold text-lg">{title}</Text>
    </TouchableOpacity>
  );
}
