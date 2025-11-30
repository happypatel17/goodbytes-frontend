import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import HomeScreen from '../screens/Home/HomeScreen';
import CompareScreen from '../screens/Compare/CompareScreen';
import FriendMenuScreen from '../screens/FriendMenu/FriendMenuScreen';
import UserMenuScreen from '../screens/UserMenu/UserMenuScreen';
import ChatbotScreen from '../screens/Chatbot/ChatbotScreen';
import RestaurantScreen from '../screens/Restaurant/RestaurantScreen';
import RestaurantListScreen from '../screens/Restaurant/RestaurantListScreen';
import ReviewScreen from '../screens/Review/ReviewScreen';
import AuthScreen from '../screens/Auth/AuthScreen';
import FriendCompareScreen from '../screens/FriendCompare/FriendCompareScreen';
import { colors, typography } from '../theme';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

function Tabs() {
  return (
    <Tab.Navigator
      sceneContainerStyle={{ backgroundColor: colors.background }}
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: '#0E1118',
          borderTopColor: '#1E242E',
          paddingBottom: 6,
          paddingTop: 6,
          height: 68,
        },
        tabBarLabelStyle: {
          fontSize: 12,
        },
        tabBarActiveTintColor: colors.gold,
        tabBarInactiveTintColor: '#7C8190',
      }}
    >
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="location-outline" size={size} color={color} />
          ),
        }}
      />

      <Tab.Screen
        name="Compare"
        component={CompareScreen}
        options={{
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="swap-horizontal-outline" size={size} color={color} />
          ),
        }}
      />

      <Tab.Screen
        name="Friends"
        component={FriendMenuScreen}
        options={{
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="people-outline" size={size} color={color} />
          ),
        }}
      />

      <Tab.Screen
        name="Profile"
        component={UserMenuScreen}
        options={{
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="person-circle-outline" size={size} color={color} />
          ),
        }}
      />

      <Tab.Screen
        name="Chatbot"
        component={ChatbotScreen}
        options={{
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="chatbubble-ellipses-outline" size={size} color={color} />
          ),
        }}
      />
    </Tab.Navigator>
  );
}

export default function RootNavigator() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: '#0E1118' },
        headerTintColor: colors.text,
        headerTitleStyle: { ...typography.body, color: colors.text },
        contentStyle: { backgroundColor: colors.background },
      }}
    >
      <Stack.Screen name="Root" component={Tabs} options={{ headerShown: false }} />
      <Stack.Screen name="Restaurant" component={RestaurantScreen} options={{ title: 'Restaurant' }} />
      <Stack.Screen name="Restaurants" component={RestaurantListScreen} options={{ title: 'Restaurants' }} />
      <Stack.Screen name="Review" component={ReviewScreen} options={{ title: 'Review' }} />
      <Stack.Screen name="Auth" component={AuthScreen} options={{ title: 'Log in' }} />
      <Stack.Screen name="FriendCompare" component={FriendCompareScreen} options={{ title: 'Friend Compare' }} />
    </Stack.Navigator>
  );
}
