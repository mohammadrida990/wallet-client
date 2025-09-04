import { View, TouchableOpacity } from "react-native";
import React from "react";
import { THEMES } from "@/constants/xolors";
import { useTheme } from "@/context/ThemeContext";
import { Ionicons } from "@expo/vector-icons";

const ThemeSwitcher = () => {
  const { setTheme, themeName, theme } = useTheme();

  const themeKeys = Object.keys(THEMES) as (keyof typeof THEMES)[];
  const currentIndex = themeKeys.indexOf(themeName);

  const handleSwitch = () => {
    const nextIndex = (currentIndex + 1) % themeKeys.length;
    setTheme(themeKeys[nextIndex]);
  };

  return (
    <View>
      <TouchableOpacity
        onPress={handleSwitch}
        style={{
          margin: 5,
          padding: 10,
          borderRadius: 8,
          backgroundColor: theme.primary,
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Ionicons size={15} name="color-palette" color={theme.white} />
      </TouchableOpacity>
    </View>
  );
};

export default ThemeSwitcher;
