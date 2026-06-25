import {StyleSheet} from "react-native";

export default StyleSheet.create({
    productCard: {
        width: '95%',
        backgroundColor: '#dddddd',
        borderRadius: 14,
        padding: 10,
        shadowColor: '#000',
        shadowOpacity: 0.08,
        shadowRadius: 6,
        elevation: 3,
        marginVertical: 5,
        marginHorizontal: "auto",
    },
    productImg: {
        width: '100%',
        height: 110,
        borderRadius: 10,
        marginBottom: 8,
    },
    productName: {
        fontSize: 16,
        fontWeight: '700',
        marginBottom: 4,
    },
    price: {
        fontSize: 12,
        fontWeight: '600',
        color: '#2e7d32',
        marginBottom: 4,
    },
    rating:{
        fontSize: 14,
        fontWeight: '800',
        color: "#ffcf00",
        marginBottom: 4,
    },
    productDescription: {
        fontSize: 13,
        color: '#555',
    },
});