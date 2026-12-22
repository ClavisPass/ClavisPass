import { createNativeStackNavigator } from "@react-navigation/native-stack";

import ToolsScreen from "../../../screens/ToolsScreen";
import PasswordGeneratorScreen from "../../../screens/PasswordGeneratorScreen";
import KeyGeneratorScreen from "../../../screens/KeyGeneratorScreen";
import HashCalculatorScreen from "../../../screens/HashCalculatorScreen";
import ConverterScreen from "../../../screens/ConverterScreen";
import TotpTesterScreen from "../../../screens/TotpTesterScreen";
import QrGeneratorScreen from "../../../screens/QrGeneratorScreen";
import AnalysisScreen from "../../../screens/AnalysisScreen";
import AnalysisDetailScreen from "../../../screens/AnalysisDetailScreen";
import IdentitiesScreen from "../../../screens/IdentitiesScreen";
import IdentityDetailScreen from "../../../screens/IdentityDetailScreen";
import { ToolsStackParamList } from "../model/types";

const Stack = createNativeStackNavigator<ToolsStackParamList>();

export default function ToolsStack() {
  return (
    <Stack.Navigator
      initialRouteName="Tools"
      screenOptions={{ headerShown: false, animation: "fade" }}
    >
      <Stack.Screen name="Tools" component={ToolsScreen} />
      <Stack.Screen name="PasswordGenerator" component={PasswordGeneratorScreen} />
      <Stack.Screen name="KeyGenerator" component={KeyGeneratorScreen} />
      <Stack.Screen name="HashCalculator" component={HashCalculatorScreen} />
      <Stack.Screen name="Converter" component={ConverterScreen} />
      <Stack.Screen name="TotpTester" component={TotpTesterScreen} />
      <Stack.Screen name="QrGenerator" component={QrGeneratorScreen} />
      <Stack.Screen name="Analysis" component={AnalysisScreen} />
      <Stack.Screen name="AnalysisDetail" component={AnalysisDetailScreen} />
      <Stack.Screen name="Identities" component={IdentitiesScreen} />
      <Stack.Screen name="IdentityDetail" component={IdentityDetailScreen} />
    </Stack.Navigator>
  );
}
