import React, { useState } from "react";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import { useTranslation } from "react-i18next";

import ToolScreen from "../features/tools/components/ToolScreen";
import {
  ToolButton,
  ToolChipRow,
  ToolInput,
  ToolOutput,
} from "../features/tools/components/ToolFields";
import { generateUuids, randomIntInRange } from "../features/tools/utils/randomValues";
import type { ToolsStackParamList } from "../app/navigation/model/types";

type Props = NativeStackScreenProps<ToolsStackParamList, "RandomGenerator">;

const COUNTS = ["1", "5", "10", "20"];

function RandomGeneratorScreen({ navigation }: Props) {
  const { t } = useTranslation();
  const [count, setCount] = useState("1");
  const [uuids, setUuids] = useState(() => generateUuids(1));
  const [min, setMin] = useState("1");
  const [max, setMax] = useState("100");
  const [number, setNumber] = useState<string | null>(null);
  const [invalid, setInvalid] = useState(false);

  const rollNumber = () => {
    const result = randomIntInRange(Number(min), Number(max));
    setInvalid(!result.ok);
    setNumber(result.ok ? String(result.value) : null);
  };

  return (
    <ToolScreen
      title={t("tools:randomGenerator")}
      onBack={() => navigation.goBack()}
    >
      <ToolOutput label={t("tools:randomUuid")} value={uuids.join("\n")} multiline />
      <ToolChipRow
        label={t("tools:randomUuidCount")}
        selected={count}
        onSelect={(value) => {
          setCount(value);
          setUuids(generateUuids(Number(value)));
        }}
        options={COUNTS.map((value) => ({ value, label: value }))}
      />
      <ToolButton
        mode="contained-tonal"
        icon="refresh"
        onPress={() => setUuids(generateUuids(Number(count)))}
      >
        {t("tools:regenerateNew")}
      </ToolButton>

      <ToolInput label={t("tools:randomMin")} value={min} onChangeText={setMin} keyboardType="numeric" />
      <ToolInput label={t("tools:randomMax")} value={max} onChangeText={setMax} keyboardType="numeric" />
      <ToolButton mode="contained-tonal" icon="dice-multiple-outline" onPress={rollNumber}>
        {t("tools:randomRoll")}
      </ToolButton>
      <ToolOutput
        label={t("tools:randomNumber")}
        value={number ?? ""}
        error={invalid ? t("tools:randomInvalid") : null}
      />
    </ToolScreen>
  );
}

export default RandomGeneratorScreen;
