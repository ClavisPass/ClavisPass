import React, { useMemo, useState } from "react";
import { View } from "react-native";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import { useTranslation } from "react-i18next";

import ToolScreen from "../features/tools/components/ToolScreen";
import { ToolChipRow, ToolInput, ToolOutput } from "../features/tools/components/ToolFields";
import AppChip from "../shared/components/chips/AppChip";
import {
  CONVERT_FORMATS,
  ConvertDirection,
  ConvertFormat,
  convertText,
} from "../features/tools/utils/convertText";
import type { ToolsStackParamList } from "../app/navigation/model/types";

type Props = NativeStackScreenProps<ToolsStackParamList, "Converter">;

function ConverterScreen({ navigation }: Props) {
  const { t } = useTranslation();
  const [input, setInput] = useState("");
  const [format, setFormat] = useState<ConvertFormat>("base64");
  const [direction, setDirection] = useState<ConvertDirection>("encode");

  const result = useMemo(
    () => convertText(input, format, direction),
    [input, format, direction],
  );

  const formatLabel: Record<ConvertFormat, string> = {
    base64: "Base64",
    base64url: "Base64url",
    hex: "Hex",
    url: t("tools:convertUrl"),
  };

  const error = input && !result.ok ? t("tools:convertInvalid") : null;
  const output = result.ok ? result.value : "";

  return (
    <ToolScreen
      title={t("tools:converter")}
      onBack={() => navigation.goBack()}
    >
      <ToolChipRow
        label={t("tools:convertFormat")}
        selected={format}
        onSelect={setFormat}
        options={CONVERT_FORMATS.map((value) => ({
          value,
          label: formatLabel[value],
        }))}
      />
      <ToolChipRow
        label={t("tools:convertDirection")}
        selected={direction}
        onSelect={setDirection}
        options={[
          { value: "encode", label: t("tools:convertEncode") },
          { value: "decode", label: t("tools:convertDecode") },
        ]}
      />
      <ToolInput
        label={t("tools:inputLabel")}
        value={input}
        onChangeText={setInput}
        multiline
        mono
      />
      <ToolOutput
        label={t("tools:outputLabel")}
        value={output}
        error={error}
        multiline
      />
      <View style={{ flexDirection: "row", paddingHorizontal: 8 }}>
        <AppChip
          action
          icon="swap-horizontal"
          disabled={!result.ok || !output}
          onPress={() => {
            setInput(output);
            setDirection(direction === "encode" ? "decode" : "encode");
          }}
        >
          {t("tools:convertSwap")}
        </AppChip>
      </View>
    </ToolScreen>
  );
}

export default ConverterScreen;
