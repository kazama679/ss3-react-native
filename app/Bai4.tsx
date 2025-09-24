import {
    COLORS,
    CONTAINER_STYLES,
    FONT_SIZES,
    GlobalStyles,
    SPACING,
} from "@/styles/GlobalStyles";
import React from "react";
import {
    Image,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";

export default function Bai4() {
    return (
        <View style={styles.container}>
            <Image
                source={{
                    uri: "https://rikkei.edu.vn/wp-content/uploads/2024/12/logo-rikkei2.png",
                }}
                style={styles.logo}
                resizeMode="contain"
            />

            <TextInput placeholder="Tên đăng nhập" style={styles.input} />
            <TextInput
                placeholder="Mật khẩu"
                secureTextEntry
                style={styles.input}
            />

            <TouchableOpacity style={[GlobalStyles.button, GlobalStyles.buttonPrimary]}>
                <Text style={GlobalStyles.buttonText}>Đăng nhập</Text>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        ...CONTAINER_STYLES,
    },
    logo: {
        width: 300,
        height: 110,
        marginBottom: SPACING.lg,
    },
    input: {
        width: "100%",
        height: 50,
        borderWidth: 1,
        borderColor: COLORS.grayLight,
        borderRadius: 8,
        paddingHorizontal: SPACING.md,
        marginBottom: SPACING.md,
        backgroundColor: COLORS.white,
        fontSize: FONT_SIZES.medium,
    },
});