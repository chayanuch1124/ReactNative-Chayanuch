import React, { useEffect, useState } from "react";
import { Text, View, StyleSheet, Dimensions } from "react-native";
import MapView, { Marker } from "react-native-maps";
import { FontAwesome } from "@expo/vector-icons";
import { getLocation } from "@/utils/gps";

export default function LocationQuiz() {
  const [location, setLocation] = useState<any>(null);
  const [users, setUsers] = useState<any[]>([]);

  // 1. ดึงตำแหน่งปัจจุบันของตัวเราเอง
  const onLoad = async () => {
    let loc = await getLocation();
    if (loc) {
      setLocation(loc);
    }
  };

  // 2. ดึงข้อมูลพิกัดของคนอื่นๆ จาก API
  const getUsers = async () => {
    try {
      let response = await fetch("https://ckartisan.com/api/location");
      let data = await response.json();
      setUsers(data);
    } catch (error) {
      console.log("Error fetching users:", error);
    }
  };

  useEffect(() => {
    onLoad();
    getUsers();
  }, []);

  return (
    <View style={{ flex: 1, flexDirection: "column" }}>
      {/* ส่วนแสดงข้อมูลด้านบน */}
      <Text style={{ padding: 5, fontSize: 12 }}>
        {location ? new Date(location.timestamp).toString() : "-"}
      </Text>
      
      <View style={styles.infoBar}>
        <View style={styles.infoColumn}>
          <Text style={styles.label}>Lat/Lon</Text>
          <Text style={styles.value}>{location?.coords.latitude ?? "-"}</Text>
          <Text style={styles.value}>{location?.coords.longitude ?? "-"}</Text>
        </View>
        <View style={styles.infoColumn}>
          <Text style={styles.label}>Speed / Accuracy</Text>
          <Text style={styles.value}>
            {location ? (location.coords.speed * 3.6).toFixed(0) : "0"} km/h
          </Text>
          <Text style={styles.value}>
            {location ? location.coords.accuracy.toFixed(0) : "0"} m.
          </Text>
        </View>
      </View>

      {/* ส่วนแผนที่และ Marker ทั้งหมด */}
      <View style={{ flex: 1 }}>
        <MapView
          style={{ width: '100%', height: '100%' }}
          initialRegion={{
            latitude: 14.071,
            longitude: 100.608,
            latitudeDelta: 0.05,
            longitudeDelta: 0.05,
          }}
          showsUserLocation={true}
        >
          {/* วนลูปสร้างหมุดคนจากข้อมูล API */}
          {users.map((item: any, index: number) => (
            <Marker
              key={index}
              coordinate={{
                latitude: Number(item.latitude),
                longitude: Number(item.longitude),
              }}
              title={item.user_id} // แสดงชื่อ user_id เมื่อกดที่ Icon
            >
              {/* เปลี่ยนหมุดเป็นรูปคน */}
              <FontAwesome name="user" size={30} color="#FF5252" />
            </Marker>
          ))}
        </MapView>
      </View>
    </View>
  );
}

// สไตล์ตกแต่ง UI ด้านบน
const styles = StyleSheet.create({
  infoBar: {
    flexDirection: "row",
    height: 80,
    backgroundColor: "#50E3C2",
    paddingVertical: 10,
  },
  infoColumn: {
    flex: 1,
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
  },
  label: {
    fontSize: 14,
    fontWeight: "bold",
    marginBottom: 2,
  },
  value: {
    fontSize: 14,
  },
});