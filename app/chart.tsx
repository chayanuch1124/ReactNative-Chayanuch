import React from "react";
import { Dimensions, ScrollView, Text } from "react-native";
import { LineChart, PieChart, ProgressChart } from 'react-native-chart-kit';

export default function Chart() {
  const lineData = {
    labels: ["January", "February", "March", "April", "May", "June"],
    datasets: [
      {
        data: [20, 45, 28, 80, 99, 43],
        color: (opacity = 1) => `rgba(134, 65, 244, ${opacity})`,
        strokeWidth: 2,
      },
    ],
    legend: ["Rainy Days"],
  };

  const chartConfig = {
    backgroundColor: "#e26a00",
    backgroundGradientFrom: "#fb8c00",
    backgroundGradientTo: "#ffa726",
    decimalPlaces: 2,
    color: (opacity = 1) => `rgba(255, 255, 255, ${opacity})`,
    style: {
      borderRadius: 16,
    },
  };

  const screenWidth = Dimensions.get("window").width;

  const pieData = [
    {
      name: "Seoul",
      population: 21500000,
      color: "#f00",
      legendFontColor: "#7F7F7F",
      legendFontSize: 15,
    },
    {
      name: "Toronto",
      population: 2800000,
      color: "#0f0",
      legendFontColor: "#7F7F7F",
      legendFontSize: 15,
    },
    {
      name: "Beijing",
      population: 527612,
      color: "#00f",
      legendFontColor: "#7F7F7F",
      legendFontSize: 15,
    },
    {
      name: "New York",
      population: 8538000,
      color: "#ff0",
      legendFontColor: "#7F7F7F",
      legendFontSize: 15,
    },
  ];

  const progressData = {
    data: [0.6, 0.8, 0.4],
  };

  return (
    <ScrollView contentContainerStyle={{ padding: 10 }}>
      <Text style={{ fontSize: 20 }}>Bezier Line Chart</Text>
      <LineChart
        data={lineData}
        width={screenWidth - 20}
        height={220}
        chartConfig={chartConfig}
        bezier={true}
        style={{
          marginVertical: 10,
          borderRadius: 15,
        }}
      />

      <Text style={{ fontSize: 20, marginTop: 12 }}>Progress Chart</Text>
      <ProgressChart
        data={progressData}
        width={screenWidth - 20}
        height={140}
        strokeWidth={12}
        radius={32}
        chartConfig={chartConfig}
        style={{ marginVertical: 10 }}
      />

      <Text style={{ fontSize: 20, marginTop: 12 }}>Pie Chart</Text>
      <PieChart
        data={pieData}
        width={screenWidth - 20}
        height={220}
        chartConfig={chartConfig}
        accessor={"population"}
        backgroundColor={"transparent"}
        paddingLeft={"15"}
        absolute
        style={{ marginVertical: 10 }}
      />
    </ScrollView>
  );
}
