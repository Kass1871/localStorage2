import { StyleSheet } from "react-native";

export default StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#F5FCFF",
        paddingHorizontal: 12,
        paddingTop: 12,
    },
    card: {
        flex: 1,
        margin: 4,
        padding: 16,
        backgroundColor: "#000",
        borderRadius: 12,
        borderColor: "#FFF",
        borderWidth: 2,
        minHeight: 180,
        justifyContent: "space-between",
    },
    title: {
        fontSize: 16,
        fontWeight: "bold",
        color: "#FFF",
        textAlign: "center",
        marginBottom: 8,
    },

    description: {
        fontSize: 14,
        color: "#FFF",
        textAlign: "center",
        marginBottom: 12,
    },
});