import React from "react";
import { Image, Text, View } from "react-native";

export default function Section7() {
  return (
    <View style={{ paddingLeft: 15 }}>
      {/* Title */}
      <Text style={{ fontSize: 18, fontWeight: "700", marginBottom: 10 }}>
        Room Type
      </Text>

      {/* Row */}
      <View style={{ flexDirection: "row", alignItems: "flex-start" }}>
        {/* Image */}
        <Image
          source={require("@/assets/week3/room-8.jpg")}
          style={{ width: 80, height: 90, borderRadius: 8, marginRight: 12 }}
        />

        {/* Text Column */}
        <View style={{ flex: 1, justifyContent: "space-between" }}>
          {/* Top Text */}
          <Text style={{ fontSize: 16, fontWeight: "600" }}>
            Standard Twin Room
          </Text>

          {/* Bottom Part */}
          <View style={{ marginTop: 20 }}>
            <Text style={{ fontSize: 18, color: "#E85C4A", fontWeight: "700" }}>
              $399.99
            </Text>

            <Text style={{ color: "#3F8DA8" }}>
              Hurry Up! This is your last room!
            </Text>
          </View>
        </View>
      </View>
    </View>
  );
}
