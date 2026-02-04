import 'react-native-gesture-handler';
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator  } from '@react-navigation/stack';
import Home from './screens/Home';
import Details from './screens/Details';
import AppBar from "./components/AppBar";
import {StatusBar} from "react-native";

const Stack = createStackNavigator();

export default function App() {
    return (
        <NavigationContainer theme={{colors: {background: "white"}}}>
            <Stack.Navigator initialRouteName="Home"
            screenOptions={{
            header: (props) => <AppBar {...props} />,
            }}
            >
                <Stack.Screen name="Home" component={Home} />
                <Stack.Screen name="Details" component={Details} />
            </Stack.Navigator>
        </NavigationContainer>
    );
}
