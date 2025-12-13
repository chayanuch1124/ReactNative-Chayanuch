import React, { useState } from "react";
import { Button, Text, TextInput, TouchableOpacity, View } from "react-native";
// 1. Import ไอคอนมาใช้ (ถ้าใช้ Expo)
import { FontAwesome } from "@expo/vector-icons"; 

export default function Bmi() {
  

  // 2. [Initial] สร้าง State สำหรับนับจำนวนหัวใจ เริ่มต้นที่ 0
  const [like, setLike] = useState(0);
  console.log("STATE : ", like );

  

  
  // ฟังก์ชันสำหรับกดหัวใจแล้วเลขเพิ่ม
  const onPressHeart = () => {
    setLike(like + 1);
  };

  return (
    // เปลี่ยน View นอกสุดให้ flex: 1 เพื่อให้จัดหน้าจอได้เต็มพื้นที่ (Optional)
     
     
      <View
        style={{
            marginTop: 20,
            padding: 40,
            flexDirection: "row", // จัดเรียงแนวนอน
            justifyContent: "space-around", // กระจาย Icon กับ ตัวเลขให้อยู่ห่างกัน
            alignItems: "center"
        }}
      >
          <TouchableOpacity onPress={onPressHeart}>
            {/* ใช้ FontAwesome ตามคำใบ้ */}
            <FontAwesome name="heart" size={40} color="orange" />
          </TouchableOpacity>
          
          <Text style={{ fontSize: 40 }}>{like}</Text>
      </View>
      
    
  );
}