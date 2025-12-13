import React, { useState } from "react";
import { Button, Text, TextInput, TouchableOpacity, View } from "react-native";
// 1. Import ไอคอนมาใช้ (ถ้าใช้ Expo)
import { FontAwesome } from "@expo/vector-icons"; 

export default function Bmi() {
  const [weight, setWeight] = useState("70");
  const [height, setHeight] = useState("170");
  const [bmi, setBmi] = useState("0");
  const [description, setDescription] = useState("Normal");

  

  console.log("STATE : ", weight, height, bmi, description );

  const onPressButton = () => {
    console.log("Calculate button is pressed!!!");
    const w = parseFloat(weight);
    const h = parseFloat(height);
    let output = w / (((h / 100) * h) / 100);

    setBmi(output.toFixed(2));

    let tempDescription = "";
    if (output < 18.5) {
      tempDescription = "Underweight";
    } else if (output >= 18.5 && output <= 24.99) {
      tempDescription = "Normal";
    } else if (output >= 25 && output <= 29.99) {
      tempDescription = "Overweight";
    } else if (output >= 30 && output <= 34.99) {
      tempDescription = "Obese";
    } else {
      tempDescription = "Extremely Obese";
    }

    setDescription(tempDescription);
  };

  

  return (
    // เปลี่ยน View นอกสุดให้ flex: 1 เพื่อให้จัดหน้าจอได้เต็มพื้นที่ (Optional)
    <View style={{ flex: 1, padding: 10 }}> 
      {/* ก้อนที่ 1 : Weight */}
      <View
        style={{
          backgroundColor: "white",
          padding: 20,
          marginVertical: 10,
          borderRadius: 10,
          height: 150,
          justifyContent: "space-around",
        }}
      >
        <Text style={{ fontSize: 20 }}>Weight (kg.)</Text>
        <TextInput
          style={{ fontSize: 20 }}
          keyboardType="numeric"
          placeholder="Input your Weight ... "
          value={weight}
          onChangeText={(newWeight) => setWeight(newWeight)}
        />
      </View>

      {/* ก้อนที่ 2 : Height */}
      <View
        style={{
          backgroundColor: "white",
          padding: 20,
          marginVertical: 10,
          borderRadius: 10,
          height: 150,
          justifyContent: "space-around",
        }}
      >
        <Text style={{ fontSize: 20 }}>Height (cm.)</Text>
        <TextInput
          style={{ fontSize: 20 }}
          keyboardType="numeric"
          placeholder="Input your Height ... "
          value={height}
          onChangeText={(newHeight) => setHeight(newHeight)}
        />
      </View>

      {/* ก้อนที่ 3 : Display Result */}
      <View style={{ flexDirection: "row", marginVertical: 10 }}>
        {/* ซ้าย */}
        <View
          style={{
            flex: 1,
            backgroundColor: "white",
            marginRight: 10,
            height: 100,
            borderRadius: 10,
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <Text style={{ fontSize: 20 }}>{bmi}</Text>
        </View>
        {/* ขวา */}
        <View
          style={{
            flex: 1,
            backgroundColor: "white",
            marginLeft: 10,
            height: 100,
            borderRadius: 10,
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <Text style={{ fontSize: 20 }}>{description}</Text>
        </View>
      </View>

      {/* ปุ่ม Calculate */}
      <TouchableOpacity onPress={onPressButton}>
        <View
          style={{ marginTop:15,padding: 20, backgroundColor: "blue", borderRadius: 40 }}
        >
          <Text style={{ fontSize: 30, textAlign: "center", color: "white" }}>
            Calculate
          </Text>
        </View>
      </TouchableOpacity>
      
      {/* --- ส่วนที่เพิ่มมาใหม่ Quiz 2 : Heartbeat --- */}
      <View
        style={{
            marginTop: 20,
            padding: 20,
            backgroundColor: "#ADD8E6", // สีฟ้าอ่อนๆ ตามภาพตัวอย่าง
            borderRadius: 10, // ปรับแต่งให้สวยงามเล็กน้อย
            flexDirection: "row", // จัดเรียงแนวนอน
            justifyContent: "space-around", // กระจาย Icon กับ ตัวเลขให้อยู่ห่างกัน
            alignItems: "center"
        }}
      >
          
      </View>
      
    </View>
  );
}