import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

// Screens
import StudentDashboardScreen from '../screens/student/StudentDashboardScreen';
import CoursesScreen from '../screens/student/CoursesScreen';
import ClassroomScreen from '../screens/student/ClassroomScreen';
import AssignmentsScreen from '../screens/student/AssignmentsScreen';
import DownloadsScreen from '../screens/student/DownloadsScreen';

const Stack = createNativeStackNavigator();

export default function StudentStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Dashboard" component={StudentDashboardScreen} />
      <Stack.Screen name="Courses" component={CoursesScreen} />
      <Stack.Screen name="Classroom" component={ClassroomScreen} />
      <Stack.Screen name="Assignments" component={AssignmentsScreen} />
      <Stack.Screen name="Downloads" component={DownloadsScreen} />
    </Stack.Navigator>
  );
}
