import {useContext, useEffect} from "react";
import {ApiContext} from "../contexts/ApiContext";
import {ActivityIndicator, FlatList, Pressable, Text, TextInput, View} from "react-native";
import global from "../styles/global"
import newsStyles from '../styles/newsStyles'

export default function NewsScreen({navigation}) {
    const {news, loadingNews, fetchNews, searchQuery, setSearchQuery, selectedCategory, setSelectedCategory} = useContext(ApiContext)

    useEffect(() => {
        fetchNews()
    }, []);

    const categories = ["general", 'sports', 'technology', 'business']

    const renderCategory = ({item}) => {
        return(
            <Pressable onPress={() => {setSelectedCategory(item);
                                fetchNews(item)}}
                        style={newsStyles.button}>
                <Text style={newsStyles.buttonText}>{item}</Text>
            </Pressable>
        )
    }

    const renderNews = ({item}) => {
        return(
            <Pressable style={newsStyles.newsCard} onPress={() => navigation.navigate("NewsDetails", {article: item})}>
                <Text style={newsStyles.title}>{item.title}</Text>
                <Text numberOfLines={3} style={newsStyles.description}>{item.description}</Text>
            </Pressable>
        )
    }

    if(loadingNews){
        return <ActivityIndicator size="large" />;
    }

    return(
        <View style={newsStyles.container}>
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

            <FlatList
                ListHeaderComponent={
                    <>
                        <TextInput
                            placeholder="Search news..."
                            placeholderTextColor="white"
                            value={searchQuery}
                            onChangeText={setSearchQuery}
                            onSubmitEditing={() => fetchNews(selectedCategory, searchQuery)}
                            style={global.input}
                        />
                        <FlatList
                            data={categories}
                            renderItem={renderCategory}
                            numColumns={2}
                        />
                    </>
                }
                data={news}
                keyExtractor={(item, index) => item.url || index.toString()}
                renderItem={renderNews}
            />
        </View>
    )
}