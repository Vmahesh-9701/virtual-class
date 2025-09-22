import React, { useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

// Auth Screens
import LoginScreen from '../screens/auth/LoginScreen';
import SignupScreen from '../screens/auth/SignupScreen';

// Student Stack
import StudentStack from './StudentStack';

// Teacher Stack
import TeacherStack from './TeacherStack';

const Stack = createNativeStackNavigator();

export default function AppStack() {
  // Simulate role selection after login/signup
  const [userRole, setUserRole] = useState(null); // 'Student' | 'Teacher'

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {!userRole ? (
          <>
            <Stack.Screen name="Login">
              {(props) => <LoginScreen {...props} setUserRole={setUserRole} />}
            </Stack.Screen>
            <Stack.Screen name="Signup">
              {(props) => <SignupScreen {...props} setUserRole={setUserRole} />}
            </Stack.Screen>
          </>
        ) : userRole === 'Student' ? (
          <Stack.Screen name="StudentApp" component={StudentStack} />
        ) : (
          <Stack.Screen name="TeacherApp" component={TeacherStack} />
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}
