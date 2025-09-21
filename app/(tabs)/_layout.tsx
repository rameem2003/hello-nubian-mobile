import Entypo from "@expo/vector-icons/Entypo";
import FontAwesome from "@expo/vector-icons/FontAwesome";
import FontAwesome5 from "@expo/vector-icons/FontAwesome5";
import { Tabs } from "expo-router";
import React from "react";

const _layout = () => {
  // const isAuthenticated = true; // Replace with actual login state logic
  // if (!isAuthenticated) return <Redirect href="/Sign-up" />;

  //   const TabIcon = ({ title, icon, focused }: any) => (
  //     <View className="tab-icon flex-1 flex-col items-center justify-center">
  //       <Image
  //         source={icon}
  //         className="size-7"
  //         resizeMode="contain"
  //         tintColor={focused ? "#FE8C00" : "#5D5F6D"}
  //       />
  //       <Text
  //         className={`text-sm font-quicksand-semibold text-center  ${focused ? "text-primary" : "text-gray-200"}`}
  //       >
  //         {title}
  //       </Text>
  //     </View>
  //   );

  return (
    <Tabs
      initialRouteName="index"
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveBackgroundColor: "#34368E",
        tabBarActiveTintColor: "#fff",
        tabBarInactiveTintColor: "#000",
        tabBarShowLabel: false,
        tabBarIconStyle: {
          flex: 1,
          justifyContent: "center",
          alignItems: "center",
        },
        tabBarStyle: {
          paddingBottom: 0,
          borderTopLeftRadius: 50,
          borderTopRightRadius: 50,
          borderBottomLeftRadius: 50,
          borderBottomRightRadius: 50,
          marginHorizontal: 20,
          height: 60,
          position: "absolute",
          bottom: 10,
          backgroundColor: "white",
          shadowColor: "#1a1a1a",
          shadowOffset: { width: 0, height: 2 },
          shadowOpacity: 0.1,
          shadowRadius: 4,
          elevation: 5,
          overflow: "hidden",
        },
      })}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Home",
          tabBarIcon: ({ focused }) => (
            <Entypo name="home" size={24} color={focused ? "#fff" : "#000"} />
          ),
        }}
      />
      <Tabs.Screen
        name="teachers"
        options={{
          title: "TEACHERS",
          tabBarIcon: ({ focused }) => (
            <FontAwesome5
              name="user-graduate"
              size={24}
              color={focused ? "#fff" : "#000"}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="students"
        options={{
          title: "STUDENTS",
          tabBarIcon: ({ focused }) => (
            <FontAwesome5
              name="users"
              size={24}
              color={focused ? "#fff" : "#000"}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="cover"
        options={{
          title: "COVER",
          tabBarIcon: ({ focused }) => (
            <FontAwesome
              name="file-pdf-o"
              size={24}
              color={focused ? "#fff" : "#000"}
            />
          ),
        }}
      />
    </Tabs>
  );
};

export default _layout;
