import {StyleSheet} from 'react-native'

export default StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#F5FCFF",
        paddingHorizontal: 12,
        paddingTop: 12,
    },
    detailsContainer:{
        flex: 1,
        backgroundColor: "#F5FCFF",
        paddingHorizontal: 12,
        paddingTop: 12,
        justifyContent: "center",
        alignItems: "center",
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
    detailsCard: {
        backgroundColor: "#000",
        borderRadius: 12,
        borderColor: "#FFF",
        borderWidth: 2,
        padding: 20,
        marginTop: 20,
    },
    title: {
        fontSize: 16,
        fontWeight: "bold",
        color: "#FFF",
        textAlign: "center",
        marginBottom: 8,
    },
    body: {
        fontSize: 14,
        color: "#FFF",
        textAlign: "center",
        marginBottom: 12,
    },
    num: {
        fontSize: 13,
        color: "#FFF",
        textAlign: "center",
    },
    length: {
        fontSize: 13,
        color: "#FFF",
        textAlign: "center",
        marginTop: 6,
        fontWeight: "600",
    },
    button:{
        backgroundColor: "#000",
        borderRadius: 100,
        width: "90%",
        height: 60,
        justifyContent: "center",
    },
    buttonText:{
        color: "white",
        fontWeight: "bold",
        fontSize: 30,
        textAlign: "center",
    }
})