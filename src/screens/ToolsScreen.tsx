import React from "react";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import { useTranslation } from "react-i18next";

import OverviewList from "../features/tools/components/OverviewList";
import type { ToolsStackParamList } from "../app/navigation/model/types";

type ToolsScreenProps = NativeStackScreenProps<ToolsStackParamList, "Tools">;

function ToolsScreen({ navigation }: ToolsScreenProps) {
  const { t } = useTranslation();

  const entries = [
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
    <OverviewList
      title={t("bar:Tools")}
      entries={entries}
      onOpen={(key) => navigation.navigate(key)}
    />
  );
}

export default ToolsScreen;
