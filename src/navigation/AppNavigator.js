import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';

import HomeScreen from '../screens/HomeScreen';
import AddMovieScreen from '../screens/AddMovieScreen';
import StatisticsScreen from '../screens/StatisticsScreen';
import MovieDetailScreen from '../screens/MovieDetailScreen';
import EditMovieScreen from '../screens/EditMovieScreen';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

const MoviesStack = () => {
    return (
        <Stack.Navigator>
            <Stack.Screen
                name="MovieList"
                component={HomeScreen}
                options={{ title: 'Movie Manager' }}
            />
            <Stack.Screen
                name="MovieDetail"
                component={MovieDetailScreen}
                options={{ title: 'Movie Details' }}
            />
            <Stack.Screen
                name="EditMovie"
                component={EditMovieScreen}
                options={{ title: 'Edit Movie' }}
            />
            <Stack.Screen
                name="AddMovie"
                component={AddMovieScreen}
                options={{ title: 'Add Movie' }}
            />
        </Stack.Navigator>
    );
};

const AppNavigator = () => {
    return (
        <Tab.Navigator
            screenOptions={({ route }) => ({
                tabBarIcon: ({ focused, color, size }) => {
                    let iconName;

                    if (route.name === 'Movies') {
                        iconName = focused ? 'film' : 'film-outline';
                    } else if (route.name === 'Add') {
                        iconName = focused ? 'add-circle' : 'add-circle-outline';
                    } else if (route.name === 'Stats') {
                        iconName = focused ? 'stats-chart' : 'stats-chart-outline';
                    }

                    return <Ionicons name={iconName} size={size} color={color} />;
                },
                tabBarActiveTintColor: '#007AFF',
                tabBarInactiveTintColor: 'gray',
                headerShown: false,
            })}
        >
            <Tab.Screen name="Movies" component={MoviesStack} />
            <Tab.Screen
                name="Stats"
                component={StatisticsScreen}
                options={{ title: 'Stats', headerShown: false }}
            />
        </Tab.Navigator>
    );
};

export default AppNavigator;
