import React, { useMemo, useState } from "react";
import { StyleSheet, View } from "react-native";
import QRCode from "react-qr-code";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import { useTranslation } from "react-i18next";

import ToolScreen from "../features/tools/components/ToolScreen";
import {
  ToolButton,
  ToolHint,
  ToolInput,
  ToolOutput,
} from "../features/tools/components/ToolFields";
import {
  buildTotpUri,
  formatSecretInBlocks,
  generateTotpSecret,
} from "../features/tools/utils/totpSecret";
import { useTheme } from "../app/providers/ThemeProvider";
import type { ToolsStackParamList } from "../app/navigation/model/types";

type Props = NativeStackScreenProps<ToolsStackParamList, "TotpSecretGenerator">;

function TotpSecretGeneratorScreen({ navigation }: Props) {
  const { t } = useTranslation();
  const { theme } = useTheme();
  const [secret, setSecret] = useState(() => generateTotpSecret());
  const [issuer, setIssuer] = useState("");
  const [account, setAccount] = useState("");

  const uri = useMemo(() => buildTotpUri(secret, issuer, account), [secret, issuer, account]);

  return (
    <ToolScreen
      title={t("tools:totpSecretGenerator")}
      onBack={() => navigation.goBack()}
    >
      <ToolInput label={t("tools:totpSecretIssuer")} value={issuer} onChangeText={setIssuer} />
      <ToolInput
        label={t("tools:totpSecretAccount")}
        value={account}
        onChangeText={setAccount}
        keyboardType="email-address"
      />
      <ToolOutput
        label={t("tools:totpSecretSecret")}
        value={formatSecretInBlocks(secret)}
        sensitive
      />
      <ToolOutput label={t("tools:totpSecretUri")} value={uri} multiline sensitive />
      <View style={{ alignItems: "center", paddingVertical: 8 }}>
        <View
          style={{
            backgroundColor: "white",
            padding: 16,
            borderRadius: 12,
            borderWidth: StyleSheet.hairlineWidth,
            borderColor: theme.colors.outlineVariant,
          }}
        >
          <QRCode size={176} style={{ height: "auto", width: "auto" }} value={uri} />
        </View>
      </View>
      <ToolButton
        mode="contained-tonal"
        icon="refresh"
        onPress={() => setSecret(generateTotpSecret())}
      >
        {t("tools:regenerateNew")}
      </ToolButton>
      <ToolHint>{t("tools:totpSecretHint")}</ToolHint>
    </ToolScreen>
  );
}

export default TotpSecretGeneratorScreen;
