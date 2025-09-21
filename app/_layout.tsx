import Header from "@/components/common/Header";
import { Stack } from "expo-router";
import "../global.css";

export default function RootLayout() {
  return (
    <Stack
      screenOptions={{ headerShown: true, header: () => <Header /> }}
    ></Stack>
  );
}
