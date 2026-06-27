import { FC, ReactNode } from "react";
import { StyleProp, StyleSheet, View, ViewStyle } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useAppTheme } from "../hooks/useAppTheme";
import { ThemeColors } from "../theme/colors";

type BackgroundProps = {
  children?: ReactNode;
  color?: string | keyof ThemeColors;
  statusBar?: boolean;
  style?: StyleProp<ViewStyle>;
};

const Background: FC<BackgroundProps> = ({
  children,
  color,
  statusBar = false,
  style,
}) => {
  const { colors } = useAppTheme();
  const { top } = useSafeAreaInsets();

  const backgroundColor = color
    ? ((colors[color as keyof ThemeColors] ?? color) as string)
    : colors.background;

  return (
    <View
      style={[
        styles.root,
        { backgroundColor, paddingTop: statusBar ? top : 0 },
        style,
      ]}
    >
      {children}
    </View>
  );
};

export default Background;

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
});
