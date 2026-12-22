import React, { useMemo, useState } from "react";
import { StyleSheet, View } from "react-native";
import { Switch, Text } from "react-native-paper";
import QRCode from "react-qr-code";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import { useTranslation } from "react-i18next";

import ToolScreen from "../features/tools/components/ToolScreen";
import { ToolChipRow, ToolInput } from "../features/tools/components/ToolFields";
import {
  WIFI_SECURITIES,
  WifiSecurity,
  buildWifiPayload,
} from "../features/tools/utils/qrPayload";
import { useTheme } from "../app/providers/ThemeProvider";
import type { ToolsStackParamList } from "../app/navigation/model/types";

type Props = NativeStackScreenProps<ToolsStackParamList, "QrGenerator">;

/** Above this size many QR readers and the encoder itself run into trouble. */
const MAX_QR_LENGTH = 1000;

function QrGeneratorScreen({ navigation }: Props) {
  const { t } = useTranslation();
  const { theme } = useTheme();
  const [type, setType] = useState<"text" | "wifi">("text");
  const [text, setText] = useState("");
  const [ssid, setSsid] = useState("");
  const [wifiPassword, setWifiPassword] = useState("");
  const [security, setSecurity] = useState<WifiSecurity>("WPA");
  const [hidden, setHidden] = useState(false);

  const payload = useMemo(() => {
    if (type === "text") return text;
    if (!ssid) return "";
    return buildWifiPayload({ ssid, password: wifiPassword, security, hidden });
  }, [type, text, ssid, wifiPassword, security, hidden]);

  const securityLabel: Record<WifiSecurity, string> = {
    WPA: t("tools:qrSecurityWpa"),
    WEP: t("tools:qrSecurityWep"),
    nopass: t("tools:qrSecurityOpen"),
  };

  const tooLong = payload.length > MAX_QR_LENGTH;

  return (
    <ToolScreen
      title={t("tools:qrGenerator")}
      onBack={() => navigation.goBack()}
    >
      <ToolChipRow
        label={t("tools:qrType")}
        selected={type}
        onSelect={setType}
        options={[
          { value: "text", label: t("tools:qrTypeText") },
          { value: "wifi", label: t("tools:qrTypeWifi") },
        ]}
      />

      {type === "text" ? (
        <ToolInput
          label={t("tools:qrText")}
          value={text}
          onChangeText={setText}
          multiline
        />
      ) : (
        <>
          <ToolInput
            label={t("tools:qrSsid")}
            value={ssid}
            onChangeText={setSsid}
          />
          <ToolChipRow
            label={t("tools:qrSecurity")}
            selected={security}
            onSelect={setSecurity}
            options={WIFI_SECURITIES.map((value) => ({
              value,
              label: securityLabel[value],
            }))}
          />
          {security !== "nopass" ? (
            <ToolInput
              label={t("tools:qrWifiPassword")}
              value={wifiPassword}
              onChangeText={setWifiPassword}
              mono
            />
          ) : null}
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "space-between",
              paddingHorizontal: 8,
              minHeight: 44,
            }}
          >
            <Text variant="bodyLarge" style={{ userSelect: "none" } as any}>
              {t("tools:qrHidden")}
            </Text>
            <Switch value={hidden} onValueChange={setHidden} />
          </View>
        </>
      )}

      <View style={{ alignItems: "center", gap: 8, paddingVertical: 8 }}>
        {payload && !tooLong ? (
          <>
            <View
              style={{
                backgroundColor: "white",
                padding: 16,
                borderRadius: 12,
                borderWidth: StyleSheet.hairlineWidth,
                borderColor: theme.colors.outlineVariant,
              }}
            >
              <QRCode
                size={208}
                style={{ height: "auto", width: "auto" }}
                value={payload}
               
              />
            </View>
            <Text
              variant="bodySmall"
              style={{ color: theme.colors.onSurfaceVariant, userSelect: "none" } as any}
            >
              {t("tools:qrScanHint")}
            </Text>
          </>
        ) : (
          <Text
            variant="bodyMedium"
            style={{
              color: tooLong ? theme.colors.error : theme.colors.onSurfaceVariant,
              textAlign: "center",
            }}
          >
            {tooLong ? t("tools:qrTooLong") : t("tools:qrEmpty")}
          </Text>
        )}
      </View>
    </ToolScreen>
  );
}

export default QrGeneratorScreen;
