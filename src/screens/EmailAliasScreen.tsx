import React from "react";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import { useTranslation } from "react-i18next";

import ToolScreen from "../features/tools/components/ToolScreen";
import EmailAliasPanel from "../features/tools/components/EmailAliasPanel";
import type { ToolsStackParamList } from "../app/navigation/model/types";

type Props = NativeStackScreenProps<ToolsStackParamList, "EmailAlias">;

function EmailAliasScreen({ navigation }: Props) {
  const { t } = useTranslation();

  return (
    <ToolScreen
      title={t("tools:emailAlias")}
      onBack={() => navigation.goBack()}
    >
      <EmailAliasPanel />
    </ToolScreen>
  );
}

export default EmailAliasScreen;
