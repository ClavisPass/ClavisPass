import React, { useMemo, useRef } from "react";
import { ScrollView, View, useWindowDimensions } from "react-native";
import { ActivityIndicator, Text } from "react-native-paper";
import { useScrollToTop } from "@react-navigation/native";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import { useTranslation } from "react-i18next";

import AnimatedContainer from "../shared/components/container/AnimatedContainer";
import FocusAwareStatusBar from "../shared/components/FocusAwareStatusBar";
import Header from "../shared/components/Header";
import SettingsItem from "../features/settings/components/SettingsItem";
import ScoreRing from "../features/security/components/ScoreRing";
import StrengthBar from "../features/security/components/StrengthBar";
import FixTile from "../features/security/components/FixTile";
import { useVaultAnalysis } from "../features/analysis/hooks/useVaultAnalysis";
import {
  computeSecurityScore,
  computeSecurityStats,
  securityLevelForScore,
} from "../features/analysis/utils/securityScore";
import { getItemSurfaceStyle, getScreenContentStyle } from "../shared/ui/glass";
import { useTheme } from "../app/providers/ThemeProvider";
import type { SecurityStackParamList } from "../app/navigation/model/types";

type SecurityScreenProps = NativeStackScreenProps<
  SecurityStackParamList,
  "Security"
>;

type AnalysisParams = NonNullable<SecurityStackParamList["Analysis"]>;

const GAP = 8;
const SECTION_GAP = 8;

function SecurityScreen({ navigation }: SecurityScreenProps) {
  const scrollRef = useRef<ScrollView>(null);
  useScrollToTop(scrollRef);
  const { t } = useTranslation();
  const { theme, darkmode } = useTheme();
  const { width } = useWindowDimensions();
  const { result, loading, leakCheckEnabled, runLeakCheck } =
    useVaultAnalysis();

  const stats = useMemo(
    () => computeSecurityStats(result?.list ?? []),
    [result],
  );
  const score = useMemo(() => computeSecurityScore(stats), [stats]);
  const level = score === null ? null : securityLevelForScore(score);

  const levelColor =
    level === "excellent" || level === "good"
      ? theme.colors.success
      : level === "fair"
        ? theme.colors.warning
        : theme.colors.error;

  const openAnalysis = (params?: AnalysisParams) =>
    navigation.navigate("Analysis", params);

  // Wide layout: score card on the left, tiles on the right.
  const wide = width > 900;
  const surface = getItemSurfaceStyle(theme);
  const cardStyle = {
    ...surface,
    borderRadius: 12,
    borderWidth: 1,
    padding: 16,
  } as const;

  const sectionTitle = (label: string) => (
    <Text
      variant="titleSmall"
      style={{ color: theme.colors.onSurfaceVariant, paddingBottom: GAP }}
    >
      {label}
    </Text>
  );

  const summary =
    result === null && loading
      ? ""
      : stats.total === 0
      ? t("tools:securityEmpty")
      : stats.toFix === 0
        ? t("tools:securityAllGood")
        : t("tools:securityNeedsAttention", { count: stats.toFix });

  const hero = (
    <View
      style={[
        cardStyle,
        {
          flexDirection: "row",
          alignItems: "center",
          gap: SECTION_GAP,
          flexWrap: "wrap",
          flex: wide ? 1 : undefined,
        },
      ]}
    >
      <ScoreRing score={score} color={levelColor} />
      <View style={{ flex: 1, minWidth: 160, gap: GAP }}>
        <Text variant="titleSmall" style={{ color: theme.colors.onSurfaceVariant }}>
          {t("analysis:securityScore")}
        </Text>
        {loading && score === null ? (
          <ActivityIndicator size="small" style={{ alignSelf: "flex-start" }} />
        ) : (
          <Text variant="headlineSmall" style={{ color: levelColor, fontWeight: "700" }}>
            {level ? t(`tools:security_${level}` as any) : "–"}
          </Text>
        )}
        <Text variant="bodyMedium" style={{ color: theme.colors.onSurfaceVariant }}>
          {summary}
        </Text>
      </View>
    </View>
  );

  const strength =
    stats.total > 0 ? (
      <View style={[cardStyle, { flex: wide ? 1 : undefined }]}>
        {sectionTitle(t("analysis:strengthDistribution"))}
        <StrengthBar
          segments={[
            {
              key: "strong",
              label: t("analysis:strong"),
              count: stats.strong,
              color: theme.colors.success,
              onPress: () => openAnalysis({ tab: "quality", qualityBucket: "strong" }),
            },
            {
              key: "medium",
              label: t("analysis:medium"),
              count: stats.medium,
              color: theme.colors.warning,
              onPress: () => openAnalysis({ tab: "quality", qualityBucket: "medium" }),
            },
            {
              key: "weak",
              label: t("analysis:weak"),
              count: stats.weak,
              color: theme.colors.error,
              onPress: () => openAnalysis({ tab: "quality", qualityBucket: "weak" }),
            },
          ]}
        />
      </View>
    ) : null;

  const tiles =
    stats.total > 0 ? (
      <View>
        {sectionTitle(t("tools:securityFixTitle"))}
        <View style={{ flexDirection: "row", flexWrap: "wrap", gap: GAP }}>
          <FixTile
            icon="alert-circle-outline"
            label={t("analysis:compromised")}
            count={leakCheckEnabled && stats.leakCheckKnown ? stats.compromised : null}
            actionLabel={t("tools:securityLeakCheckRun")}
            onAction={runLeakCheck}
            busy={leakCheckEnabled && loading}
            onPress={() => openAnalysis({ tab: "risk", riskBucket: "compromised" })}
          />
          <FixTile
            icon="content-copy"
            label={t("analysis:reused")}
            count={stats.reused}
            onPress={() => openAnalysis({ tab: "risk", riskBucket: "reused" })}
          />
          <FixTile
            icon="alert-outline"
            label={t("analysis:weak")}
            count={stats.weakPattern}
            onPress={() => openAnalysis({ tab: "risk", riskBucket: "weak" })}
          />
          <FixTile
            icon="key-variant"
            label={t("analysis:similar")}
            count={stats.similar}
            onPress={() => openAnalysis({ tab: "risk", riskBucket: "similar" })}
          />
        </View>
        {!leakCheckEnabled || !stats.leakCheckKnown ? (
          <Text
            variant="bodySmall"
            style={{ color: theme.colors.onSurfaceVariant, paddingTop: GAP }}
          >
            {leakCheckEnabled && !loading
              ? t("tools:securityLeakCheckFailed")
              : t("tools:securityLeakCheckHint")}
          </Text>
        ) : null}
      </View>
    ) : null;

  return (
    <AnimatedContainer>
      <FocusAwareStatusBar
        animated
        style={darkmode ? "light" : "dark"}
        translucent
      />
      <Header title={t("bar:Security")} />
      <View
        style={{
          flex: 1,
          width: "100%",
          minHeight: 0,
          ...getScreenContentStyle(theme),
        }}
      >
        <ScrollView
          ref={scrollRef}
          contentContainerStyle={{
            paddingBottom: 16,
            paddingRight: 8,
            gap: SECTION_GAP,
          }}
        >
          {wide ? (
            <View style={{ flexDirection: "row", gap: SECTION_GAP, alignItems: "stretch" }}>
              {hero}
              {strength}
            </View>
          ) : (
            <>
              {hero}
              {strength}
            </>
          )}
          {tiles}
          <View>
            {sectionTitle(t("tools:securityMore"))}
            <SettingsItem
              leadingIcon="shield-outline"
              subtitle={t("tools:analysisDescription")}
              rightIcon="chevron-right"
              onPress={() => openAnalysis()}
            >
              {t("bar:Analysis")}
            </SettingsItem>
            <SettingsItem
              leadingIcon="account-group-outline"
              subtitle={t("tools:identitiesDescription")}
              rightIcon="chevron-right"
              onPress={() => navigation.navigate("Identities")}
            >
              {t("bar:Identities")}
            </SettingsItem>
          </View>
        </ScrollView>
      </View>
    </AnimatedContainer>
  );
}

export default SecurityScreen;
