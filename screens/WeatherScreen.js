import {ActivityIndicator, Pressable, Text, TextInput, View} from "react-native";
import global from '../styles/global'
import weatherStyles from '../styles/weatherStyles'
import {ApiContext} from "../contexts/ApiContext";
import {useContext, useEffect, useRef} from "react";
import AsyncStorage from '@react-native-async-storage/async-storage'

export default function WeatherScreen({navigation}){
    const {weather, loadingWeather, city, setCity, error, fetchWeather, getWeatherDescription} = useContext(ApiContext);
    const didInit = useRef(false);

    useEffect(() => {
        const loadCity = async () => {
            try{
                const savedCity = await AsyncStorage.getItem('city')

                if(savedCity){
                    setCity(savedCity)
                    fetchWeather(savedCity)
                }
            } catch(error){
                console.log(error)
            }
        }
        if(!didInit.current){
            didInit.current=true;
            loadCity();
        }
    }, [])

    if(loadingWeather){
        return <ActivityIndicator size="large" />;
    }

    return(
        <View style={weatherStyles.container}>
            <View style={global.navRow}>
                <Pressable onPress={() => navigation.navigate('Users')} style={global.navButton}>
                    <Text style={global.navButtonText}>Users</Text>
                </Pressable>
                <Pressable onPress={() => navigation.navigate("Posts")} style={global.navButton}>
                    <Text style={global.navButtonText}>Posts</Text>
                </Pressable>
                <Pressable onPress={() => navigation.navigate("Market")} style={global.navButton}>
                    <Text style={global.navButtonText}>Market</Text>
                </Pressable>
                <Pressable onPress={() => navigation.navigate("Weather")} style={global.navButton}>
                    <Text style={global.navButtonText}>Weather</Text>
                </Pressable>
                <Pressable onPress={() => navigation.navigate("News")} style={global.navButton}>
                    <Text style={global.navButtonText}>News</Text>
                </Pressable>
                <Pressable onPress={() => navigation.navigate("Favorites")} style={global.navButton}>
                    <Text style={global.navButtonText}>Favorites</Text>
                </Pressable>
            </View>

            {error && (
                <Text style={{color: "red"}}>{error}</Text>
            )}

            <View style={weatherStyles.cityRow}>
                <TextInput style={global.input} value={city} onChangeText={setCity} placeholder="City" placeholderTextColor="white"/>
                <Pressable style={weatherStyles.checkBtn} onPress={async () => {
                                                            fetchWeather(city)}}>
                    <Text style={weatherStyles.checkBtnText}>Check</Text>
                </Pressable>
            </View>
            {weather && (
                <View style={weatherStyles.weatherCard}>
                    <Text style={weatherStyles.nameAndCountry}>{weather.name}, {weather.country}</Text>
                    <Text style={weatherStyles.temperature}>Temperature: {weather.temperature}°C</Text>
                    <Text style={weatherStyles.humidity}>Humidity: {weather.humidity}%</Text>
                    <Text style={weatherStyles.wind}>Wind: {weather.windSpeed} km/h</Text>
                    <Text style={weatherStyles.conditions}>Conditions: {getWeatherDescription(weather.code)}</Text>
                </View>
            )}
        </View>
    )
}