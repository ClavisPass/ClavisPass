import React from "react";
import { ScrollView, View, useWindowDimensions } from "react-native";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import { useTranslation } from "react-i18next";

import AnimatedContainer from "../shared/components/container/AnimatedContainer";
import FocusAwareStatusBar from "../shared/components/FocusAwareStatusBar";
import Header from "../shared/components/Header";
import SettingsItem from "../features/settings/components/SettingsItem";
import { getScreenContentStyle } from "../shared/ui/glass";
import { useTheme } from "../app/providers/ThemeProvider";
import type { ToolsStackParamList } from "../app/navigation/model/types";

type ToolsScreenProps = NativeStackScreenProps<ToolsStackParamList, "Tools">;

function ToolsScreen({ navigation }: ToolsScreenProps) {
  const { theme, darkmode } = useTheme();
  const { t } = useTranslation();
  const { width } = useWindowDimensions();
  const screenContentStyle = getScreenContentStyle(theme);

  const entries = [
    {
      key: "Analysis" as const,
      icon: "shield-outline",
      title: t("bar:Analysis"),
      description: t("tools:analysisDescription"),
    },
    {
      key: "Identities" as const,
      icon: "account-group-outline",
      title: t("bar:Identities"),
      description: t("tools:identitiesDescription"),
    },
    {
      key: "PasswordGenerator" as const,
      icon: "key-variant",
      title: t("tools:passwordGenerator"),
      description: t("tools:passwordGeneratorDescription"),
    },
    {
      key: "KeyGenerator" as const,
      icon: "key-outline",
      title: t("tools:keyGenerator"),
      description: t("tools:keyGeneratorDescription"),
    },
    {
      key: "HashCalculator" as const,
      icon: "pound",
      title: t("tools:hashCalculator"),
      description: t("tools:hashCalculatorDescription"),
    },
    {
      key: "Converter" as const,
      icon: "swap-horizontal",
      title: t("tools:converter"),
      description: t("tools:converterDescription"),
    },
    {
      key: "TotpTester" as const,
      icon: "timer-outline",
      title: t("tools:totpTester"),
      description: t("tools:totpTesterDescription"),
    },
    {
      key: "QrGenerator" as const,
      icon: "qrcode",
      title: t("tools:qrGenerator"),
      description: t("tools:qrGeneratorDescription"),
    },
  ];

  return (
    <AnimatedContainer>
      <FocusAwareStatusBar
        animated
        style={darkmode ? "light" : "dark"}
        translucent
      />
      <Header title={t("bar:Tools")} />
      <View
        style={{ flex: 1, width: "100%", minHeight: 0, ...screenContentStyle }}
      >
        <ScrollView
          contentContainerStyle={{
            paddingBottom: 16,
            paddingRight: 8,
            maxWidth: width > 900 ? 720 : undefined,
          }}
        >
          {entries.map((entry) => (
            <SettingsItem
              key={entry.key}
              leadingIcon={entry.icon}
              subtitle={entry.description}
              rightIcon="chevron-right"
              onPress={() => navigation.navigate(entry.key)}
            >
              {entry.title}
            </SettingsItem>
          ))}
        </ScrollView>
      </View>
    </AnimatedContainer>
  );
}

export default ToolsScreen;
