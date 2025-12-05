import React from "react";
import { View, TextInput } from "react-native";
import MyIcon from "./MyIcon";

export default function Section5() {
  return (
    <View
      style={{
        flexDirection: "row",
        marginTop: 10,
        borderBottomWidth: 1,
        borderColor: "#ccc",
        paddingBottom: 5,
        marginHorizontal: 15,
      }}
    >
      <MyIcon title="wifi" name="wifi" size={30} color="#3F8DA8" />
      <MyIcon title="coffee" name="coffee" size={30} color="#3F8DA8" />
      <MyIcon title="bath" name="bath" size={30} color="#3F8DA8" />
      <MyIcon title="car" name="car" size={30} color="#3F8DA8" />
      <MyIcon title="paw" name="paw" size={30} color="#3F8DA8" />
    </View>
  );
}
