import React, { useEffect, useState } from "react";
import { View, Text, FlatList, Image, Dimensions } from "react-native";

// URL สำหรับดึงข้อมูล Upcoming Events
// const EVENT_URL = "https://raw.githubusercontent.com/arc6828/myreactnative/master/assets/json/events.json";

export default function Event(props: any) {
  // 1. สร้าง State เพื่อเก็บข้อมูล Events ที่โหลดมา โดยมีค่าเริ่มต้นเป็น Array ว่าง
  const [onlineEvents, setOnlineEvents] = useState([]);

  // 2. ฟังก์ชัน Fetch ข้อมูลจาก URL
  const loadOnlineEvents = async () => {
    try {
      let response = await fetch("https://raw.githubusercontent.com/arc6828/myreactnative/master/assets/json/events.json");
      let data = await response.json(); // แปลง Text เป็น JSON Object
      // 3. บันทึกข้อมูลที่ได้ลงใน State
      setOnlineEvents(data);
    } catch (error) {
      console.error("ERROR fetching events:", error);
    }
  };

  // 4. ใช้ useEffect เพื่อเรียก loadOnlineEvents() เพียงครั้งเดียวเมื่อ Component ถูกโหลด
  useEffect(() => {
    loadOnlineEvents();
  }, []);

  // โครงสร้าง Item (Event Card) ตามที่ระบุในโจทย์ 
  const renderEventItem = ({ item, index }: { item: any; index: number }) => {
    // กำหนดความกว้างของรูปให้เหมาะสม เช่น กว้าง 80% ของจอ และลบ margin ออกไป
    const screenWidth = Dimensions.get("screen").width;
    // ปรับความกว้างให้เล็กกว่าจอเพื่อแสดงผลหลาย Item
    const itemWidth = screenWidth * 0.7; 

    return (
      // View (marginRight)
      <View style={{ marginRight: 10, width: itemWidth }}>
        {/* Image (width, height, borderTopLeftRadius, borderTopRightRadius) */}
        <Image
          style={{
            width: itemWidth,
            height: 150,
            borderTopLeftRadius: 10,
            borderTopRightRadius: 10,
          }}
          source={{ uri: item.uri }}
        />
        {/* View (row, borderBottomLeftRadius, borderBottomRightRadius, borderWidth, borderColor) */}
        <View
          style={{
            flexDirection: "row",
            borderBottomLeftRadius: 10,
            borderBottomRightRadius: 10,
            borderWidth: 1,
            borderColor: "lightgray",
            backgroundColor: "white",
            paddingHorizontal: 5
          }}
        >
          {/* View (padding) - ส่วนวันที่ */}
          <View style={{ padding: 10, alignItems: 'center' }}>
            <Text style={{ fontSize: 14, color: "red", textAlign: "center", fontWeight: "bold" }}>
              {item.month}
            </Text>
            <Text style={{ fontSize: 24, color: "black", textAlign: "center", fontWeight: "bold" }}>
              {item.date}
            </Text>
          </View>

          {/* View (padding) - ส่วนรายละเอียด Event */}
          <View style={{ padding: 10, justifyContent: 'center' }}>
            <Text style={{ fontSize: 16, color: "black", fontWeight: "bold" }}>
              {item.title}
            </Text>
            <Text style={{ fontSize: 12, color: "gray" }}>{item.datetime}</Text>
            <Text style={{ fontSize: 12, color: "gray" }}>{item.place}</Text>
          </View>
        </View>
      </View>
    );
  };

  return (
    <View style={props.style}>
      <Text style={{ fontSize: 20 }}>Up Coming Events</Text>
      <Text style={{ color: "grey", marginVertical: 5 }}>
        What's the Worst That Could Happend
      </Text>
      {/* FlatList สำหรับแสดงผล Events ในแนวนอน */}
      <FlatList
        horizontal={true}
        data={onlineEvents}
        renderItem={renderEventItem}
        keyExtractor={(item: any) => item.id}
        style={{ marginTop: 10 }}
      />
    </View>
  );
}