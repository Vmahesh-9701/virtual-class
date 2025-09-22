import React from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';

export default function TeacherDashboardScreen({ navigation }) {
  return (
    <ScrollView className="flex-1 bg-background px-6 py-6">
      <Text className="text-3xl font-bold text-primary mb-6">Welcome, Teacher</Text>

      {/* Quick Action Cards */}
      <TouchableOpacity
        className="bg-card p-6 rounded-lg mb-4"
        onPress={() => navigation.navigate('CreateCourse')}
      >
        <Text className="text-text font-bold text-lg">Create Course</Text>
      </TouchableOpacity>

      <TouchableOpacity
        className="bg-card p-6 rounded-lg mb-4"
        onPress={() => navigation.navigate('UploadContent')}
      >
        <Text className="text-text font-bold text-lg">Upload Content</Text>
      </TouchableOpacity>

      <TouchableOpacity
        className="bg-card p-6 rounded-lg mb-4"
        onPress={() => navigation.navigate('StartLecture')}
      >
        <Text className="text-text font-bold text-lg">Start Live Lecture</Text>
      </TouchableOpacity>

      <TouchableOpacity
        className="bg-card p-6 rounded-lg mb-4"
        onPress={() => alert('Student Management Placeholder')}
      >
        <Text className="text-text font-bold text-lg">Student Management</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}
