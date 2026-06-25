import {View, Text, Pressable} from "react-native";
import {useContext} from "react";
import {ApiContext} from "../contexts/ApiContext";
import newsStyles from "../styles/newsStyles";
import global from '../styles/global'

export default function NewsDetailsScreen({route}) {
    const {article} = route.params;
    const {favorites, addToFavorites, removeFromFavorites} = useContext(ApiContext);

    const isFavorite = favorites.some(item => item.url === article.url)

    return (
        <View style={newsStyles.detailsContainer}>
            <View style={newsStyles.detailsCard}>
                <Text style={newsStyles.title}>{article.title}</Text>
                <View style={global.line}/>
                <Text style={newsStyles.content}>{article.content}</Text>
                <Pressable
                    style={newsStyles.button}
                    onPress={() => isFavorite ? removeFromFavorites(article.url) : addToFavorites(article)}
                >
                    <Text style={newsStyles.buttonText}>
                        {isFavorite ? "Remove from favorites" : "Add to favorites"}
                    </Text>
                </Pressable>
            </View>
        </View>
    );
}