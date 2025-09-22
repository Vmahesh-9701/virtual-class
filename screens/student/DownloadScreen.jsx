import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import Card from '../components/Card';

const downloadedLectures = [
  { id: 1, title: 'AI Basics - Lecture 1', status: 'Completed' },
  { id: 2, title: 'VLSI Design - Lecture 2', status: 'In Progress' },
  { id: 3, title: 'Renewable Energy - Lecture 1', status: 'Completed' },
];

export default function DownloadsScreen() {
  const [downloads, setDownloads] = useState(downloadedLectures);

  const deleteLecture = (id) => {
    setDownloads(downloads.filter((item) => item.id !== id));
  };

  return (
    <ScrollView className="flex-1 bg-background px-6 py-6">
      <Text className="text-2xl font-bold text-primary mb-6">My Downloads</Text>

      {downloads.map((lecture) => (
        <Card key={lecture.id} title={lecture.title}>
          <Text className="text-text mb-2">Status: {lecture.status}</Text>

          <TouchableOpacity
            className="bg-primary py-2 rounded-lg w-full"
            onPress={() => deleteLecture(lecture.id)}
          >
            <Text className="text-white text-center font-bold">Delete</Text>
          </TouchableOpacity>
        </Card>
      ))}

      {downloads.length === 0 && (
        <Text className="text-text text-center mt-10">No downloads available.</Text>
      )}
    </ScrollView>
  );
}
