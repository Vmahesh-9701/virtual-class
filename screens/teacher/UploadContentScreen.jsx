import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView } from 'react-native';

export default function UploadContentScreen() {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');

  return (
    <ScrollView className="flex-1 bg-background px-6 py-6">
      <Text className="text-2xl font-bold text-primary mb-6">Upload Lecture Content</Text>

      <Text className="text-text font-bold mb-2">Title</Text>
      <TextInput
        className="w-full border border-primary rounded-lg px-4 py-3 mb-4"
        placeholder="Enter title"
        value={title}
        onChangeText={setTitle}
      />

      <Text className="text-text font-bold mb-2">Description</Text>
      <TextInput
        className="w-full border border-primary rounded-lg px-4 py-3 mb-4"
        placeholder="Enter description"
        value={description}
        onChangeText={setDescription}
      />

      <TouchableOpacity className="bg-primary py-4 rounded-lg mb-4">
        <Text className="text-white text-center font-bold text-lg">Select Video/Audio</Text>
      </TouchableOpacity>

      <TouchableOpacity className="bg-secondary py-4 rounded-lg">
        <Text className="text-white text-center font-bold text-lg">Upload Content</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}
