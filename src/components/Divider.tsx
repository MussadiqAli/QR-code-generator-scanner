import { FC } from "react";
import { StyleSheet, View, ViewStyle } from "react-native";
import { useAppTheme } from "../hooks/useAppTheme";
import { spacingValues } from "./Layout";
import { Text } from "./Text";

type DividerProps = {
  style?: ViewStyle;
};

export const Divider: FC<DividerProps> = ({ style }) => {
  const { colors } = useAppTheme();
  return (
    <View
      style={[{ height: StyleSheet.hairlineWidth, backgroundColor: colors.divider }, style]}
    />
  );
};

type DividerTextProps = {
  text: string;
  style?: ViewStyle;
};

export const DividerText: FC<DividerTextProps> = ({ text, style }) => {
  const { colors } = useAppTheme();
  const line: ViewStyle = {
    flex: 1,
    height: StyleSheet.hairlineWidth,
    backgroundColor: colors.divider,
  };

  return (
    <View
      style={[
        { flexDirection: "row", alignItems: "center", gap: spacingValues.sm },
        style,
      ]}
    >
      <View style={line} />
      <Text size="3xs" color="textSecondary">
        {text}
      </Text>
      <View style={line} />
    </View>
  );
};
