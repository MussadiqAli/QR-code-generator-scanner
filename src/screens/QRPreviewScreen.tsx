import { StyleSheet } from "react-native";
import Background from "../components/Background";
import { Text } from "../components/Text";
import type { RootStackScreenProps } from "../navigation/types";
import { mS } from "../utils/responsive";

export function QRPreviewScreen({ route }: RootStackScreenProps<"QRPreviewScreen">) {
  return (
    <Background style={styles.container}>
      <Text size="md" weight="semiBold">QRPreviewScreen</Text>
      <Text size="xs" color="textSecondary">{route.params.qrValue}</Text>
    </Background>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    justifyContent: "center",
    gap: mS(12),
  },
});
