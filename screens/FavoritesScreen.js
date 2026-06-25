import { useContext } from "react";
import { View, FlatList, Pressable, Text } from "react-native";
import { ApiContext } from "../contexts/ApiContext";
import favoritesStyles from "../styles/favoritesStyles";
import global from "../styles/global";

export default function FavoritesScreen({ navigation }) {
    const { favorites } = useContext(ApiContext);

    const renderItem = ({ item }) => {
        return(
            <Pressable style={favoritesStyles.card} onPress={() => navigation.navigate("NewsDetails", { article: item })}>
                <Text style={favoritesStyles.title}>{item.title}</Text>
                <Text style={favoritesStyles.description} numberOfLines={3}>{item.description}</Text>
            </Pressable>
        )
    }

    return (
        <View style={favoritesStyles.container}>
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
                data={favorites}
                keyExtractor={(item) => item.url}
                renderItem={renderItem}
            />
        </View>
    );
}