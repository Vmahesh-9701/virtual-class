import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity } from 'react-native';

export default function SignupScreen({ navigation }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('Student'); // default role

  return (
    <View className="flex-1 justify-center items-center bg-background px-6">
      <Text className="text-3xl font-bold mb-10 text-primary">Sign Up</Text>

      <TextInput
        className="w-full border border-primary rounded-lg px-4 py-3 mb-4"
        placeholder="Full Name"
        value={name}
        onChangeText={setName}
      />

      <TextInput
        className="w-full border border-primary rounded-lg px-4 py-3 mb-4"
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
      />

      <TextInput
        className="w-full border border-primary rounded-lg px-4 py-3 mb-4"
        placeholder="Password"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />

      <View className="flex-row w-full justify-between mb-6">
        <TouchableOpacity
          className={`flex-1 py-3 mr-2 rounded-lg items-center ${
            role === 'Student' ? 'bg-primary' : 'bg-card'
          }`}
          onPress={() => setRole('Student')}
        >
          <Text
            className={`font-bold ${
              role === 'Student' ? 'text-white' : 'text-text'
            }`}
          >
            Student
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          className={`flex-1 py-3 ml-2 rounded-lg items-center ${
            role === 'Teacher' ? 'bg-primary' : 'bg-card'
          }`}
          onPress={() => setRole('Teacher')}
        >
          <Text
            className={`font-bold ${
              role === 'Teacher' ? 'text-white' : 'text-text'
            }`}
          >
            Teacher
          </Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity
        className="bg-primary w-full py-4 rounded-lg mb-4"
        onPress={() => {
          // Handle signup logic here
          navigation.replace('Dashboard');
        }}
      >
        <Text className="text-white text-center font-bold text-lg">Sign Up</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => navigation.navigate('Login')}>
        <Text className="text-primary font-bold">Already have an account? Login</Text>
      </TouchableOpacity>
    </View>
  );
}
