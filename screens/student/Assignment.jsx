import React from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';

const assignments = [
  { id: 1, title: 'AI Basics - Quiz', due: '2025-09-25', completed: false },
  { id: 2, title: 'VLSI Design - Assignment', due: '2025-09-28', completed: true },
];

export default function AssignmentsScreen() {
  return (
    <ScrollView className="flex-1 bg-background px-6 py-6">
      <Text className="text-2xl font-bold text-primary mb-6">Assignments & Quizzes</Text>

      {assignments.map((item) => (
        <View
          key={item.id}
          className={`bg-card p-4 rounded-lg mb-4 ${item.completed ? 'opacity-50' : ''}`}
        >
          <Text className="text-text font-bold text-lg mb-2">{item.title}</Text>
          <Text className="text-text mb-2">Due: {item.due}</Text>

          {!item.completed && (
            <TouchableOpacity className="bg-primary py-2 rounded-lg mt-2">
              <Text className="text-white text-center font-bold">Submit</Text>
            </TouchableOpacity>
          )}
          {item.completed && (
            <Text className="text-success font-bold mt-2">Submitted</Text>
          )}
        </View>
      ))}
    </ScrollView>
  );
}
