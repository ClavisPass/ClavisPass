import React, { useEffect, useState } from "react";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import { useTranslation } from "react-i18next";

import ToolScreen from "../features/tools/components/ToolScreen";
import {
  ToolButton,
  ToolChipRow,
  ToolHint,
  ToolInput,
  ToolOutput,
} from "../features/tools/components/ToolFields";
import { decryptText, encryptText } from "../features/tools/utils/textCrypto";
import { getCryptoProvider } from "../infrastructure/crypto/provider";
import { useTheme } from "../app/providers/ThemeProvider";
import type { ToolsStackParamList } from "../app/navigation/model/types";

type Props = NativeStackScreenProps<ToolsStackParamList, "TextEncrypt">;

type Mode = "encrypt" | "decrypt";

function TextEncryptScreen({ navigation }: Props) {
  const { t } = useTranslation();
  const { theme } = useTheme();
  const [mode, setMode] = useState<Mode>("encrypt");
  const [input, setInput] = useState("");
  const [password, setPassword] = useState("");
  const [output, setOutput] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  // Switching mode or editing the input makes an older result misleading.
  useEffect(() => {
    setOutput("");
    setError(null);
  }, [mode, input, password]);

  const run = async () => {
    if (!input || !password) return;
    setBusy(true);
    setError(null);
    setOutput("");
    try {
      const crypto = await getCryptoProvider();
      if (mode === "encrypt") {
        setOutput(await encryptText(crypto, input, password));
      } else {
        const result = await decryptText(crypto, input, password);
        if (result.ok) setOutput(result.text);
        else
          setError(
            result.error === "wrongPassword"
              ? t("tools:encryptErrWrong")
              : t("tools:encryptErrInvalid"),
          );
      }
    } catch {
      setError(t("tools:encryptErrFailed"));
    } finally {
      setBusy(false);
    }
  };

  return (
    <ToolScreen
      title={t("tools:textEncrypt")}
      onBack={() => navigation.goBack()}
    >
      <ToolChipRow
        selected={mode}
        onSelect={setMode}
        options={[
          { value: "encrypt", label: t("tools:encryptModeEncrypt") },
          { value: "decrypt", label: t("tools:encryptModeDecrypt") },
        ]}
      />
      <ToolInput
        label={mode === "encrypt" ? t("tools:encryptText") : t("tools:encryptToken")}
        value={input}
        onChangeText={setInput}
        multiline
        mono={mode === "decrypt"}
      />
      <ToolInput
        label={t("tools:strengthInput")}
        value={password}
        onChangeText={setPassword}
        secureTextEntry
      />
      <ToolButton
        icon={mode === "encrypt" ? "lock-outline" : "lock-open-variant-outline"}
        onPress={run}
        loading={busy}
        disabled={!input || !password}
      >
        {mode === "encrypt" ? t("tools:encryptRun") : t("tools:decryptRun")}
      </ToolButton>
      {error ? <ToolHint color={theme.colors.error}>{error}</ToolHint> : null}
      {output ? (
        <ToolOutput
          label={mode === "encrypt" ? t("tools:encryptToken") : t("tools:decryptResult")}
          value={output}
          multiline
          sensitive={mode === "decrypt"}
        />
      ) : null}
      <ToolHint>{t("tools:encryptHint")}</ToolHint>
    </ToolScreen>
  );
}

export default TextEncryptScreen;
