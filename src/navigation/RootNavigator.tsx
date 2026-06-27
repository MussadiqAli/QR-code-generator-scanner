import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { CreateQRFormScreen } from "../screens/CreateQRFormScreen";
import { QRPreviewScreen } from "../screens/QRPreviewScreen";
import { ScannerScreen } from "../screens/ScannerScreen";
import { ScanResultSheet } from "../screens/ScanResultSheet";
import { SplashScreen } from "../screens/SplashScreen";
import { MainTabs } from "./MainTabs";
import type { RootStackParamList } from "./types";

const Stack = createNativeStackNavigator<RootStackParamList>();

export function RootNavigator() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }} initialRouteName="Splash">
      <Stack.Screen name="Splash" component={SplashScreen} />
      <Stack.Screen name="MainTabs" component={MainTabs} />
      <Stack.Screen
        name="ScannerScreen"
        component={ScannerScreen}
        options={{ presentation: "fullScreenModal" }}
      />
      <Stack.Screen
        name="ScanResultSheet"
        component={ScanResultSheet}
        options={{ presentation: "modal" }}
      />
      <Stack.Screen name="CreateQRFormScreen" component={CreateQRFormScreen} />
      <Stack.Screen name="QRPreviewScreen" component={QRPreviewScreen} />
    </Stack.Navigator>
  );
}
