import {StyleSheet} from "react-native";

export default StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
        alignItems: 'center',
        justifyContent: 'center',
    },
    navRow:{
        display: "flex",
        flexDirection: "row",
        flexWrap: "wrap",
        marginTop: 10,
        marginBottom: 12,
        gap: 10,
        justifyContent: "space-between",
    },
    navButton:{
        backgroundColor: '#000',
        padding: 12,
        top: 0,
        width: "31%",
        zIndex: 999,
    },
    navButtonText:{
        textAlign: 'center',
        color: '#FFF',
        fontWeight: 'bold',
    },
    input: {
        flex: 1,
        borderWidth: 1,
        borderColor: "#000000",
        padding: 10,
        borderRadius: 8,
        backgroundColor: "#3a3a3a",
        color: "#ffffff",
        minHeight: 40,
    },
    line:{
        borderTopWidth: 1,
        borderColor: "#FFF",
        marginVertical: 10,
    }
});