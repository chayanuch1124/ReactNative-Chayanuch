import React from "react";
import { View, Text, StyleSheet, Image, ScrollView, SafeAreaView, DimensionValue } from "react-native";
import { Ionicons } from "@expo/vector-icons";

// 1. สร้าง Interface เพื่อกำหนดว่าใน Object มีค่าอะไรบ้าง
interface RatingItem {
  stars: number;
  width: DimensionValue; // ใช้ DimensionValue เพื่อบอกว่าเป็นค่าความกว้างที่ถูกต้อง (เช่น "50%", 100)
}

export default function Review() {
  // 2. กำหนด Type ให้ตัวแปรนี้ว่าเป็น Array ของ RatingItem
  const ratingData: RatingItem[] = [
    { stars: 5, width: "5%" },
    { stars: 4, width: "10%" },
    { stars: 3, width: "40%" },
    { stars: 2, width: "60%" },
    { stars: 1, width: "15%" },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* ===== Header ===== */}
        <View style={styles.header}>
          <Ionicons name="arrow-back" size={24} color="#ff5a3c" />
          <Text style={styles.headerTitle}>Reviews</Text>
          <Text style={styles.replay}>Replay</Text>
        </View>

        {/* ===== Rating Summary ===== */}
        <View style={styles.ratingContainer}>
          {/* Left Side: Score */}
          <View style={styles.ratingLeft}>
            <Text style={styles.ratingNumber}>4.7</Text>
            <Text style={styles.outOf}>out of 5</Text>
          </View>

          {/* Right Side: Bars */}
          <View style={styles.ratingRight}>
            {ratingData.map((item, index) => (
              <View key={index} style={styles.ratingRow}>
                {/* กลุ่มดาวสีเทา (ชิดขวา) */}
                <View style={styles.starsWrapper}>
                  {[...Array(item.stars)].map((_, i) => (
                    <Ionicons
                      key={i}
                      name="star"
                      size={10}
                      color="#999"
                      style={styles.starIcon}
                    />
                  ))}
                </View>

                {/* เส้นบาร์ */}
                <View style={styles.barBackground}>
                  {/* ตรงนี้ error จะหายไปเพราะเรากำหนด Type แล้ว */}
                  <View style={[styles.barFill, { width: item.width }]} />
                </View>
              </View>
            ))}
            
            {/* จำนวนคนโหวต */}
            <View style={styles.totalRatingContainer}>
                <Text style={styles.totalRatingText}>25 Ratings</Text>
            </View>
          </View>
        </View>

        {/* ===== Review Card 1 ===== */}
        <View style={styles.card}>
          <View style={styles.profileRow}>
            <Image
              source={{ uri: "https://i.pravatar.cc/150?u=a042581f4e29026704d" }}
              style={styles.avatar}
            />
            <View style={styles.profileInfo}>
              <Text style={styles.name}>Grigoriy Kozhukhov</Text>
              <View style={styles.cardStarRow}>
                {[...Array(4)].map((_, i) => (
                  <Ionicons key={i} name="star" size={14} color="#f5c518" />
                ))}
                <Ionicons name="star-outline" size={14} color="#ccc" />
              </View>
            </View>
            <Text style={styles.date}>Jun 2018</Text>
          </View>

          <Text style={styles.reviewTitle}>Nice Place</Text>
          <Text style={styles.reviewText}>
            Andaz Tokyo Toranomon Hills is one of the newest luxury hotels in
            Tokyo. Located in one of the uprising areas of Tokyo
          </Text>
        </View>

        {/* ===== Review Card 2 ===== */}
        <View style={styles.card}>
          <View style={styles.profileRow}>
            <Image
              source={{ uri: "https://i.pravatar.cc/150?u=a042581f4e29026704e" }}
              style={styles.avatar}
            />
            <View style={styles.profileInfo}>
              <Text style={styles.name}>Ea Tipene</Text>
              <View style={styles.cardStarRow}>
                {[...Array(4)].map((_, i) => (
                  <Ionicons key={i} name="star" size={14} color="#f5c518" />
                ))}
                <Ionicons name="star-outline" size={14} color="#ccc" />
              </View>
            </View>
            <Text style={styles.date}>Jun 2018</Text>
          </View>

          <Text style={styles.reviewTitle}>Great for families</Text>
          <Text style={styles.reviewText}>
            Andaz Tokyo Toranomon Hills is one of the newest luxury hotels in
            Tokyo. Located in one of the uprising areas of Tokyo
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  scrollContent: {
    paddingBottom: 20,
  },
  
  // Header
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 15,
  },
  headerTitle: {
    fontSize: 17,
    fontWeight: "400",
    color: "#333",
  },
  replay: {
    color: "#ff5a3c",
    fontSize: 16,
    fontWeight: "400",
  },

  // Rating Summary Section
  ratingContainer: {
    flexDirection: "row",
    paddingHorizontal: 20,
    marginBottom: 20,
    alignItems: "flex-start",
  },
  ratingLeft: {
    alignItems: "center",
    marginRight: 25,
    paddingTop: 5,
  },
  ratingNumber: {
    fontSize: 48,
    fontWeight: "300",
    color: "#ff5a3c",
    lineHeight: 52,
  },
  outOf: {
    color: "#888",
    fontSize: 12,
    fontWeight: "500",
  },

  ratingRight: {
    flex: 1,
    paddingTop: 8,
  },
  ratingRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 4,
    height: 12,
  },
  starsWrapper: {
    flexDirection: "row",
    justifyContent: "flex-end",
    width: 60, 
    marginRight: 8,
  },
  starIcon: {
    marginLeft: 1,
  },
  barBackground: {
    flex: 1,
    height: 2,
    backgroundColor: "#f0f0f0",
    borderRadius: 1,
    overflow: 'hidden',
  },
  barFill: {
    height: "100%",
    backgroundColor: "#ff5a3c",
    borderRadius: 1,
  },
  totalRatingContainer: {
      alignItems: 'flex-end',
      marginTop: 4,
  },
  totalRatingText: {
    fontSize: 15,
    fontWeight: "800",
    color: "#333",
  },

  // Review Cards
  card: {
    backgroundColor: "#f9f9f9",
    marginHorizontal: 20,
    marginBottom: 15,
    padding: 16,
    borderRadius: 8,
  },
  profileRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 10,
  },
  avatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    marginRight: 12,
  },
  profileInfo: {
    flex: 1,
  },
  name: {
    fontWeight: "700",
    fontSize: 14,
    color: "#222",
    marginBottom: 2,
  },
  cardStarRow: {
    flexDirection: "row",
  },
  date: {
    fontSize: 12,
    color: "#aaa",
    alignSelf: 'flex-start',
    marginTop: 2,
  },
  reviewTitle: {
    fontWeight: "700",
    fontSize: 14,
    color: "#222",
    marginBottom: 6,
  },
  reviewText: {
    fontSize: 13,
    color: "#777",
    lineHeight: 18,
  },
});