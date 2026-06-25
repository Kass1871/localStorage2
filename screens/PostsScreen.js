import { useContext, useEffect } from "react";
import {ActivityIndicator, Pressable, View, Text, FlatList, RefreshControl} from "react-native";
import { ApiContext } from "../contexts/ApiContext";
import postsStyles from "../styles/postsStyles";
import global from "../styles/global";

export default function PostsScreen({ navigation }) {
    const { posts, loadingPosts, error, fetchPosts } = useContext(ApiContext);

    useEffect(() => {
        if (posts.length === 0) {
            fetchPosts();
        }
    }, []);

    const renderItem = ({ item }) => {
        return (
            <Pressable
                style={postsStyles.card}
                onPress={() => navigation.navigate("PostDetails", { post: item })}
            >
                <Text style={postsStyles.title}>{item.title}</Text>
                <Text style={postsStyles.body} numberOfLines={3}>
                    {item.body}
                </Text>
            </Pressable>
        );
    };

    if (loadingPosts && posts.length === 0) {
        return <ActivityIndicator size="large" />;
    }

    return (
        <View style={global.container}>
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

            <FlatList
                data={posts}
                keyExtractor={(item) => item.id.toString()}
                renderItem={renderItem}
                numColumns={1}
                refreshControl={
                    <RefreshControl refreshing={loadingPosts} onRefresh={fetchPosts} />
                }
            />
        </View>
    );
}