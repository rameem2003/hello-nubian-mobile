import React from "react";
import { StyleSheet, Text, View } from "react-native";

const Header = () => {
  return (
    <View className="py-[18px] px-[11px] text-center bg-primary w-full items-center flex flex-row justify-between">
      <Text
        style={{ fontFamily: "Oswald-Bold" }}
        className="text-[25px] text-white  text-center"
      >
        Welcome CSE NUBian
      </Text>

      {/* <TouchableOpacity onPress={() => navigate.navigate('SERVICES')}>
        <Icon name="dots-grid" size={25} color="white" />
      </TouchableOpacity> */}
    </View>
  );
};

export default Header;

const styles = StyleSheet.create({});
