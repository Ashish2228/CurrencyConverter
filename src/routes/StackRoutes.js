import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import CurrencyConversionScreen from '../screeens/CurrencyConversionScreen/CurrencyConversionScreen';
import HistoryScreen from '../screeens/HistoryScreen/HistoryScreen';

const Stack = createStackNavigator();

const StackRoutes = () => {
    return (
        <Stack.Navigator
            initialRouteName="CurrencyConversionScreen"
            screenOptions={{ headerShown: false }}
        >
            <Stack.Screen
                name="CurrencyConversionScreen"
                component={CurrencyConversionScreen}
            />
            <Stack.Screen name="HistoryScreen" component={HistoryScreen} />
        </Stack.Navigator>
    );
};

export default StackRoutes;
