import {
  AntDesign,
  Entypo,
  EvilIcons,
  Feather,
  FontAwesome,
  FontAwesome5,
  FontAwesome6,
  Fontisto,
  Foundation,
  Ionicons,
  MaterialCommunityIcons,
  MaterialIcons,
  Octicons,
  SimpleLineIcons,
  Zocial,
} from "@expo/vector-icons";
import { FC } from "react";
import { StyleProp, ViewStyle } from "react-native";
import { useAppTheme } from "../hooks/useAppTheme";
import { ThemeColors } from "../theme/colors";

export type IconFamily =
  | "AntDesign"
  | "Entypo"
  | "EvilIcons"
  | "Feather"
  | "FontAwesome"
  | "FontAwesome5"
  | "FontAwesome6"
  | "Fontisto"
  | "Foundation"
  | "Ionicons"
  | "MaterialCommunityIcons"
  | "MaterialIcons"
  | "Octicons"
  | "SimpleLineIcons"
  | "Zocial";

type VectorIconProps = {
  family: IconFamily;
  name: string;
  size: number;
  color?: string | keyof ThemeColors;
  style?: StyleProp<ViewStyle>;
  onPress?: () => void;
};

const VectorIcon: FC<VectorIconProps> = ({ family, name, size, color, style, ...props }) => {
  const { colors } = useAppTheme();
  const iconColor = color ? (colors[color as keyof ThemeColors] ?? color) : undefined;

  const iconProps = { name: name as never, size, color: iconColor, style, ...props };

  switch (family) {
    case "AntDesign":
      return <AntDesign {...iconProps} />;
    case "Entypo":
      return <Entypo {...iconProps} />;
    case "EvilIcons":
      return <EvilIcons {...iconProps} />;
    case "Feather":
      return <Feather {...iconProps} />;
    case "FontAwesome":
      return <FontAwesome {...iconProps} />;
    case "FontAwesome5":
      return <FontAwesome5 {...iconProps} />;
    case "FontAwesome6":
      return <FontAwesome6 {...iconProps} />;
    case "Fontisto":
      return <Fontisto {...iconProps} />;
    case "Foundation":
      return <Foundation {...iconProps} />;
    case "Ionicons":
      return <Ionicons {...iconProps} />;
    case "MaterialCommunityIcons":
      return <MaterialCommunityIcons {...iconProps} />;
    case "MaterialIcons":
      return <MaterialIcons {...iconProps} />;
    case "Octicons":
      return <Octicons {...iconProps} />;
    case "SimpleLineIcons":
      return <SimpleLineIcons {...iconProps} />;
    case "Zocial":
      return <Zocial {...iconProps} />;
    default:
      return <MaterialCommunityIcons {...iconProps} />;
  }
};

export default VectorIcon;
