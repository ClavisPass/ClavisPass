import { createNativeStackNavigator } from "@react-navigation/native-stack";

import WalletScreen from "../../../screens/WalletScreen";
import { WalletStackParamList } from "../model/types";

const Stack = createNativeStackNavigator<WalletStackParamList>();

export default function WalletStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false, animation: "fade" }}>
      <Stack.Screen name="Wallet" component={WalletScreen} />
    </Stack.Navigator>
  );
}
