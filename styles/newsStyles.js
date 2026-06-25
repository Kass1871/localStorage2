import { StyleSheet } from "react-native";

export default StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#F5FCFF",
        paddingHorizontal: 12,
        paddingTop: 12,
    },

    detailsContainer: {
        flex: 1,
        backgroundColor: "#F5FCFF",
        paddingHorizontal: 12,
        paddingTop: 12,
        justifyContent: "center",
        alignItems: "center",
    },

    searchInput: {
        backgroundColor: "#FFF",
        borderRadius: 10,
        padding: 12,
        marginBottom: 12,
        fontSize: 16,
    },

    categoryButton: {
        backgroundColor: "#000",
        borderRadius: 20,
        paddingHorizontal: 16,
        paddingVertical: 10,
        marginRight: 8,
        marginBottom: 12,
    },

    categoryText: {
        color: "#FFF",
        fontWeight: "bold",
        fontSize: 14,
    },

    newsCard: {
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

    detailsCard: {
        backgroundColor: "#000",
        borderRadius: 12,
        borderColor: "#FFF",
        borderWidth: 2,
        padding: 20,
        marginTop: 20,
        width: "100%",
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

    content: {
        fontSize: 14,
        color: "#FFF",
        textAlign: "center",
        marginBottom: 12,
    },

    button: {
        backgroundColor: "#000",
        borderRadius: 100,
        height: 60,
        justifyContent: "center",
        marginTop: 10,
        width: "45%",
        marginHorizontal: "auto",
    },

    buttonText: {
        color: "white",
        fontWeight: "bold",
        fontSize: 15,
        textAlign: "center",
    }
});