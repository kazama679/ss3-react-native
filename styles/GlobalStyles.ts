// styles/GlobalStyles.ts
import { StyleSheet } from "react-native";

export const COLORS = {
    primary: "#6366F1",
    secondary: "#6B7280",
    text: "#111827",
    background: "#F5F5F5",
    error: "#EF4444",
    white: "#FFFFFF",
    grayLight: "#E5E7EB",
};

export const FONT_SIZES = {
    small: 12,
    medium: 16,
    large: 20,
    title: 24,
};

export const SPACING = {
    sm: 8,
    md: 16,
    lg: 24,
};

export const CONTAINER_STYLES = {
    flex: 1,
    justifyContent: "center" as const,
    alignItems: "center" as const,
    backgroundColor: COLORS.background,
    padding: SPACING.md,
};

// Có thể thêm style chung dùng lại
export const GlobalStyles = StyleSheet.create({
    button: {
        height: 50,
        borderRadius: 8,
        justifyContent: "center",
        alignItems: "center",
        marginTop: SPACING.sm,
    },
    buttonPrimary: {
        backgroundColor: COLORS.primary,
    },
    buttonText: {
        color: COLORS.white,
        fontSize: FONT_SIZES.medium,
        fontWeight: "bold",
    },
});