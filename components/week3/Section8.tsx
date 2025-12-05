import React from "react";
import { Text, View, TouchableOpacity } from "react-native";

export default function SectionPrice() {
  return (
    <View
      style={{
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        padding: 5,
        borderTopWidth: 1,
        borderColor: "#ccc",
        marginHorizontal: 10,
        marginTop: 20,
      }}
    >
      {/* LEFT COLUMN */}
      <View style={{ flexDirection: "column" }}>
        <Text style={{ color: "#555", marginBottom: 4 }}>Price</Text>

        <Text style={{ fontSize: 22, fontWeight: "700", color: "#E85C4A" }}>
          $399.99
        </Text>

        <Text style={{ color: "#777", marginTop: 4 }}>AVG/Night</Text>
      </View>

      {/* RIGHT BUTTON */}
      <View>
        <TouchableOpacity
          style={{
            backgroundColor: "#E85C4A",
            paddingVertical: 10,
            paddingHorizontal: 20,
            borderRadius: 10,
          }}
        >
          <Text style={{ color: "#fff", fontWeight: "600", fontSize: 16 }}>
            Book Now
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
