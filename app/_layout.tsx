import Header from "@/components/common/Header";
import { Stack } from "expo-router";
import { StatusBar } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import "../global.css";

export default function RootLayout() {
  return (
    <SafeAreaView className="flex-1" edges={["top"]}>
      <StatusBar barStyle="dark-content" backgroundColor="#34368E" />
      <Stack
        screenOptions={{ headerShown: true, header: () => <Header /> }}
      ></Stack>
    </SafeAreaView>
  );
}
