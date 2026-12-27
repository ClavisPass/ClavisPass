import React from "react";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import { useTranslation } from "react-i18next";

import ToolScreen from "../features/tools/components/ToolScreen";
import UsernameGeneratorPanel from "../features/tools/components/UsernameGeneratorPanel";
import type { ToolsStackParamList } from "../app/navigation/model/types";

type Props = NativeStackScreenProps<ToolsStackParamList, "UsernameGenerator">;

function UsernameGeneratorScreen({ navigation }: Props) {
  const { t } = useTranslation();

  return (
    <ToolScreen
      title={t("tools:usernameGenerator")}
      onBack={() => navigation.goBack()}
    >
      <UsernameGeneratorPanel />
    </ToolScreen>
  );
}

export default UsernameGeneratorScreen;
