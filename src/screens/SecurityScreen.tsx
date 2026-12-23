import React from "react";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import { useTranslation } from "react-i18next";

import OverviewList from "../features/tools/components/OverviewList";
import type { SecurityStackParamList } from "../app/navigation/model/types";

type SecurityScreenProps = NativeStackScreenProps<
  SecurityStackParamList,
  "Security"
>;

function SecurityScreen({ navigation }: SecurityScreenProps) {
  const { t } = useTranslation();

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
  ];

  return (
    <OverviewList
      title={t("bar:Security")}
      entries={entries}
      onOpen={(key) => navigation.navigate(key)}
    />
  );
}

export default SecurityScreen;
