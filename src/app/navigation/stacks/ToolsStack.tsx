import { createNativeStackNavigator } from "@react-navigation/native-stack";

import ToolsScreen from "../../../screens/ToolsScreen";
import PasswordGeneratorScreen from "../../../screens/PasswordGeneratorScreen";
import KeyGeneratorScreen from "../../../screens/KeyGeneratorScreen";
import HashCalculatorScreen from "../../../screens/HashCalculatorScreen";
import ConverterScreen from "../../../screens/ConverterScreen";
import TotpTesterScreen from "../../../screens/TotpTesterScreen";
import QrGeneratorScreen from "../../../screens/QrGeneratorScreen";
import PasswordStrengthScreen from "../../../screens/PasswordStrengthScreen";
import LeakCheckScreen from "../../../screens/LeakCheckScreen";
import PolicyCheckerScreen from "../../../screens/PolicyCheckerScreen";
import TextEncryptScreen from "../../../screens/TextEncryptScreen";
import TotpSecretGeneratorScreen from "../../../screens/TotpSecretGeneratorScreen";
import PinGeneratorScreen from "../../../screens/PinGeneratorScreen";
import RandomGeneratorScreen from "../../../screens/RandomGeneratorScreen";
import UsernameGeneratorScreen from "../../../screens/UsernameGeneratorScreen";
import EmailAliasScreen from "../../../screens/EmailAliasScreen";
import JwtDecoderScreen from "../../../screens/JwtDecoderScreen";
import FileHashScreen from "../../../screens/FileHashScreen";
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
      <Stack.Screen name="PasswordStrength" component={PasswordStrengthScreen} />
      <Stack.Screen name="LeakCheck" component={LeakCheckScreen} />
      <Stack.Screen name="PolicyChecker" component={PolicyCheckerScreen} />
      <Stack.Screen name="TextEncrypt" component={TextEncryptScreen} />
      <Stack.Screen name="TotpSecretGenerator" component={TotpSecretGeneratorScreen} />
      <Stack.Screen name="PinGenerator" component={PinGeneratorScreen} />
      <Stack.Screen name="RandomGenerator" component={RandomGeneratorScreen} />
      <Stack.Screen name="UsernameGenerator" component={UsernameGeneratorScreen} />
      <Stack.Screen name="EmailAlias" component={EmailAliasScreen} />
      <Stack.Screen name="JwtDecoder" component={JwtDecoderScreen} />
      <Stack.Screen name="FileHash" component={FileHashScreen} />
    </Stack.Navigator>
  );
}
