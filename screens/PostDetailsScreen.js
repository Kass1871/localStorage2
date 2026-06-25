import {View, Text, Pressable} from "react-native";
import postsStyles from "../styles/postsStyles";
import global from '../styles/global'

export default function PostDetailsScreen({ route, navigation }) {
    const { post } = route.params;

    return (
        <View style={postsStyles.detailsContainer}>
            <Pressable onPress={() => navigation.goBack()} style={postsStyles.button}>
                <Text style={postsStyles.buttonText}>Back</Text>
            </Pressable>

            <View style={postsStyles.detailsCard}>
                <Text style={postsStyles.title}>{post.title}</Text>
                <View style={global.line}/>
                <Text style={postsStyles.body}>{post.body}</Text>
                <Text style={postsStyles.num}>Post #{post.id}</Text>
                <Text style={postsStyles.num}>User #{post.userId}</Text>
                <Text style={postsStyles.length}>{post.body.length} characters</Text>
            </View>
        </View>
    );
}