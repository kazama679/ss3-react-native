import React from "react";
import {
  Dimensions,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  View
} from "react-native";

const { width } = Dimensions.get("window");

const scaleFont = (size: any) => size * (width / 375);

export default function Bai8() {
  return (
    <ScrollView style={styles.container}>
      <Image
        source={{ uri: "https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=500&q=80" }}
        style={styles.banner}
      />
      <Text style={styles.title}>
        React Native: Xây dựng ứng dụng di động đa nền tảng
      </Text>
      <View style={styles.authorRow}>
        <Image
          source={{ uri: "https://i.pravatar.cc/150?u=a042581f4e29026704d" }}
          style={styles.avatar}
        />
        <View>
          <Text style={styles.authorName}>Sơn Nguyễn</Text>
          <Text style={styles.date}>Đăng ngày: 07/09/2025</Text>
        </View>
      </View>
      <Text style={styles.content}>
        React Native đã cách mạng hóa lĩnh vực phát triển ứng dụng di động bằng
        cách cho phép các nhà phát triển xây dựng các ứng dụng gốc cho cả iOS và
        Android từ một cơ sở mã duy nhất. Được phát triển bởi Facebook,
        framework này sử dụng thư viện React, một trong những thư viện
        JavaScript phổ biến nhất để xây dựng giao diện người dùng.
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  banner: {
    width: "100%",
    height: 200,
  },
  title: {
    fontFamily: "Roboto-Bold",
    fontSize: scaleFont(22),
    fontWeight: "bold",
    margin: 12,
    lineHeight: 28,
  },
  authorRow: {
    flexDirection: "row",
    alignItems: "center",
    marginHorizontal: 12,
    marginBottom: 16,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginRight: 10,
  },
  authorName: {
    fontFamily: "Roboto-Medium",
    fontSize: scaleFont(14),
    fontWeight: "600",
  },
  date: {
    fontSize: scaleFont(12),
    color: "gray",
  },
  content: {
    fontFamily: "Roboto-Regular",
    fontSize: scaleFont(16),
    lineHeight: 24,
    marginHorizontal: 12,
    textAlign: "justify",
    marginBottom: 20,
  },
});