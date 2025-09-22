import React from 'react';
import { View, Text } from 'react-native';

export default function Card({ title, children, className }) {
  return (
    <View className={`bg-card p-4 rounded-lg mb-4 ${className}`}>
      <Text className="text-text font-bold text-lg mb-2">{title}</Text>
      {children}
    </View>
  );
}
