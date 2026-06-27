import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { useAppTheme } from "../hooks/useAppTheme";
import { useAppDispatch, useAppSelector } from "../hooks/redux";
import { setThemeMode, type ThemeMode } from "../store/slices/themeSlice";
import { fontFamily, fontSize } from "../theme/typography";
import { spacing } from "../theme/spacing";
import type { ThemeColors } from "../theme/colors";

const THEME_MODE_CYCLE: ThemeMode[] = ["light", "dark", "system"];

const COLOR_SWATCH_KEYS: (keyof ThemeColors)[] = [
  "primary",
  "primaryLight",
  "primaryDark",
  "background",
  "surface",
  "surfaceVariant",
  "textPrimary",
  "textSecondary",
  "textDisabled",
  "border",
  "divider",
  "success",
  "error",
  "warning",
  "overlay",
];

const FONT_WEIGHT_SAMPLES: { label: string; family: string }[] = [
  { label: "Regular", family: fontFamily.Regular },
  { label: "Medium", family: fontFamily.Medium },
  { label: "SemiBold", family: fontFamily.SemiBold },
  { label: "Bold", family: fontFamily.Bold },
];

export function ThemeTestScreen() {
  const dispatch = useAppDispatch();
  const themeMode = useAppSelector((state) => state.theme.mode);
  const { mode, colors } = useAppTheme();

  function handleCycleThemeMode() {
    const nextIndex = (THEME_MODE_CYCLE.indexOf(themeMode) + 1) % THEME_MODE_CYCLE.length;
    dispatch(setThemeMode(THEME_MODE_CYCLE[nextIndex]));
  }

  return (
    <ScrollView
      style={{ backgroundColor: colors.background }}
      contentContainerStyle={styles.content}
    >
      <Text style={[styles.title, { color: colors.textPrimary, fontFamily: fontFamily.Bold }]}>
        Theme Test Screen
      </Text>
      <Text style={[styles.subtitle, { color: colors.textSecondary, fontFamily: fontFamily.Medium }]}>
        Mode: {themeMode} (resolved: {mode})
      </Text>

      <TouchableOpacity
        style={[styles.toggleButton, { backgroundColor: colors.primary }]}
        onPress={handleCycleThemeMode}
      >
        <Text style={[styles.toggleButtonText, { fontFamily: fontFamily.SemiBold }]}>
          Cycle Theme Mode
        </Text>
      </TouchableOpacity>

      <Text style={[styles.sectionTitle, { color: colors.textPrimary, fontFamily: fontFamily.SemiBold }]}>
        Colors
      </Text>
      <View style={styles.swatchGrid}>
        {COLOR_SWATCH_KEYS.map((key) => (
          <View key={key} style={styles.swatchItem}>
            <View
              style={[
                styles.swatch,
                { backgroundColor: colors[key], borderColor: colors.border },
              ]}
            />
            <Text style={[styles.swatchLabel, { color: colors.textSecondary, fontFamily: fontFamily.Regular }]}>
              {key}
            </Text>
          </View>
        ))}
      </View>

      <Text style={[styles.sectionTitle, { color: colors.textPrimary, fontFamily: fontFamily.SemiBold }]}>
        Font Weights
      </Text>
      <View style={[styles.fontSamples, { borderColor: colors.divider }]}>
        {FONT_WEIGHT_SAMPLES.map((sample) => (
          <Text
            key={sample.label}
            style={[
              styles.fontSampleText,
              { color: colors.textPrimary, fontFamily: sample.family },
            ]}
          >
            {sample.label} — The quick brown fox
          </Text>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: {
    padding: spacing.lg,
    paddingTop: spacing["3xl"],
    gap: spacing.md,
  },
  title: {
    fontSize: fontSize["2xl"],
  },
  subtitle: {
    fontSize: fontSize.base,
    marginBottom: spacing.md,
  },
  toggleButton: {
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.lg,
    borderRadius: 12,
    alignItems: "center",
    marginBottom: spacing.lg,
  },
  toggleButtonText: {
    color: "#FFFFFF",
    fontSize: fontSize.base,
  },
  sectionTitle: {
    fontSize: fontSize.lg,
    marginTop: spacing.md,
    marginBottom: spacing.sm,
  },
  swatchGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: spacing.md,
  },
  swatchItem: {
    width: 88,
    alignItems: "center",
    gap: spacing.xs,
  },
  swatch: {
    width: 56,
    height: 56,
    borderRadius: 8,
    borderWidth: 1,
  },
  swatchLabel: {
    fontSize: fontSize.xs,
    textAlign: "center",
  },
  fontSamples: {
    borderTopWidth: 1,
    paddingTop: spacing.md,
    gap: spacing.sm,
  },
  fontSampleText: {
    fontSize: fontSize.lg,
  },
});
