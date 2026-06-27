import { useColorScheme } from "react-native";
import { darkColors, lightColors, type ThemeColors } from "../theme/colors";
import { useAppSelector } from "./redux";

export type ResolvedThemeMode = "light" | "dark";

export type ResolvedTheme = {
  mode: ResolvedThemeMode;
  colors: ThemeColors;
};

export function useAppTheme(): ResolvedTheme {
  const themeMode = useAppSelector((state) => state.theme.mode);
  const systemScheme = useColorScheme();

  const mode: ResolvedThemeMode =
    themeMode === "system" ? (systemScheme === "dark" ? "dark" : "light") : themeMode;

  return {
    mode,
    colors: mode === "dark" ? darkColors : lightColors,
  };
}
