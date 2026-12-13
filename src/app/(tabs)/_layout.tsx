import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

export default function TabLayout() {
    return (
        <Tabs
            screenOptions={{
                tabBarActiveTintColor: '#FF6347'
            }}
        >
            <Tabs.Screen
                name="index"
                options={{
                    title: 'Play Game',
                    tabBarIcon: ({ color}) => (
                        <Ionicons name="game-controller" color={color as string} size={24} />
                    ),
                }}
            />
            <Tabs.Screen
                name="rules"
                options={{
                    title: 'Rules',
                    tabBarIcon: ({ color}) => (
                        <Ionicons name="information-circle" color={color as string} size={24} />
                    ),
                }}
            />
        </Tabs>
    ); 
}