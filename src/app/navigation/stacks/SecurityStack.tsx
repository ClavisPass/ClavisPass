import { createNativeStackNavigator } from "@react-navigation/native-stack";

import SecurityScreen from "../../../screens/SecurityScreen";
import AnalysisScreen from "../../../screens/AnalysisScreen";
import AnalysisDetailScreen from "../../../screens/AnalysisDetailScreen";
import IdentitiesScreen from "../../../screens/IdentitiesScreen";
import IdentityDetailScreen from "../../../screens/IdentityDetailScreen";
import { SecurityStackParamList } from "../model/types";

const Stack = createNativeStackNavigator<SecurityStackParamList>();

export default function SecurityStack() {
  return (
    <Stack.Navigator
      initialRouteName="Security"
      screenOptions={{ headerShown: false, animation: "fade" }}
    >
      <Stack.Screen name="Security" component={SecurityScreen} />
      <Stack.Screen name="Analysis" component={AnalysisScreen} />
      <Stack.Screen name="AnalysisDetail" component={AnalysisDetailScreen} />
      <Stack.Screen name="Identities" component={IdentitiesScreen} />
      <Stack.Screen name="IdentityDetail" component={IdentityDetailScreen} />
    </Stack.Navigator>
  );
}
