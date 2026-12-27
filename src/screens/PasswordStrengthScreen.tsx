import React, { useMemo, useState } from "react";
import { View } from "react-native";
import { Text } from "react-native-paper";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import { useTranslation } from "react-i18next";

import ToolScreen from "../features/tools/components/ToolScreen";
import { ToolHint, ToolInput } from "../features/tools/components/ToolFields";
import {
  CrackTime,
  StrengthIssue,
  analyzePassword,
} from "../features/tools/utils/passwordStrength";
import PasswordStrengthLevel from "../features/analysis/model/PasswordStrengthLevel";
import { entropyToProgress } from "../features/vault/utils/entropyUi";
import { useTheme } from "../app/providers/ThemeProvider";
import type { ToolsStackParamList } from "../app/navigation/model/types";

type Props = NativeStackScreenProps<ToolsStackParamList, "PasswordStrength">;

const ISSUES: StrengthIssue[] = ["short", "sequential", "repeated", "singleClass", "common"];

function PasswordStrengthScreen({ navigation }: Props) {
  const { t } = useTranslation();
  const { theme } = useTheme();
  const [password, setPassword] = useState("");

  const result = useMemo(() => analyzePassword(password), [password]);

  const levelColor =
    result.level === PasswordStrengthLevel.STRONG
      ? theme.colors.primary
      : result.level === PasswordStrengthLevel.MEDIUM
        ? "#d9a400"
        : theme.colors.error;
  const levelLabel: Record<PasswordStrengthLevel, string> = {
    [PasswordStrengthLevel.WEAK]: t("tools:strengthWeak"),
    [PasswordStrengthLevel.MEDIUM]: t("tools:strengthFair"),
    [PasswordStrengthLevel.STRONG]: t("tools:strengthStrong"),
  };

  const formatCrackTime = (time: CrackTime) =>
    t(`tools:crack_${time.unit}`, { count: time.value });

  return (
    <ToolScreen
      title={t("tools:passwordStrength")}
      onBack={() => navigation.goBack()}
    >
      <ToolInput
        label={t("tools:strengthInput")}
        value={password}
        onChangeText={setPassword}
        mono
      />
      {password ? (
        <View style={{ gap: 8, paddingHorizontal: 8 }}>
          <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
            <Text variant="titleMedium" style={{ color: levelColor }}>
              {levelLabel[result.level]}
            </Text>
            <Text variant="bodyMedium" style={{ color: theme.colors.onSurfaceVariant }}>
              {t("tools:strengthBits", { count: Math.round(result.entropyBits) })}
            </Text>
          </View>
          <View
            style={{
              height: 8,
              borderRadius: 4,
              overflow: "hidden",
              backgroundColor: theme.colors.surfaceVariant,
            }}
          >
            <View
              style={{
                height: 8,
                width: `${Math.max(2, Math.round(entropyToProgress(result.entropyBits) * 100))}%`,
                backgroundColor: levelColor,
              }}
            />
          </View>
          <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
            <Text variant="bodyMedium" style={{ color: theme.colors.onSurfaceVariant }}>
              {t("tools:strengthCrackTime")}
            </Text>
            <Text variant="bodyMedium">{formatCrackTime(result.crackTime)}</Text>
          </View>
          <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
            <Text variant="bodyMedium" style={{ color: theme.colors.onSurfaceVariant }}>
              {t("tools:length")}
            </Text>
            <Text variant="bodyMedium">{result.length}</Text>
          </View>
          {ISSUES.filter((issue) => result.issues.includes(issue)).map((issue) => (
            <Text key={issue} variant="bodyMedium" style={{ color: theme.colors.error }}>
              • {t(`tools:strengthIssue_${issue}`)}
            </Text>
          ))}
          {result.issues.length === 0 ? (
            <Text variant="bodyMedium" style={{ color: theme.colors.primary }}>
              {t("tools:strengthNoIssues")}
            </Text>
          ) : null}
        </View>
      ) : null}
      <ToolHint>{t("tools:strengthPrivacyHint")}</ToolHint>
    </ToolScreen>
  );
}

export default PasswordStrengthScreen;
