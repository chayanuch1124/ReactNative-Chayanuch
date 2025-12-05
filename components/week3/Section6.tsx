import React from "react";
import { Image, Text, View } from "react-native";
export default function Section6() {
  return (
    <View style={{ padding: 10 }}>
      {/* View ก้อนที่ 3 */}
      <View style={{ padding: 5 }}>
        <Text style={{ fontSize: 20 }}>Location</Text>
        <Text style={{ color: "#444444" }}>
          218 Austen Mountain, consectetur adipiscing, sed do eiusmod tempor
          incididunt ut labore et…
        </Text>
      </View>
      {/* View ก้อนที่ 2 */}
      <View style={{ flexDirection: "row", padding: 5 }}>
        <Image
          style={{ flex: 1, resizeMode: "cover", aspectRatio: 5 / 2 }}
          source={require("@/assets/week3/map.jpg")}
        />
      </View>
    </View>
  );
}
