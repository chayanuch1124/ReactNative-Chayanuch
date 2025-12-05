import React from "react";
import { Image, Text, View } from "react-native";
export default function Section4() {
  return (
    <View
      style={{
        borderTopWidth: 1,
        borderBottomWidth: 1,
        borderColor: "#ccc",
        paddingVertical: 10,
        marginHorizontal: 15,
        marginTop: 5,
      }}
    >
      <Text style={{ fontSize: 20 }}>Hotel Description</Text>
      <Text style={{ color: "#444444" }}>
        218 Austen Moutntain, consectetur adipiscing, sed eiusmod tempor
        incididunt ut labore et dolore
      </Text>
    </View>
  );
}
