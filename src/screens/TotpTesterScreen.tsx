import React, { useEffect, useMemo, useState } from "react";
import { Platform, View } from "react-native";
import { Text } from "react-native-paper";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import { useTranslation } from "react-i18next";

import ToolScreen from "../features/tools/components/ToolScreen";
import { ToolChipRow, ToolInput } from "../features/tools/components/ToolFields";
import CopyToClipboard from "../shared/components/buttons/CopyToClipboard";
import {
  TOTP_ALGORITHMS,
  TOTP_DIGITS,
  TOTP_PERIODS,
  TotpAlgorithm,
  computeTotp,
  formatTotpCode,
} from "../features/tools/utils/totpTester";
import { useTheme } from "../app/providers/ThemeProvider";
import type { ToolsStackParamList } from "../app/navigation/model/types";

type Props = NativeStackScreenProps<ToolsStackParamList, "TotpTester">;

function TotpTesterScreen({ navigation }: Props) {
  const { t } = useTranslation();
  const { theme } = useTheme();
  const [secret, setSecret] = useState("");
  const [digits, setDigits] = useState<string>("6");
  const [period, setPeriod] = useState<string>("30");
  const [algorithm, setAlgorithm] = useState<TotpAlgorithm>("SHA1");
  const [now, setNow] = useState(() => Date.now());

  // Tick once a second so the code and countdown stay current.
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);

  const isUri = secret.trim().toLowerCase().startsWith("otpauth://");
  const result = useMemo(
    () =>
      computeTotp(
        { secret, digits: Number(digits), period: Number(period), algorithm },
        now,
      ),
    [secret, digits, period, algorithm, now],
  );

  const message =
    !result.ok && secret.trim()
      ? t("tools:totpInvalid")
      : !result.ok
        ? t("tools:totpEmpty")
        : null;

  return (
    <ToolScreen
      title={t("tools:totpTester")}
      onBack={() => navigation.goBack()}
    >
      <ToolInput
        label={t("tools:totpSecret")}
        value={secret}
        onChangeText={setSecret}
        multiline
        mono
      />
      {!isUri ? (
        <>
          <ToolChipRow
            label={t("tools:totpDigits")}
            selected={digits}
            onSelect={setDigits}
            options={TOTP_DIGITS.map((value) => ({
              value: String(value),
              label: String(value),
            }))}
          />
          <ToolChipRow
            label={t("tools:totpPeriod")}
            selected={period}
            onSelect={setPeriod}
            options={TOTP_PERIODS.map((value) => ({
              value: String(value),
              label: t("tools:totpSeconds", { seconds: value }),
            }))}
          />
          <ToolChipRow
            label={t("tools:totpAlgorithm")}
            selected={algorithm}
            onSelect={setAlgorithm}
            options={TOTP_ALGORITHMS.map((value) => ({
              value,
              label: value.replace("SHA", "SHA-"),
            }))}
          />
        </>
      ) : null}

      <View
        style={{
          alignItems: "center",
          gap: 8,
          paddingVertical: 8,
          paddingHorizontal: 8,
        }}
      >
        <Text
          variant="labelMedium"
          style={{ color: theme.colors.primary, userSelect: "none" } as any}
        >
          {t("tools:totpCode")}
        </Text>
        {result.ok ? (
          <>
            <View style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
              <Text
                variant="displaySmall"
                style={{
                  letterSpacing: 2,
                  ...(Platform.OS === "web" ? { fontFamily: "monospace" } : null),
                } as any}
              >
                {formatTotpCode(result.code)}
              </Text>
              <CopyToClipboard value={result.code} kind="totp" sensitive margin={0} />
            </View>
            <View
              style={{
                width: "100%",
                height: 4,
                borderRadius: 2,
                backgroundColor: theme.colors.outlineVariant,
                overflow: "hidden",
              }}
            >
              <View
                style={{
                  width: `${(result.remaining / result.period) * 100}%`,
                  height: "100%",
                  backgroundColor:
                    result.remaining <= 5 ? theme.colors.error : theme.colors.primary,
                }}
              />
            </View>
            <Text
              variant="labelMedium"
              style={{ color: theme.colors.onSurfaceVariant, userSelect: "none" } as any}
            >
              {t("tools:totpSeconds", { seconds: result.remaining })}
            </Text>
          </>
        ) : (
          <Text
            variant="bodyMedium"
            style={{
              color: secret.trim() ? theme.colors.error : theme.colors.onSurfaceVariant,
              textAlign: "center",
            }}
          >
            {message}
          </Text>
        )}
      </View>

      <Text
        variant="bodySmall"
        style={{ color: theme.colors.onSurfaceVariant, paddingHorizontal: 8 }}
      >
        {t("tools:totpHint")}
      </Text>
    </ToolScreen>
  );
}

export default TotpTesterScreen;
