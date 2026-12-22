import React from "react";
import { ScrollView, View } from "react-native";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import { useTranslation } from "react-i18next";

import AnimatedContainer from "../shared/components/container/AnimatedContainer";
import FocusAwareStatusBar from "../shared/components/FocusAwareStatusBar";
import Header from "../shared/components/Header";
import PasswordGeneratorPanel from "../features/vault/components/PasswordGeneratorPanel";
import { getItemSurfaceStyle, getScreenContentStyle } from "../shared/ui/glass";
import { useTheme } from "../app/providers/ThemeProvider";
import type { ToolsStackParamList } from "../app/navigation/model/types";

type Props = NativeStackScreenProps<ToolsStackParamList, "PasswordGenerator">;

function PasswordGeneratorScreen({ navigation }: Props) {
  const { theme, darkmode } = useTheme();
  const { t } = useTranslation();

  return (
    <AnimatedContainer>
      <FocusAwareStatusBar
        animated
        style={darkmode ? "light" : "dark"}
        translucent
      />
      <Header
        title={t("tools:passwordGenerator")}
        onPress={() => navigation.goBack()}
      />
      <View
        style={{
          flex: 1,
          width: "100%",
          minHeight: 0,
          ...getScreenContentStyle(theme),
        }}
      >
        <ScrollView
          contentContainerStyle={{ alignItems: "center", paddingBottom: 16, paddingRight: 8 }}
        >
          <View
            style={{
              width: "100%",
              maxWidth: 360,
              padding: 8,
              borderRadius: 12,
              ...getItemSurfaceStyle(theme),
            }}
          >
            <PasswordGeneratorPanel />
          </View>
        </ScrollView>
      </View>
    </AnimatedContainer>
  );
}

export default PasswordGeneratorScreen;
