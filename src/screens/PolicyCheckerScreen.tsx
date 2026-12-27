import React, { useMemo, useState } from "react";
import { View } from "react-native";
import { Text } from "react-native-paper";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import { useTranslation } from "react-i18next";

import ToolScreen from "../features/tools/components/ToolScreen";
import {
  ToolChipRow,
  ToolHint,
  ToolInput,
  ToolSwitchRow,
} from "../features/tools/components/ToolFields";
import {
  DEFAULT_POLICY,
  PasswordPolicy,
  checkPolicy,
} from "../features/tools/utils/passwordPolicy";
import AppIcon from "../shared/components/icons/AppIcon";
import { useTheme } from "../app/providers/ThemeProvider";
import type { ToolsStackParamList } from "../app/navigation/model/types";

type Props = NativeStackScreenProps<ToolsStackParamList, "PolicyChecker">;

const MIN_LENGTHS = ["6", "8", "10", "12", "14", "16"];
const MAX_REPEATS = ["0", "2", "3"];

function PolicyCheckerScreen({ navigation }: Props) {
  const { t } = useTranslation();
  const { theme } = useTheme();
  const [password, setPassword] = useState("");
  const [policy, setPolicy] = useState<PasswordPolicy>(DEFAULT_POLICY);

  const update = (patch: Partial<PasswordPolicy>) =>
    setPolicy((current) => ({ ...current, ...patch }));

  const results = useMemo(() => checkPolicy(password, policy), [password, policy]);
  const allMet = results.every((result) => result.passed);

  return (
    <ToolScreen
      title={t("tools:policyChecker")}
      onBack={() => navigation.goBack()}
    >
      <ToolChipRow
        label={t("tools:policyMinLength")}
        selected={String(policy.minLength)}
        onSelect={(value) => update({ minLength: Number(value) })}
        options={MIN_LENGTHS.map((value) => ({ value, label: value }))}
      />
      <ToolSwitchRow
        label={t("tools:policyRule_lower")}
        value={policy.requireLower}
        onValueChange={(requireLower) => update({ requireLower })}
      />
      <ToolSwitchRow
        label={t("tools:policyRule_upper")}
        value={policy.requireUpper}
        onValueChange={(requireUpper) => update({ requireUpper })}
      />
      <ToolSwitchRow
        label={t("tools:policyRule_digit")}
        value={policy.requireDigit}
        onValueChange={(requireDigit) => update({ requireDigit })}
      />
      <ToolSwitchRow
        label={t("tools:policyRule_symbol")}
        value={policy.requireSymbol}
        onValueChange={(requireSymbol) => update({ requireSymbol })}
      />
      <ToolChipRow
        label={t("tools:policyMaxRepeat")}
        selected={String(policy.maxRepeat)}
        onSelect={(value) => update({ maxRepeat: Number(value) })}
        options={MAX_REPEATS.map((value) => ({
          value,
          label: value === "0" ? t("tools:policyMaxRepeatOff") : value,
        }))}
      />
      <ToolInput
        label={t("tools:strengthInput")}
        value={password}
        onChangeText={setPassword}
        mono
      />
      {password ? (
        <View style={{ gap: 4, paddingHorizontal: 8 }}>
          {results.map((result) => (
            <View
              key={result.id}
              style={{ flexDirection: "row", alignItems: "center", gap: 8 }}
            >
              <AppIcon
                size={18}
                name={result.passed ? "check-circle-outline" : "close-circle-outline"}
                color={result.passed ? theme.colors.primary : theme.colors.error}
              />
              <Text variant="bodyMedium" style={{ flex: 1 }}>
                {t(`tools:policyRule_${result.id}`, { count: result.value })}
              </Text>
            </View>
          ))}
          <Text
            variant="titleSmall"
            style={{
              paddingTop: 8,
              color: allMet ? theme.colors.primary : theme.colors.error,
            }}
          >
            {allMet ? t("tools:policyAllMet") : t("tools:policyNotMet")}
          </Text>
        </View>
      ) : null}
      <ToolHint>{t("tools:strengthPrivacyHint")}</ToolHint>
    </ToolScreen>
  );
}

export default PolicyCheckerScreen;
