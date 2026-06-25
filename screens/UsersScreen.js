import {useContext} from "react";
import {ActivityIndicator, Pressable, View, Text, FlatList} from "react-native";
import {ApiContext} from "../contexts/ApiContext";
import global from "../styles/global";
import usersStyles from "../styles/usersStyles";

export default function UsersScreen({navigation}) {
    const {users, loadingUsers, error} = useContext(ApiContext);

    if(loadingUsers){
        return <ActivityIndicator size="large"/>
    }

    const renderItem = ({item: user}) => {
        return(
            <View style={usersStyles.user}>
                <Text style={usersStyles.name}>{user.name}</Text>
                <Text style={usersStyles.email}>{user.email}</Text>
                <Text style={usersStyles.phone}>{user.phone}</Text>
            </View>
        )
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
                data={users}
                keyExtractor={(item) => item.id.toString()}
                renderItem={renderItem}
                numColumns={1}
            />
        </View>
    )
}