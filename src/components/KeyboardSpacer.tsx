import { FC } from "react";
import { Platform, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useKeyboardHeight } from "../hooks/useKeyboardHeight";

type KeyboardSpacerProps = {
  adjustForSafeArea?: boolean;
  offset?: number;
};

export const KeyboardSpacer: FC<KeyboardSpacerProps> = ({
  adjustForSafeArea = Platform.OS === "ios",
  offset = 0,
}) => {
  const keyboardHeight = useKeyboardHeight();
  const { bottom } = useSafeAreaInsets();

  const height = Math.max(
    (adjustForSafeArea ? keyboardHeight - bottom : keyboardHeight) + offset,
    0
  );

  return <View style={{ height }} />;
};
