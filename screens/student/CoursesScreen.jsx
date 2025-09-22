import React from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';

const courses = [
  { id: 1, title: 'AI Basics', progress: 0.7 },
  { id: 2, title: 'VLSI Design', progress: 0.3 },
  { id: 3, title: 'Renewable Energy', progress: 0.5 },
];

export default function CoursesScreen({ navigation }) {
  return (
    <ScrollView className="flex-1 bg-background px-6 py-6">
      <Text className="text-2xl font-bold text-primary mb-6">My Courses</Text>

      {courses.map((course) => (
        <TouchableOpacity
          key={course.id}
          className="bg-card p-4 rounded-lg mb-4"
          onPress={() => navigation.navigate('Classroom', { courseId: course.id })}
        >
          <Text className="text-text font-bold text-lg mb-2">{course.title}</Text>
          <View className="w-full bg-primary/20 h-3 rounded-full">
            <View
              className="bg-primary h-3 rounded-full"
              style={{ width: `${course.progress * 100}%` }}
            />
          </View>
        </TouchableOpacity>
      ))}

      <TouchableOpacity className="bg-primary py-4 rounded-lg mt-6">
        <Text className="text-white text-center font-bold text-lg">Join New Course</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}
