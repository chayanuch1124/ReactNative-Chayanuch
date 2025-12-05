import React from "react";
import { Image, Text, TextInput, View } from "react-native";
import MyIcon from "./MyIcon";
import { FontAwesome } from "@expo/vector-icons";
export default function Section2() {
  return (
    <View
      style={{
    flex: 1,
    marginTop: -25,
    padding: 10,
    backgroundColor: "#f3efefff",
    borderRadius: 10,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 7,
    elevation: 5,
    alignItems: "center",
    marginHorizontal: 15,  // ← เติมช่องว่างซ้าย–ขวา
  }}
    >
      {/* View ก้อนที่ 1 */}
      <View>
        <Text style={{ fontSize: 20, textAlign: "center" }}>
          {" "}
          Hilton San Francisco
        </Text>
      </View>

      {/* ก้อน 2 : แถวดาว */}
      <View
        style={{ flexDirection: "row", justifyContent: "center", marginTop: 5 }}
      >
        <FontAwesome name="star" size={16} color="#f4c430" />
        <FontAwesome name="star" size={16} color="#f4c430" />
        <FontAwesome name="star" size={16} color="#f4c430" />
        <FontAwesome name="star" size={16} color="#f4c430" />
        <FontAwesome name="star-half-full" size={16} color="#f4c430" />
      </View>

      {/* ก้อน 3 : รายละเอียด */}
      <View style={{ marginTop: 8 }}>
        <Text style={{ textAlign: "center",fontSize:13, color: "#555" }}>
          Facilities provided may range from a modest quality mattress in a
          small room to large suites
        </Text>
      </View>
    </View>
  );
}
