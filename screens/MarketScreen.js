import {FlatList, Pressable, Text, TextInput, View, Image, ActivityIndicator} from "react-native";
import marketStyles from "../styles/marketStyles";
import global from "../styles/global";
import {useContext, useState} from "react";
import {ApiContext} from "../contexts/ApiContext";


export default function MarketScreen({ navigation }) {
    const {products, loadingProducts, error} = useContext(ApiContext);
    const [search, setSearch] = useState("");

    const renderItem = ({item: product}) => {
        return(
            <View style={marketStyles.productCard}>
                <Image style={marketStyles.productImg} source={{ uri: product.image }} />
                <Text style={marketStyles.productName}>{product.title}</Text>
                <Text style={marketStyles.rating}>Rating: {product.rating.rate}</Text>
                <Text style={marketStyles.price}>${product.price}</Text>
                <Text style={marketStyles.productDescription}>{product.description}</Text>
            </View>
        )
    }

    const filteredProducts = [...products].filter((product) => {
        const query = search.toLowerCase();

        return product.title.toLowerCase().includes(query);
    })

    if (loadingProducts && products.length === 0) {
        return <ActivityIndicator size="large" />;
    }

    return(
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

            <TextInput style={global.input} value={search} onChangeText={setSearch} placeholder="Search..." placeholderTextColor="#fff"/>

            <FlatList
                data={filteredProducts}
                keyExtractor={(item) => item.id.toString()}
                renderItem={renderItem}
                numColumns={1}
            />
        </View>
    )
}