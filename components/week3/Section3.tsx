import React from "react";
import { Image, Text, View } from "react-native";

export default function Section3() {
  return (
    <View>
      <View style={{ flexDirection: "row", padding: 10, marginTop: 20 }}>
        <View
          style={{
            width: 50,
            height: 50,
            borderRadius: 35,
            backgroundColor: "#E85C4A",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          
          <Text style={{ color: "#fff", fontSize: 20 }}>9.5</Text>
        </View>

        <View style={{ paddingLeft: 10 }}>
          <Text style={{ fontSize: 20, color: "#E85C4A", fontWeight: "600" }}>
            Excellent
          </Text>
          <Text style={{ color: "#555" }}>See 801 reviews</Text>
        </View>
      </View>
    </View>
  );
}
