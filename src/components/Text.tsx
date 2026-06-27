import { FC } from "react";
import { Text as RNText, TextProps as RNTextProps, TextStyle } from "react-native";
import { useAppTheme } from "../hooks/useAppTheme";
import { ThemeColors } from "../theme/colors";
import { FontSize, FontWeight, fontSizes, fontWeights } from "../theme/fonts";

export type { FontSize, FontWeight };

const LINE_HEIGHT_RATIO = 1.4;

type TextProps = RNTextProps & {
  weight?: FontWeight;
  size?: FontSize;
  color?: string | keyof ThemeColors;
  align?: "center" | "left" | "right";
  leading?: FontSize | "none";
};

export const Text: FC<TextProps> = ({
  weight = "regular",
  size = "sm",
  color = "textPrimary",
  align,
  leading,
  style,
  ...props
}) => {
  const { colors } = useAppTheme();

  const fs = fontSizes[size];
  const resolvedColor = (colors[color as keyof ThemeColors] ?? color) as string;

  const textStyle: TextStyle = {
    fontFamily: fontWeights[weight],
    fontSize: fs,
    lineHeight: fs * LINE_HEIGHT_RATIO,
    color: resolvedColor,
  };

  if (align) textStyle.textAlign = align;
  if (leading) textStyle.lineHeight = leading === "none" ? fs : fontSizes[leading];

  return <RNText style={[textStyle, style]} {...props} />;
};
