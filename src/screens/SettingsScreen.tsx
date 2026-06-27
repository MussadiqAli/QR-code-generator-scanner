import { StyleSheet, TouchableOpacity } from "react-native";
import Background from "../components/Background";
import { Text } from "../components/Text";
import { useAppDispatch } from "../hooks/redux";
import { useAppTheme } from "../hooks/useAppTheme";
import type { MainTabScreenProps } from "../navigation/types";
import { setThemeMode, type ThemeMode } from "../store/slices/themeSlice";
import { mS } from "../utils/responsive";

const THEME_CYCLE: ThemeMode[] = ["light", "dark", "system"];

export function SettingsScreen({}: MainTabScreenProps<"Settings">) {
  const { colors, mode } = useAppTheme();
  const dispatch = useAppDispatch();

  function cycleTheme() {
    const next = THEME_CYCLE[(THEME_CYCLE.indexOf(mode) + 1) % THEME_CYCLE.length];
    dispatch(setThemeMode(next));
  }

  return (
    <Background style={styles.container}>
      <Text size="md" weight="semiBold">SettingsScreen</Text>
      <TouchableOpacity
        style={[styles.button, { backgroundColor: colors.primary }]}
        onPress={cycleTheme}
      >
        <Text size="xs" weight="semiBold" color="#fff">
          Theme: {mode}
        </Text>
      </TouchableOpacity>
    </Background>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    justifyContent: "center",
    gap: mS(20),
  },
  button: {
    paddingHorizontal: mS(24),
    paddingVertical: mS(12),
    borderRadius: mS(8),
  },
});
