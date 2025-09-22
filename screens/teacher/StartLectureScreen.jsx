import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';

export default function StartLectureScreen() {
  return (
    <View className="flex-1 bg-background px-6 py-6 justify-center items-center">
      <Text className="text-2xl font-bold text-primary mb-6">Start Live Lecture</Text>

      <View className="w-full h-64 bg-card rounded-lg justify-center items-center mb-6">
        <Text className="text-text">Live Video/Audio Placeholder</Text>
      </View>

      <TouchableOpacity className="bg-primary py-4 rounded-lg w-full mb-4">
        <Text className="text-white text-center font-bold text-lg">Start Lecture</Text>
      </TouchableOpacity>

      <TouchableOpacity className="bg-secondary py-4 rounded-lg w-full">
        <Text className="text-white text-center font-bold text-lg">End Lecture</Text>
      </TouchableOpacity>
    </View>
  );
}
