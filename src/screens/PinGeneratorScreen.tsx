import React from "react";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import { useTranslation } from "react-i18next";

import ToolScreen from "../features/tools/components/ToolScreen";
import PinGeneratorPanel from "../features/tools/components/PinGeneratorPanel";
import type { ToolsStackParamList } from "../app/navigation/model/types";

type Props = NativeStackScreenProps<ToolsStackParamList, "PinGenerator">;

function PinGeneratorScreen({ navigation }: Props) {
  const { t } = useTranslation();

  return (
    <ToolScreen
      title={t("tools:pinGenerator")}
      onBack={() => navigation.goBack()}
    >
      <PinGeneratorPanel />
    </ToolScreen>
  );
}

export default PinGeneratorScreen;
