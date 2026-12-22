import React, { useMemo, useState } from "react";
import { Text } from "react-native-paper";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import { useTranslation } from "react-i18next";

import ToolScreen from "../features/tools/components/ToolScreen";
import { ToolChipRow, ToolInput, ToolOutput } from "../features/tools/components/ToolFields";
import {
  HASH_ALGORITHMS,
  HashAlgorithm,
  WEAK_HASH_ALGORITHMS,
  hashText,
} from "../features/tools/utils/hashText";
import { useTheme } from "../app/providers/ThemeProvider";
import type { ToolsStackParamList } from "../app/navigation/model/types";

type Props = NativeStackScreenProps<ToolsStackParamList, "HashCalculator">;

const ALGORITHM_LABEL: Record<HashAlgorithm, string> = {
  MD5: "MD5",
  SHA1: "SHA-1",
  SHA256: "SHA-256",
  SHA384: "SHA-384",
  SHA512: "SHA-512",
};

function HashCalculatorScreen({ navigation }: Props) {
  const { t } = useTranslation();
  const { theme } = useTheme();
  const [text, setText] = useState("");
  const [hmacKey, setHmacKey] = useState("");
  const [algorithm, setAlgorithm] = useState<HashAlgorithm>("SHA256");

  const result = useMemo(
    () => hashText(text, algorithm, hmacKey || undefined),
    [text, algorithm, hmacKey],
  );

  return (
    <ToolScreen
      title={t("tools:hashCalculator")}
      onBack={() => navigation.goBack()}
    >
      <ToolInput
        label={t("tools:inputLabel")}
        value={text}
        onChangeText={setText}
        multiline
      />
      <ToolChipRow
        label={t("tools:hashAlgorithm")}
        selected={algorithm}
        onSelect={setAlgorithm}
        options={HASH_ALGORITHMS.map((value) => ({
          value,
          label: ALGORITHM_LABEL[value],
        }))}
      />
      {WEAK_HASH_ALGORITHMS.includes(algorithm) ? (
        <Text
          variant="bodySmall"
          style={{ color: theme.colors.onSurfaceVariant, paddingHorizontal: 8 }}
        >
          {t("tools:hashWeakHint")}
        </Text>
      ) : null}
      <ToolInput
        label={t("tools:hashHmacKey")}
        value={hmacKey}
        onChangeText={setHmacKey}
        mono
      />
      <ToolOutput label={t("tools:hashHex")} value={result.hex} multiline />
      <ToolOutput label={t("tools:hashBase64")} value={result.base64} multiline />
    </ToolScreen>
  );
}

export default HashCalculatorScreen;
