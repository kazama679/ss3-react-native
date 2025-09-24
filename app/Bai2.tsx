import React from 'react'
import { ScrollView, StyleSheet, View } from 'react-native'

export default function Bai2() {
    return (
        <ScrollView>
            <View style={{ display: "flex", justifyContent: "center", alignContent: "center", alignItems: "center", gap: 10 }}>
                <View style={styles.box1}></View>
                <View style={styles.box2}></View>
                <View style={styles.box3}></View>
                <View style={styles.box4}></View>
                <View style={styles.box5}></View>
            </View>

            <View style={{ flexDirection: "row", justifyContent: "center", alignItems: "center", gap: 10, marginTop: 36 }}>
                <View style={styles.box1}></View>
                <View style={styles.box2}></View>
                <View style={styles.box3}></View>
                <View style={styles.box4}></View>
                <View style={styles.box5}></View>
            </View>

            <View style={{ flexDirection: "row", flexWrap: "wrap", justifyContent: "center", alignContent: "center", alignItems: "center", gap: 10, marginTop: 36 }}>
                <View style={styles.box1}></View>
                <View style={styles.box2}></View>
                <View style={styles.box3}></View>
                <View style={styles.box4}></View>
                <View style={styles.box5}></View>
            </View>
        </ScrollView>
    )
}

const styles = StyleSheet.create({
    box1: {
        backgroundColor: "#EF4444",
        width: 120,
        height: 50,
        borderRadius: 8
    },
    box2: {
        backgroundColor: "#F97316",
        width: 100,
        height: 60,
        borderRadius: 8
    },
    box3: {
        backgroundColor: "#22C55E",
        width: 150,
        height: 80,
        borderRadius: 8
    },
    box4: {
        backgroundColor: "#3B82F6",
        width: 110,
        height: 40,
        borderRadius: 8
    },
    box5: {
        backgroundColor: "#8B5CF6",
        width: 140,
        height: 70,
        borderRadius: 8
    }
})