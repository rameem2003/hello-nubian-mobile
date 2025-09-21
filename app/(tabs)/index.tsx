import { Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Index() {
  return (
    <View className="flex flex-col bg-white">
      <Text className="text-red-500 text-2xl">Hello, World!</Text>
      <SafeAreaView className="flex-1 bg-white"></SafeAreaView>
    </View>
  );
}
