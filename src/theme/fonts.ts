import { useMemo } from "react";
import { StyleSheet } from "react-native";
import { useAppTheme } from "../hooks/useAppTheme";
import { mS } from "../utils/responsive";

const R = "Inter_400Regular";
const M = "Inter_500Medium";
const S = "Inter_600SemiBold";
const B = "Inter_700Bold";

const LINE_HEIGHT_RATIO = 1.4;

export const fontSizes = {
  "4xs": mS(10),
  "3xs": mS(12),
  "2xs": mS(13),
  xs: mS(14),
  sm: mS(16),
  md: mS(18),
  lg: mS(20),
  xl: mS(22),
  "2xl": mS(24),
  "3xl": mS(28),
  "4xl": mS(30),
  "5xl": mS(36),
} as const;

export const fontWeights = {
  regular: R,
  medium: M,
  semiBold: S,
  bold: B,
} as const;

export type FontSize = keyof typeof fontSizes;
export type FontWeight = keyof typeof fontWeights;

function p(size: FontSize, family: string, color: string) {
  const fs = fontSizes[size];
  return { fontFamily: family, fontSize: fs, lineHeight: fs * LINE_HEIGHT_RATIO, color };
}

function createFonts(textPrimary: string) {
  return StyleSheet.create({
    reg4xs: p("4xs", R, textPrimary), med4xs: p("4xs", M, textPrimary), semi4xs: p("4xs", S, textPrimary), bold4xs: p("4xs", B, textPrimary),
    reg3xs: p("3xs", R, textPrimary), med3xs: p("3xs", M, textPrimary), semi3xs: p("3xs", S, textPrimary), bold3xs: p("3xs", B, textPrimary),
    reg2xs: p("2xs", R, textPrimary), med2xs: p("2xs", M, textPrimary), semi2xs: p("2xs", S, textPrimary), bold2xs: p("2xs", B, textPrimary),
    regXs:  p("xs",  R, textPrimary), medXs:  p("xs",  M, textPrimary), semiXs:  p("xs",  S, textPrimary), boldXs:  p("xs",  B, textPrimary),
    regSm:  p("sm",  R, textPrimary), medSm:  p("sm",  M, textPrimary), semiSm:  p("sm",  S, textPrimary), boldSm:  p("sm",  B, textPrimary),
    regMd:  p("md",  R, textPrimary), medMd:  p("md",  M, textPrimary), semiMd:  p("md",  S, textPrimary), boldMd:  p("md",  B, textPrimary),
    regLg:  p("lg",  R, textPrimary), medLg:  p("lg",  M, textPrimary), semiLg:  p("lg",  S, textPrimary), boldLg:  p("lg",  B, textPrimary),
    regXl:  p("xl",  R, textPrimary), medXl:  p("xl",  M, textPrimary), semiXl:  p("xl",  S, textPrimary), boldXl:  p("xl",  B, textPrimary),
    reg2xl: p("2xl", R, textPrimary), med2xl: p("2xl", M, textPrimary), semi2xl: p("2xl", S, textPrimary), bold2xl: p("2xl", B, textPrimary),
    reg3xl: p("3xl", R, textPrimary), med3xl: p("3xl", M, textPrimary), semi3xl: p("3xl", S, textPrimary), bold3xl: p("3xl", B, textPrimary),
    reg4xl: p("4xl", R, textPrimary), med4xl: p("4xl", M, textPrimary), semi4xl: p("4xl", S, textPrimary), bold4xl: p("4xl", B, textPrimary),
    reg5xl: p("5xl", R, textPrimary), med5xl: p("5xl", M, textPrimary), semi5xl: p("5xl", S, textPrimary), bold5xl: p("5xl", B, textPrimary),
  });
}

export type FontPreset = ReturnType<typeof createFonts>;

export function useFonts() {
  const { colors } = useAppTheme();
  return useMemo(() => createFonts(colors.textPrimary), [colors.textPrimary]);
}
