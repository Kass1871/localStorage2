import { StyleSheet } from "react-native";

export default StyleSheet.create({
    container:{
        flex: 1,
        backgroundColor: "white",
        padding: 12,
    },
    cityRow: {
        flexDirection: "row",
        gap: 10,
        marginVertical: 12,
        width: "100%",
    },

    checkBtn: {
        backgroundColor: "#000",
        paddingHorizontal: 16,
        justifyContent: "center",
        alignItems: "center",
        borderRadius: 8,
    },

    checkBtnText: {
        color: "#FFF",
        fontWeight: "bold",
    },

    weatherCard: {
        padding: 20,
        marginTop: 10,
        backgroundColor: "#000",
        borderRadius: 12,
        borderColor: "#00aaff",
        borderWidth: 2,
        width: "100%",
    },

    nameAndCountry: {
        fontSize: 22,
        fontWeight: "bold",
        color: "#FFF",
        textAlign: "center",
        marginBottom: 16,
        width: "100%",
    },

    temperature: {
        fontSize: 18,
        color: "#FFF",
        textAlign: "center",
        marginBottom: 8,
        width: "100%",
    },

    humidity: {
        fontSize: 18,
        color: "#FFF",
        textAlign: "center",
        marginBottom: 8,
        width: "100%",
    },

    wind: {
        fontSize: 18,
        color: "#FFF",
        textAlign: "center",
        marginBottom: 8,
        width: "100%",
    },

    conditions: {
        fontSize: 18,
        color: "#FFF",
        textAlign: "center",
        fontWeight: "600",
        marginTop: 8,
        width: "100%",
    },
});