import { StyleSheet } from "react-native";
import Background from "../components/Background";
import { Text } from "../components/Text";
import type { RootStackScreenProps } from "../navigation/types";
import { mS } from "../utils/responsive";

export function ScanResultSheet({ route }: RootStackScreenProps<"ScanResultSheet">) {
  return (
    <Background style={styles.container}>
      <Text size="md" weight="semiBold">ScanResultSheet</Text>
      <Text size="xs" color="textSecondary">{route.params.data}</Text>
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
