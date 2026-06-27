import { Dimensions, Platform, PlatformIOSStatic } from "react-native";

const GUIDELINE_BASE_WIDTH = 350;
const GUIDELINE_BASE_HEIGHT = 680;

const isTablet =
  (Platform.OS === "ios" && (Platform as PlatformIOSStatic).isPad) ||
  (Platform.OS === "android" &&
    Math.min(Dimensions.get("window").width, Dimensions.get("window").height) >= 600);

export const hS = (size: number): number => {
  const { width, height } = Dimensions.get("window");
  return (Math.min(width, height) / GUIDELINE_BASE_WIDTH) * size;
};

export const vS = (size: number): number => {
  const { width, height } = Dimensions.get("window");
  return (Math.max(width, height) / GUIDELINE_BASE_HEIGHT) * size;
};

export const mS = (size: number, factor: number = 0.5): number => {
  const adjusted = size * (isTablet ? 0.8 : 0.9);
  const scaledSize = hS(adjusted);
  return adjusted + (scaledSize - adjusted) * factor;
};
