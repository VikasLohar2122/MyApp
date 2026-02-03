import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import LoginScreen from '../Screens/LoginScreen';
import RegisterScreen from '../Screens/RegisterScreen'; 

const stack = createStackNavigator();

export default AuthStack = () => {
    return (
        <stack.Navigator screenOptions={{ headerShown: false }}>    
            <stack.Screen name="LoginScreen" component={LoginScreen} />
            <stack.Screen name="RegisterScreen" component={RegisterScreen} />
        </stack.Navigator>
    );
}
