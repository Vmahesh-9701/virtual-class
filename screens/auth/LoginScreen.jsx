import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity } from 'react-native';

export default function LoginScreen({ navigation }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  return (
    <View className="flex-1 justify-center items-center bg-background px-6">
      <Text className="text-3xl font-bold mb-10 text-primary">Rural Class</Text>

      <TextInput
        className="w-full border border-primary rounded-lg px-4 py-3 mb-5"
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
      />

      <TextInput
        className="w-full border border-primary rounded-lg px-4 py-3 mb-5"
        placeholder="Password"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />

      <TouchableOpacity
        className="bg-primary w-full py-4 rounded-lg"
        onPress={() => navigation.replace('Dashboard')}
      >
        <Text className="text-white text-center font-bold text-lg">Login</Text>
      </TouchableOpacity>
    </View>
  );
}
