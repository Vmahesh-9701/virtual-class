import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

// Screens
import TeacherDashboardScreen from '../screens/teacher/TeacherDashboardScreen';
import CreateCourseScreen from '../screens/teacher/CreateCourseScreen';
import UploadContentScreen from '../screens/teacher/UploadContentScreen';
import StartLectureScreen from '../screens/teacher/StartLectureScreen';
import StudentManagementScreen from '../screens/teacher/StudentManagementScreen';

const Stack = createNativeStackNavigator();

export default function TeacherStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Dashboard" component={TeacherDashboardScreen} />
      <Stack.Screen name="CreateCourse" component={CreateCourseScreen} />
      <Stack.Screen name="UploadContent" component={UploadContentScreen} />
      <Stack.Screen name="StartLecture" component={StartLectureScreen} />
      <Stack.Screen name="StudentManagement" component={StudentManagementScreen} />
    </Stack.Navigator>
  );
}
