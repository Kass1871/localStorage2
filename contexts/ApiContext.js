import {createContext, useEffect, useState} from "react";
import axios from "axios";
import AsyncStorage from "@react-native-async-storage/async-storage";

export const ApiContext = createContext(null);

export const ApiProvider = ({children}) => {
    const usersUrl = "https://jsonplaceholder.typicode.com/users";
    const postsUrl = "https://jsonplaceholder.typicode.com/posts";
    const marketUrl = "https://fakestoreapi.com/products";
    const newsUrl = "https://newsapi.org/v2/top-headlines?country=us&apiKey=ba7a0e783c074340852d01b5bddb9c4f"

    const [users, setUsers] = useState([])
    const [posts, setPosts] = useState([])
    const [products, setProducts] = useState([])

    const [loadingUsers, setLoadingUsers] = useState(true);
    const [loadingPosts, setLoadingPosts] = useState(true);
    const [loadingProducts, setLoadingProducts] = useState(true);

    const [detailsLoading, setDetailsLoading] = useState(false);
    const [error, setError] = useState(null);

    const [city, setCity] = useState("");
    const [weather, setWeather] = useState(null);
    const [loadingWeather, setLoadingWeather] = useState(false);

    const [news, setNews] = useState([]);
    const [favorites, setFavorites] = useState([]);
    const [loadingNews, setLoadingNews] = useState(false);
    const [selectedCategory, setSelectedCategory] = useState("general");
    const [searchQuery, setSearchQuery] = useState("");

    const fetchUsers = async () => {
        try{
            setLoadingUsers(true);
            setError(null);

            const response = await axios.get(usersUrl);

            setUsers(response.data);
        } catch(error){
            console.log(error.message);
        } finally{
            setLoadingUsers(false);
        }
    };

    const fetchPosts = async () => {
        try{
            setLoadingPosts(true);
            setError(null);

            const response = await axios.get(postsUrl);
            setPosts(response.data);
        } catch(error) {
            console.log(error.message);
        } finally{
            setLoadingPosts(false);
        }
    }

    const fetchProducts = async () => {
        try{
            setLoadingProducts(true);
            setError(null);

            const response = await axios.get(marketUrl)
            setProducts(response.data);
        } catch(error) {
            console.log(error.message);
            setError("No internet connection or failed to load data.");
        } finally {
            setLoadingProducts(false);
        }
    }

    const fetchWeather = async (cityName) => {
        try{
            setLoadingWeather(true);
            setError(null);

            const geoResponse = await axios.get(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(cityName)}&count=1&language=en&format=json`);
            const place = geoResponse.data?.results?.[0];

            if(!place) {
                setWeather(null);
                setError("City not found");
                return;
            }

            await AsyncStorage.setItem('city', cityName)

            const weatherResult = await axios.get(`https://api.open-meteo.com/v1/forecast?latitude=${place.latitude}&longitude=${place.longitude}&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code&timezone=auto`);

            setWeather({
                name: place.name,
                county: place.country,
                temperature: weatherResult.data.current.temperature_2m,
                humidity: weatherResult.data.current.relative_humidity_2m,
                windSpeed: weatherResult.data.current.wind_speed_10m,
                code: weatherResult.data.current.weather_code,
            });
        } catch (error){
            console.log(error.message);
            setError("Failed to fetch weather.");
        } finally{
            setLoadingWeather(false);
        }
    }

    const fetchNews = async (category = "general", keyword = "") => {
        try{
            setLoadingNews(true);
            setError(null);

            let url = `https://newsapi.org/v2/top-headlines?country=us&category=${category}&apiKey=ba7a0e783c074340852d01b5bddb9c4f`;

            if (keyword.trim()) {
                url = `https://newsapi.org/v2/everything?q=${keyword}&apiKey=ba7a0e783c074340852d01b5bddb9c4f`;
            }

            const response = await axios.get(url);
            setNews(response.data.articles);
        } catch(error){
            console.log(error.message);
        } finally{
            setLoadingNews(false);
        }
    }

    const addToFavorites = async (article) => {
        const updated = [...favorites, article];
        setFavorites(updated)
        await AsyncStorage.setItem('favorites', JSON.stringify(updated));
    }

    const removeFromFavorites = async (url) => {
        const updated = favorites.filter(item => item.url !== url)
        setFavorites(updated)
        await AsyncStorage.setItem('favorites', JSON.stringify(updated));
    }

    const loadFavorites = async () => {
        const saved = await AsyncStorage.getItem('favorites');

        if(saved){
            setFavorites(JSON.parse(saved))
        }
    }

    const getWeatherDescription = (code) => {
        const codes = {
            0: "Clear sky",
            1: "Mainly clear",
            2: "Partly cloudy",
            3: "Overcast",
            61: "Rain",
            71: "Snow",
            95: "Thunderstorm",
        };

        return codes[code] || "Unknown";
    };

    useEffect(() => {
        fetchUsers();
        fetchPosts();
        fetchProducts();
        fetchNews();
        loadFavorites();
    }, []);

    return (
        <ApiContext.Provider value={{news, favorites, loadingNews, fetchNews, addToFavorites, removeFromFavorites, selectedCategory, setSelectedCategory, searchQuery, setSearchQuery, city, setCity, getWeatherDescription, weather, loadingWeather, fetchWeather, users, posts, products, loadingUsers, loadingPosts, loadingProducts, detailsLoading, error, fetchUsers, fetchPosts, fetchProducts}}>
            {children}
        </ApiContext.Provider>
    )
}