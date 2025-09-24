import React from "react";
import { View, Text, Image, StyleSheet } from "react-native";
import { Heart, MessageCircle, Send } from "lucide-react-native";

export default function Bai3() {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Image
          source={{ uri: "https://i.pravatar.cc/150?u=a042581f4e29026704d" }}
          style={styles.avatar}
        />
        <Text style={styles.username}>thuy_anh26</Text>
      </View>

      <Image
        source={{
          uri: "https://picsum.photos/600/400",
        }}
        style={styles.postImage}
      />

      <View style={styles.actionBar}>
        <Heart color="red" size={28} />
        <MessageCircle color="black" size={28} />
        <Send color="black" size={28} />
      </View>

      <Text style={styles.description}>
        <Text style={{ fontWeight: "bold" }}>thuy_anh26 </Text>
        Một buổi chiều yên bình bên bờ biển. 🌊☀️
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 12,
    backgroundColor: "#fff",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginRight: 8,
  },
  username: {
    fontWeight: "bold",
    fontSize: 16,
  },
  postImage: {
    width: "100%",
    height: 300,
    borderRadius: 8,
    marginBottom: 8,
  },
  actionBar: {
    flexDirection: "row",
    justifyContent: "flex-start",
    gap: 16,
    marginBottom: 8,
  },
  description: {
    fontSize: 14,
    lineHeight: 20,
  },
});