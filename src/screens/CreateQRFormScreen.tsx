import { StyleSheet } from "react-native";
import Background from "../components/Background";
import { Text } from "../components/Text";
import type { RootStackScreenProps } from "../navigation/types";
import { mS } from "../utils/responsive";

export function CreateQRFormScreen({ route }: RootStackScreenProps<"CreateQRFormScreen">) {
  return (
    <Background style={styles.container}>
      <Text size="md" weight="semiBold">CreateQRFormScreen</Text>
      <Text size="xs" color="textSecondary">Type: {route.params.type}</Text>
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
