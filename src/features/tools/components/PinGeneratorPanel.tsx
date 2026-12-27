import React, { useEffect, useState } from "react";
import { View } from "react-native";
import { useTranslation } from "react-i18next";

import { ToolButton, ToolChipRow, ToolHint, ToolOutput, ToolSwitchRow } from "./ToolFields";
import {
  DEFAULT_PIN_LENGTH,
  MAX_PIN_LENGTH,
  MIN_PIN_LENGTH,
  generatePin,
} from "../utils/pin";

const LENGTHS = Array.from(
  { length: MAX_PIN_LENGTH - MIN_PIN_LENGTH + 1 },
  (_, index) => String(MIN_PIN_LENGTH + index),
);

type Props = {
  /** Called with every newly generated PIN, including the first one. */
  onChange?: (pin: string) => void;
};

/** PIN generator, shared by the toolbox and the PIN module. */
function PinGeneratorPanel({ onChange }: Props) {
  const { t } = useTranslation();
  const [length, setLength] = useState(String(DEFAULT_PIN_LENGTH));
  const [avoidWeak, setAvoidWeak] = useState(true);
  const [pin, setPin] = useState(() => generatePin(DEFAULT_PIN_LENGTH, true));

  useEffect(() => {
    onChange?.(pin);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pin]);

  const regenerate = (nextLength = length, nextAvoid = avoidWeak) =>
    setPin(generatePin(Number(nextLength), nextAvoid));

  return (
    <View style={{ gap: 8 }}>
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
    </View>
  );
}

export default PinGeneratorPanel;
