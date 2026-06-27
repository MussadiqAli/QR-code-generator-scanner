import { StyleSheet } from "react-native";
import Background from "../components/Background";
import { Text } from "../components/Text";
import type { RootStackScreenProps } from "../navigation/types";

export function ScannerScreen({}: RootStackScreenProps<"ScannerScreen">) {
  return (
    <Background style={styles.container}>
      <Text size="md" weight="semiBold">ScannerScreen</Text>
    </Background>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    justifyContent: "center",
  },
});
