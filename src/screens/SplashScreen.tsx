import { useEffect } from "react";
import { Image, StyleSheet } from "react-native";
import Background from "../components/Background";
import { Text } from "../components/Text";
import type { RootStackScreenProps } from "../navigation/types";
import { mS } from "../utils/responsive";

export function SplashScreen({ navigation }: RootStackScreenProps<"Splash">) {
  useEffect(() => {
    const timer = setTimeout(() => {
      navigation.replace("MainTabs");
    }, 1200);
    return () => clearTimeout(timer);
  }, [navigation]);

  return (
    <Background style={styles.container}>
      <Image
        source={require("../../assets/splash-icon.png")}
        style={styles.logo}
        resizeMode="contain"
      />
      <Text size="2xl" weight="bold" align="center">
        QR Studio
      </Text>
      <Text size="xs" color="textSecondary" align="center">
        Generate & Scan with ease
      </Text>
    </Background>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    justifyContent: "center",
    gap: mS(12),
  },
  logo: {
    width: mS(100),
    height: mS(100),
    marginBottom: mS(8),
  },
});
