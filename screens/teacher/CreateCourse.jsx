import React, { useState } from 'react';
import { View, Text, TextInput, ScrollView, TouchableOpacity } from 'react-native';

export default function CreateCourseScreen() {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('');

  return (
    <ScrollView className="flex-1 bg-background px-6 py-6">
      <Text className="text-2xl font-bold text-primary mb-6">Create New Course</Text>

      <Text className="text-text font-bold mb-2">Course Title</Text>
      <TextInput
        className="w-full border border-primary rounded-lg px-4 py-3 mb-4"
        placeholder="Enter course title"
        value={title}
        onChangeText={setTitle}
      />

      <Text className="text-text font-bold mb-2">Description</Text>
      <TextInput
        className="w-full border border-primary rounded-lg px-4 py-3 mb-4"
        placeholder="Enter course description"
        value={description}
        onChangeText={setDescription}
      />

      <Text className="text-text font-bold mb-2">Category</Text>
      <TextInput
        className="w-full border border-primary rounded-lg px-4 py-3 mb-6"
        placeholder="e.g., AI, VLSI"
        value={category}
        onChangeText={setCategory}
      />

      <TouchableOpacity className="bg-primary py-4 rounded-lg">
        <Text className="text-white text-center font-bold text-lg">Create Course</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}
