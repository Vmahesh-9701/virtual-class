import React from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';

export default function DashboardScreen() {
  const role = 'Student'; // make dynamic later

  return (
    <ScrollView className="flex-1 bg-background px-6 py-6">
      <Text className="text-2xl font-bold text-primary mb-6">
        Welcome, {role}
      </Text>

      {role === 'Student' ? (
        <>
          <TouchableOpacity className="bg-card p-4 rounded-lg mb-4">
            <Text className="text-text font-bold text-lg">Join Class</Text>
          </TouchableOpacity>
          <TouchableOpacity className="bg-card p-4 rounded-lg mb-4">
            <Text className="text-text font-bold text-lg">My Courses</Text>
          </TouchableOpacity>
          <TouchableOpacity className="bg-card p-4 rounded-lg mb-4">
            <Text className="text-text font-bold text-lg">Assignments</Text>
          </TouchableOpacity>
        </>
      ) : (
        <>
          <TouchableOpacity className="bg-card p-4 rounded-lg mb-4">
            <Text className="text-text font-bold text-lg">Start Lecture</Text>
          </TouchableOpacity>
          <TouchableOpacity className="bg-card p-4 rounded-lg mb-4">
            <Text className="text-text font-bold text-lg">Create Course</Text>
          </TouchableOpacity>
          <TouchableOpacity className="bg-card p-4 rounded-lg mb-4">
            <Text className="text-text font-bold text-lg">Upload Content</Text>
          </TouchableOpacity>
        </>
      )}
    </ScrollView>
  );
}
