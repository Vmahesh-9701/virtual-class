import React from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';

export default function ClassroomScreen({ route }) {
  const { courseId } = route.params;

  return (
    <View className="flex-1 bg-background px-4 py-6">
      <Text className="text-2xl font-bold text-primary mb-4">
        Classroom - Course {courseId}
      </Text>

      {/* Video/Audio Player Placeholder */}
      <View className="w-full h-64 bg-card rounded-lg justify-center items-center mb-4">
        <Text className="text-text">Video/Audio Player</Text>
      </View>

      {/* Chat/Q&A Panel */}
      <View className="flex-1 bg-card rounded-lg p-4 mb-4">
        <Text className="text-text font-bold mb-2">Live Chat / Q&A</Text>
        <ScrollView className="flex-1">
          {/* Example chat */}
          <Text className="mb-1 text-text">Student1: Hello!</Text>
          <Text className="mb-1 text-text">Teacher: Welcome to class!</Text>
        </ScrollView>
      </View>

      {/* Action Buttons */}
      <View className="flex-row justify-between">
        <TouchableOpacity className="bg-primary py-3 px-4 rounded-lg flex-1 mr-2">
          <Text className="text-white text-center font-bold">Raise Hand</Text>
        </TouchableOpacity>

        <TouchableOpacity className="bg-primary py-3 px-4 rounded-lg flex-1 ml-2">
          <Text className="text-white text-center font-bold">Submit Question</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
