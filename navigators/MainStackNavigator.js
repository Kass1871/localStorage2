import {createNativeStackNavigator} from "@react-navigation/native-stack";
import UsersScreen from "../screens/UsersScreen";
import PostsScreen from "../screens/PostsScreen";
import PostDetailsScreen from "../screens/PostDetailsScreen";
import MarketScreen from "../screens/MarketScreen";
import WeatherScreen from "../screens/WeatherScreen";
import NewsScreen from "../screens/NewsScreen";
import NewsDetailsScreen from "../screens/NewsDetailsScreen";
import FavoritesScreen from "../screens/FavoritesScreen";
const Stack = createNativeStackNavigator();

export default function AppNavigator(){
    return (
        <Stack.Navigator initialRouteName="Users" id={"MainNavigator"}>
            <Stack.Screen name="Users" component={UsersScreen}></Stack.Screen>
            <Stack.Screen name="Posts" component={PostsScreen}></Stack.Screen>
            <Stack.Screen name="PostDetails" component={PostDetailsScreen}></Stack.Screen>
            <Stack.Screen name="Market" component={MarketScreen}></Stack.Screen>
            <Stack.Screen name="Weather" component={WeatherScreen}></Stack.Screen>
            <Stack.Screen name="News" component={NewsScreen}></Stack.Screen>
            <Stack.Screen name="NewsDetails" component={NewsDetailsScreen}></Stack.Screen>
            <Stack.Screen name="Favorites" component={FavoritesScreen}></Stack.Screen>
        </Stack.Navigator>
    )
}