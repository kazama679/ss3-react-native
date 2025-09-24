import React from 'react'
import { Image, StyleSheet, Text, View } from 'react-native'

export default function Bai1() {
    return (
        <>
            <View style={styles.container}>
                <Image style={styles.img} source={{ uri: "https://img1.oto.com.vn/2024/01/18/911-dau-9392-7bf9_wm.webp" }}></Image>
                <Text style={styles.name}>Lê Minh Anh</Text>
                <Text style={styles.text}>Software Engineer | Mobile Developer</Text>
            </View>
        </>
    )
}

const styles = StyleSheet.create({
    container: {
        padding: 20,
        display: "flex",
        justifyContent: 'center',
        alignItems: "center",
        borderRadius: 8,
        boxShadow: "5px 5px 10px gray"
    },
    img: {
        borderRadius: "50%",
        width: 200,
        height: 200,
        borderColor: "blue",
        borderWidth: 3
    },
    name: {
        marginTop: 12,
        fontWeight: "bold",
        fontSize: 24
    },
    text: {
        marginTop: 12,
        fontSize: 18,
        fontStyle: "italic",
        color: "gray"
    }
})