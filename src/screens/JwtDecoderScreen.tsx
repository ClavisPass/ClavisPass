import React, { useMemo, useState } from "react";
import { View } from "react-native";
import { Text } from "react-native-paper";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import { useTranslation } from "react-i18next";

import ToolScreen from "../features/tools/components/ToolScreen";
import { ToolHint, ToolInput, ToolOutput } from "../features/tools/components/ToolFields";
import { decodeJwt } from "../features/tools/utils/jwt";
import { useTheme } from "../app/providers/ThemeProvider";
import type { ToolsStackParamList } from "../app/navigation/model/types";

type Props = NativeStackScreenProps<ToolsStackParamList, "JwtDecoder">;

function JwtDecoderScreen({ navigation }: Props) {
  const { t } = useTranslation();
  const { theme } = useTheme();
  const [token, setToken] = useState("");

  const result = useMemo(() => decodeJwt(token), [token]);

  return (
    <ToolScreen
      title={t("tools:jwtDecoder")}
      onBack={() => navigation.goBack()}
      maxWidth={480}
    >
      <ToolInput label={t("tools:jwtToken")} value={token} onChangeText={setToken} multiline mono />
      {!result.ok && token.trim() ? (
        <ToolHint color={theme.colors.error}>{t("tools:jwtInvalid")}</ToolHint>
      ) : null}
      {result.ok ? (
        <>
          <View style={{ gap: 4, paddingHorizontal: 8 }}>
            <Text variant="bodyMedium">
              {t("tools:jwtAlgorithm")}: {result.algorithm ?? "–"}
            </Text>
            {result.expiresAt !== null ? (
              <Text
                variant="bodyMedium"
                style={{ color: result.expired ? theme.colors.error : theme.colors.primary }}
              >
                {result.expired ? t("tools:jwtExpired") : t("tools:jwtValid")} ·{" "}
                {new Date(result.expiresAt).toLocaleString()}
              </Text>
            ) : (
              <Text variant="bodyMedium" style={{ color: theme.colors.onSurfaceVariant }}>
                {t("tools:jwtNoExp")}
              </Text>
            )}
            {!result.hasSignature || result.algorithm?.toLowerCase() === "none" ? (
              <Text variant="bodyMedium" style={{ color: theme.colors.error }}>
                {t("tools:jwtNoSignature")}
              </Text>
            ) : null}
          </View>
          <ToolOutput
            label={t("tools:jwtHeader")}
            value={JSON.stringify(result.header, null, 2)}
            multiline
          />
          <ToolOutput
            label={t("tools:jwtPayload")}
            value={JSON.stringify(result.payload, null, 2)}
            multiline
          />
        </>
      ) : null}
      <ToolHint>{t("tools:jwtNotVerified")}</ToolHint>
    </ToolScreen>
  );
}

export default JwtDecoderScreen;
