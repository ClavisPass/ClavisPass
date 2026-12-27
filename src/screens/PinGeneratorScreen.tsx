import React, { useState } from "react";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import { useTranslation } from "react-i18next";

import ToolScreen from "../features/tools/components/ToolScreen";
import {
  ToolButton,
  ToolChipRow,
  ToolHint,
  ToolOutput,
  ToolSwitchRow,
} from "../features/tools/components/ToolFields";
import {
  DEFAULT_PIN_LENGTH,
  MAX_PIN_LENGTH,
  MIN_PIN_LENGTH,
  generatePin,
} from "../features/tools/utils/pin";
import type { ToolsStackParamList } from "../app/navigation/model/types";

type Props = NativeStackScreenProps<ToolsStackParamList, "PinGenerator">;

const LENGTHS = Array.from(
  { length: MAX_PIN_LENGTH - MIN_PIN_LENGTH + 1 },
  (_, index) => String(MIN_PIN_LENGTH + index),
);

function PinGeneratorScreen({ navigation }: Props) {
  const { t } = useTranslation();
  const [length, setLength] = useState(String(DEFAULT_PIN_LENGTH));
  const [avoidWeak, setAvoidWeak] = useState(true);
  const [pin, setPin] = useState(() => generatePin(DEFAULT_PIN_LENGTH, true));

  const regenerate = (nextLength = length, nextAvoid = avoidWeak) =>
    setPin(generatePin(Number(nextLength), nextAvoid));

  return (
    <ToolScreen
      title={t("tools:pinGenerator")}
      onBack={() => navigation.goBack()}
    >
      <ToolOutput label={t("tools:pinResult")} value={pin} sensitive />
      <ToolChipRow
        label={t("tools:length")}
        selected={length}
        onSelect={(value) => {
          setLength(value);
          regenerate(value);
        }}
        options={LENGTHS.map((value) => ({ value, label: value }))}
      />
      <ToolSwitchRow
        label={t("tools:pinAvoidWeak")}
        value={avoidWeak}
        onValueChange={(value) => {
          setAvoidWeak(value);
          regenerate(length, value);
        }}
      />
      <ToolButton mode="contained-tonal" icon="refresh" onPress={() => regenerate()}>
        {t("tools:regenerateNew")}
      </ToolButton>
      <ToolHint>{t("tools:pinHint")}</ToolHint>
    </ToolScreen>
  );
}

export default PinGeneratorScreen;
