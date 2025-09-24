import React, { useEffect, useState } from "react";
import {
    FlatList,
    StyleSheet,
    Text,
    useWindowDimensions,
    View
} from "react-native";

const products = Array.from({ length: 20 }, (_, i) => ({
    id: i.toString(),
    name: `Sản phẩm ${i + 1}`,
}));

export default function Bai6() {
    const { width, height } = useWindowDimensions();
    const [numColumns, setNumColumns] = useState(2);

    useEffect(() => {
        if (width >= 768) {
            setNumColumns(4);
        } else if (width > height) {
            setNumColumns(3);
        } else {
            setNumColumns(2);
        }
    }, [width, height]);

    const itemSize = width / numColumns - 16;

    const renderItem = ({ item }: { item: { id: string; name: string } }) => (
        <View style={[styles.item, { width: itemSize, height: itemSize }]}>
            <Text style={{ fontSize: itemSize / 10 }}>{item.name}</Text>
        </View>
    );

    return (
        <FlatList
            data={products}
            key={numColumns}
            numColumns={numColumns}
            keyExtractor={(item) => item.id}
            renderItem={renderItem}
            contentContainerStyle={styles.container}
        />
    );
}

const styles = StyleSheet.create({
    container: {
        padding: 8,
        justifyContent: "center",
    },
    item: {
        margin: 8,
        backgroundColor: "#90CAF9",
        borderRadius: 8,
        justifyContent: "center",
        alignItems: "center",
    },
});
