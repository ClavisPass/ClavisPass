import React, {
  startTransition,
  useDeferredValue,
  useEffect,
  useMemo,
  useState,
} from "react";
import {
  InteractionManager,
  Platform,
  ScrollView,
  StyleProp,
  StyleSheet,
  View,
  ViewStyle,
  useWindowDimensions,
} from "react-native";
import FocusAwareStatusBar from "../shared/components/FocusAwareStatusBar";
import { useFocusEffect, useScrollToTop } from "@react-navigation/native";
import Animated, { FadeInDown } from "react-native-reanimated";
import MaskedView from "@react-native-masked-view/masked-view";
import { LinearGradient } from "expo-linear-gradient";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import {
  ActivityIndicator,
  Divider,
  Icon,
  Text,
} from "react-native-paper";

import AnimatedContainer from "../shared/components/container/AnimatedContainer";
import AnimatedPressable from "../shared/components/AnimatedPressable";
import AppChip from "../shared/components/chips/AppChip";
import SearchHeader from "../shared/components/SearchHeader";
import {
  SCROLLBAR_CONTENT_GAP,
  getItemSurfaceStyle,
  getScreenContentStyle,
} from "../shared/ui/glass";

import { useAuthMaster } from "../app/providers/AuthProvider";
import { useOnline } from "../app/providers/OnlineProvider";
import { useTheme } from "../app/providers/ThemeProvider";
import { useVault } from "../app/providers/VaultProvider";
import { useTranslation } from "react-i18next";

import {
  buildAnalysisCache,
  deriveAnalysisPepperFromMaster,
  normalize,
} from "../features/analysis/utils/analysisEngine";
import {
  riskScoreFromCached,
  severityForRiskScore,
} from "../features/analysis/utils/riskModel";
import getPasswordStrengthColor from "../features/analysis/utils/getPasswordStrengthColor";
import getPasswordStrengthIcon from "../features/analysis/utils/getPasswordStrengthIcon";
import PasswordStrengthLevel from "../features/analysis/model/PasswordStrengthLevel";
import type CachedAnalysisItem from "../features/analysis/model/CachedAnalysisItem";
import ModulesEnum from "../features/vault/model/ModulesEnum";
import WifiModuleType from "../features/vault/model/modules/WifiModuleType";
import { SecurityStackParamList } from "../app/navigation/model/types";
import { FiltersNarrow } from "../features/analysis/components/Filter";

type AnalysisScreenProps = NativeStackScreenProps<
  SecurityStackParamList,
  "Analysis"
>;

type RiskBucket =
  | "all"
  | "itemsToFix"
  | "compromised"
  | "reused"
  | "weak"
  | "similar";
type QualityBucket = "all" | "strong" | "medium" | "weak";
type AnalysisTab = "quality" | "risk";
type FilterItem = { key: string; title: string };
type Severity = "Critical" | "High" | "Medium" | "Low" | "OK";

const GAP = 8;

function filterValuesWithNonEmptySecrets(values: any[]) {
  const out: any[] = [];

  for (const v of values ?? []) {
    if (!v?.modules || !Array.isArray(v.modules)) continue;

    const keptModules = v.modules.filter((m: any) => {
      const isPwd = m?.module === ModulesEnum.PASSWORD;
      const isWifi = m?.module === ModulesEnum.WIFI;
      if (!isPwd && !isWifi) return false;

      const secret = isPwd
        ? String((m as any)?.value ?? "")
        : String(((m as WifiModuleType)?.value ?? ""));

      return secret.trim().length > 0;
    });

    if (keptModules.length === 0) continue;
    out.push({ ...v, modules: keptModules });
  }

  return out;
}

function getItemRisk(it: any) {
  const flags = it?.flags ?? {};
  const strength = it?.strength as PasswordStrengthLevel;
  const riskScore = riskScoreFromCached(strength, flags);

  const compromised = !!flags.isCompromised;
  const reused = (flags.reuseGroupSize ?? 0) >= 2;
  const similar = (flags.variantGroupSize ?? 0) >= 2;
  const tooShort = !!flags.isShort;
  const sequential = !!flags.hasSequential;
  const repeated = !!flags.hasRepeatedChars;
  const weak = strength === PasswordStrengthLevel.WEAK;

  return {
    compromised,
    reused,
    similar,
    weak,
    tooShort,
    sequential,
    repeated,
    weight: riskScore,
  };
}

function matchesRiskBucket(it: any, bucket: RiskBucket) {
  const risk = getItemRisk(it);

  if (bucket === "all") return true;
  if (bucket === "itemsToFix") return risk.weight > 0;
  if (bucket === "compromised") return risk.compromised;
  if (bucket === "reused") return risk.reused;
  if (bucket === "similar") return risk.similar;
  if (bucket === "weak")
    return risk.weak || risk.tooShort || risk.sequential || risk.repeated;

  return true;
}

function matchesQualityBucket(it: any, bucket: QualityBucket) {
  const strength = it?.strength as PasswordStrengthLevel;
  if (bucket === "all") return true;
  if (bucket === "strong") return strength === PasswordStrengthLevel.STRONG;
  if (bucket === "medium") return strength === PasswordStrengthLevel.MEDIUM;
  return strength === PasswordStrengthLevel.WEAK;
}

function strengthRank(strength: PasswordStrengthLevel) {
  if (strength === PasswordStrengthLevel.WEAK) return 0;
  if (strength === PasswordStrengthLevel.MEDIUM) return 1;
  return 2;
}

function sortByRiskThenTitle(a: any, b: any) {
  const ra = getItemRisk(a).weight;
  const rb = getItemRisk(b).weight;
  if (rb !== ra) return rb - ra;
  return String(a?.title ?? "").localeCompare(String(b?.title ?? ""));
}

function sortByStrengthThenTitle(a: any, b: any) {
  const strengthDelta = strengthRank(a.strength) - strengthRank(b.strength);
  if (strengthDelta !== 0) return strengthDelta;
  if (a.entropyBits !== b.entropyBits) return a.entropyBits - b.entropyBits;
  return String(a?.title ?? "").localeCompare(String(b?.title ?? ""));
}

function riskProgress(weight: number) {
  return Math.min(1, Math.max(0, weight / 100));
}

const AnalysisScreen: React.FC<AnalysisScreenProps> = ({ navigation }) => {
  const vault = useVault();
  const { getMaster } = useAuthMaster();
  const { isCloudOnline } = useOnline();
  const {
    theme,
    darkmode,
    setHeaderSpacing,
    setTitlebarCenterGap,
    setTitlebarOverlayDragEnabled,
  } = useTheme();
  const { width } = useWindowDimensions();
  const { t } = useTranslation();
  const screenContentStyle = getScreenContentStyle(theme);
  const itemSurfaceStyle = getItemSurfaceStyle(theme);

  const isWide = width > 720;

  const [cache, setCache] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [activeTab, setActiveTab] = useState<AnalysisTab>("quality");
  const [qualityBucket, setQualityBucket] = useState<QualityBucket>("all");
  const [riskBucket, setRiskBucket] = useState<RiskBucket>("itemsToFix");
  const [searchQuery, setSearchQuery] = useState("");
  const [appliedQuery, setAppliedQuery] = useState("");
  const [filterHeight, setFilterHeight] = useState(32);
  const listTopInset = filterHeight + GAP;

  useEffect(() => {
    if (Platform.OS !== "web" || typeof document === "undefined") return;

    const style = document.createElement("style");
    style.textContent = `
      [data-clavispass-analysis-list-scroll]::-webkit-scrollbar-track,
      [data-clavispass-analysis-list-scroll] *::-webkit-scrollbar-track {
        margin-top: ${listTopInset}px;
      }
    `;
    document.head.appendChild(style);
    return () => style.remove();
  }, [listTopInset]);

  const deferredAppliedQuery = useDeferredValue(appliedQuery.trim());
  const scrollRef = React.useRef<ScrollView>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ y: 0, animated: false });
  }, [activeTab, qualityBucket, riskBucket, deferredAppliedQuery]);

  useScrollToTop(
    React.useRef({
      scrollToTop: () => {
        scrollRef.current?.scrollTo({ y: 0, animated: true });
      },
    })
  );

  useFocusEffect(
    React.useCallback(() => {
      setHeaderSpacing(0);
      setTitlebarCenterGap(0);
      setTitlebarOverlayDragEnabled(false);

      return () => {
        setTitlebarCenterGap(0);
      };
    }, [
      setHeaderSpacing,
      setTitlebarCenterGap,
      setTitlebarOverlayDragEnabled,
    ])
  );

  useEffect(() => {
    const id = setTimeout(() => {
      startTransition(() => setAppliedQuery(searchQuery));
    }, Platform.OS === "web" ? 80 : 140);

    return () => clearTimeout(id);
  }, [searchQuery]);

  useEffect(() => {
    const master = getMaster();
    if (!master || !vault.isUnlocked) {
      setIsLoading(false);
      setCache(null);
      return;
    }

    let cancelled = false;
    setIsLoading(true);

    InteractionManager.runAfterInteractions(() => {
      if (cancelled) return;

      (async () => {
        try {
          const full = vault.exportFullData();
          const filteredValues = filterValuesWithNonEmptySecrets(
            full?.values ?? []
          );
          const pepper = await deriveAnalysisPepperFromMaster(master);
          const result = await buildAnalysisCache(filteredValues, pepper, {
            includePwned: isCloudOnline,
          });

          startTransition(() => {
            if (!cancelled) {
              setCache(result);
              setIsLoading(false);
            }
          });
        } catch {
          if (!cancelled) {
            setCache(null);
            setIsLoading(false);
          }
        }
      })();
    });

    return () => {
      cancelled = true;
    };
  }, [vault.dirty, vault.isUnlocked, getMaster, isCloudOnline]);

  const list = cache?.list ?? [];
  const counts = cache?.counts ?? {
    weak: 0,
    medium: 0,
    strong: 0,
    reused: 0,
    variants: 0,
    short: 0,
    sequential: 0,
    compromised: 0,
  };

  const qualityCounts = useMemo(
    () => ({
      all: list.length,
      weak: counts.weak,
      medium: counts.medium,
      strong: counts.strong,
    }),
    [counts.medium, counts.strong, counts.weak, list.length]
  );

  const riskCounts = useMemo(() => {
    let risky = 0;
    for (const item of list) {
      if (getItemRisk(item).weight > 0) risky++;
    }

    return {
      all: list.length,
      itemsToFix: risky,
      compromised: counts.compromised,
      reused: counts.reused,
      weak:
        list.filter((item: any) => {
          const risk = getItemRisk(item);
          return (
            risk.weak ||
            risk.tooShort ||
            risk.sequential ||
            risk.repeated
          );
        }).length,
      similar: counts.variants,
    };
  }, [counts.compromised, counts.reused, counts.variants, list]);

  const qualityFilters = useMemo<FilterItem[]>(
    () => [
      { key: "all", title: `${t("analysis:all")} · ${qualityCounts.all}` },
      { key: "weak", title: `${t("analysis:weak")} · ${qualityCounts.weak}` },
      {
        key: "medium",
        title: `${t("analysis:medium")} · ${qualityCounts.medium}`,
      },
      {
        key: "strong",
        title: `${t("analysis:strong")} · ${qualityCounts.strong}`,
      },
    ],
    [qualityCounts, t]
  );

  const riskFilters = useMemo<FilterItem[]>(
    () => [
      { key: "all", title: `${t("analysis:all")} · ${riskCounts.all}` },
      {
        key: "itemsToFix",
        title: `${t("analysis:risky")} · ${riskCounts.itemsToFix}`,
      },
      {
        key: "compromised",
        title: `${t("analysis:compromised")} · ${riskCounts.compromised}`,
      },
      {
        key: "reused",
        title: `${t("analysis:reused")} · ${riskCounts.reused}`,
      },
      { key: "weak", title: `${t("analysis:weak")} · ${riskCounts.weak}` },
      {
        key: "similar",
        title: `${t("analysis:similar")} · ${riskCounts.similar}`,
      },
    ],
    [riskCounts, t]
  );

  const query = deferredAppliedQuery ? normalize(deferredAppliedQuery) : "";

  const qualityValues = useMemo(() => {
    if (isLoading || activeTab !== "quality") return [];

    return list
      .filter((item: any) => matchesQualityBucket(item, qualityBucket))
      .filter((item: any) => {
        if (!query) return true;
        return String(item?.normalizedTitle ?? "").includes(query);
      })
      .sort(sortByStrengthThenTitle);
  }, [activeTab, isLoading, list, qualityBucket, query]);

  const riskValues = useMemo(() => {
    if (isLoading || activeTab !== "risk") return [];

    return list
      .filter((item: any) => matchesRiskBucket(item, riskBucket))
      .filter((item: any) => {
        if (!query) return true;
        return String(item?.normalizedTitle ?? "").includes(query);
      })
      .sort(sortByRiskThenTitle);
  }, [activeTab, isLoading, list, query, riskBucket]);

  const cardStyle: ViewStyle = {
    ...itemSurfaceStyle,
    borderRadius: 12,
    padding: 12,
    borderWidth: StyleSheet.hairlineWidth,
  };

  const pillCardStyle = (selected: boolean): StyleProp<ViewStyle> => [
    cardStyle,
    selected
      ? {
          backgroundColor:
            theme.colors.surfaceVariant ?? theme.colors.background,
          opacity: 0.95,
        }
      : undefined,
  ];

  const severityColor = (sev: Severity) => {
    if (sev === "Critical") return theme.colors.error;
    if (sev === "High") return theme.colors.error;
    if (sev === "Medium") return theme.colors.warning;
    if (sev === "Low") return theme.colors.primary;
    return theme.colors.success;
  };

  const progressTrackColor = (sev: Severity) => {
    if (sev === "Critical") return `${theme.colors.error}22`;
    if (sev === "High") return `${theme.colors.error}1A`;
    if (sev === "Medium") return `${theme.colors.warning}22`;
    if (sev === "Low") return `${theme.colors.primary}22`;
    return `${theme.colors.success}16`;
  };

  const renderEntryTitle = (item: CachedAnalysisItem, index: number) => (
    <View
      style={{
        flex: isWide ? 1 : undefined,
        alignSelf: isWide ? undefined : "stretch",
        minWidth: 0,
        flexDirection: "row",
        gap: 6,
      }}
    >
      <Text
        variant="titleSmall"
        style={{ color: theme.colors.primary, userSelect: "none" }}
      >
        {index + 1}.
      </Text>
      <View style={{ flex: 1, minWidth: 0 }}>
        <Text
          variant="titleSmall"
          style={{ userSelect: "none" }}
          numberOfLines={1}
        >
          {item.title || t("analysis:untitledEntry")}
        </Text>
        {item.secondaryTitle ? (
          <Text
            variant="bodySmall"
            style={{ color: theme.colors.onSurfaceVariant }}
            numberOfLines={1}
          >
            {item.secondaryTitle}
          </Text>
        ) : null}
      </View>
    </View>
  );

  const renderQualityItem = (item: CachedAnalysisItem, index: number) => {
    const strength = item.strength as PasswordStrengthLevel;
    const strengthColor = getPasswordStrengthColor(strength, theme.colors);
    const strengthIcon = getPasswordStrengthIcon(strength);
    const compromised = !!item?.flags?.isCompromised;
    const qualityProgress = Math.min(1, Math.max(0, item.entropyBits / 80));

    return (
      <Animated.View
        key={`${item.ref.valueId}:${item.ref.moduleId}:${item.ref.type}`}
        entering={FadeInDown.delay(Math.min(index, 8) * 35).duration(220)}
        style={{
          borderRadius: 12,
          overflow: "hidden",
          ...itemSurfaceStyle,
          borderWidth: StyleSheet.hairlineWidth,
        }}
      >
        <AnimatedPressable
          onPress={() => navigation.navigate("AnalysisDetail", { ref: item.ref })}
        >
          <View style={{ paddingVertical: 8, gap: 8 }}>
            <View
              style={{
                flexDirection: isWide ? "row" : "column",
                alignItems: isWide ? "center" : "flex-start",
                gap: 10,
                paddingHorizontal: 8,
              }}
            >
              {renderEntryTitle(item, index)}

              <View
                style={{
                  flexDirection: "row",
                  flexWrap: "wrap",
                  gap: 6,
                  maxWidth: isWide ? "60%" : "100%",
                  justifyContent: "flex-end",
                }}
              >
                <AppChip
                  compact
                  style={{ borderRadius: 12, backgroundColor: strengthColor }}
                  textStyle={{ color: "white", fontWeight: "800" }}
                  icon={() => (
                    <Icon source={strengthIcon} size={18} color="white" />
                  )}
                >
                  {t(`analysis:${String(strength).toLowerCase()}`)}
                </AppChip>
                {compromised ? (
                  <AppChip compact style={{ borderRadius: 12 }}>
                    {t("analysis:badge.compromised")}
                  </AppChip>
                ) : null}
              </View>
            </View>

            <Divider />

            <View
              style={{
                paddingHorizontal: 10,
                paddingVertical: 2,
                flexDirection: "row",
                alignItems: "center",
                gap: 12,
              }}
            >
              <View
                style={{
                  flex: 1,
                  height: 8,
                  borderRadius: 999,
                  backgroundColor: `${strengthColor}22`,
                  overflow: "hidden",
                }}
              >
                <View
                  style={{
                    width: `${qualityProgress * 100}%`,
                    height: "100%",
                    backgroundColor: strengthColor,
                  }}
                />
              </View>
            </View>
          </View>
        </AnimatedPressable>
      </Animated.View>
    );
  };

  const renderRiskItem = (item: CachedAnalysisItem, index: number) => {
    const risk = getItemRisk(item);
    const severity = severityForRiskScore(risk.weight);
    const pct = riskProgress(risk.weight);
    const fill = severityColor(severity);
    const track = progressTrackColor(severity);

    return (
      <Animated.View
        key={`${item.ref.valueId}:${item.ref.moduleId}:${item.ref.type}`}
        entering={FadeInDown.delay(Math.min(index, 8) * 35).duration(220)}
        style={{
          borderRadius: 12,
          overflow: "hidden",
          ...itemSurfaceStyle,
          borderWidth: StyleSheet.hairlineWidth,
        }}
      >
        <AnimatedPressable
          onPress={() => navigation.navigate("AnalysisDetail", { ref: item.ref })}
        >
          <View style={{ paddingVertical: 8, gap: 8 }}>
            <View
              style={{
                flexDirection: isWide ? "row" : "column",
                alignItems: isWide ? "center" : "flex-start",
                gap: 10,
                paddingHorizontal: 8,
              }}
            >
              {renderEntryTitle(item, index)}

              <View
                style={{
                  flexDirection: "row",
                  flexWrap: "wrap",
                  gap: 6,
                  maxWidth: isWide ? "60%" : "100%",
                  justifyContent: "flex-end",
                }}
              >
                {risk.compromised ? (
                  <AppChip compact style={{ borderRadius: 12 }}>
                    {t("analysis:badge.compromised")}
                  </AppChip>
                ) : null}
                {risk.reused ? (
                  <AppChip compact style={{ borderRadius: 12 }}>
                    {t("analysis:badge.reused")}
                  </AppChip>
                ) : null}
                {risk.similar ? (
                  <AppChip compact style={{ borderRadius: 12 }}>
                    {t("analysis:badge.similar")}
                  </AppChip>
                ) : null}
                {risk.tooShort ? (
                  <AppChip compact style={{ borderRadius: 12 }}>
                    {t("analysis:badge.short")}
                  </AppChip>
                ) : null}
                {risk.sequential ? (
                  <AppChip compact style={{ borderRadius: 12 }}>
                    {t("analysis:badge.sequential")}
                  </AppChip>
                ) : null}
                {risk.repeated ? (
                  <AppChip compact style={{ borderRadius: 12 }}>
                    {t("analysis:badge.repeated")}
                  </AppChip>
                ) : null}
              </View>
            </View>

            <Divider />

            <View
              style={{
                paddingHorizontal: 10,
                paddingVertical: 2,
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 12,
              }}
            >
              <Text
                style={{
                  fontWeight: "800",
                  opacity: 0.9,
                  userSelect: "none",
                  color: fill,
                }}
              >
                {t(`analysisDetail:risk${severity}`, {
                  defaultValue: severity,
                })}
              </Text>

              <View
                style={{
                  flex: 1,
                  height: 8,
                  borderRadius: 999,
                  backgroundColor: track,
                  overflow: "hidden",
                }}
              >
                <View
                  style={{
                    width: `${pct * 100}%`,
                    height: "100%",
                    backgroundColor: fill,
                  }}
                />
              </View>
            </View>
          </View>
        </AnimatedPressable>
      </Animated.View>
    );
  };

  const isQualityTab = activeTab === "quality";
  const visibleEntries = isQualityTab ? qualityValues : riskValues;
  const fadeStart = Math.max(0, filterHeight - 12);
  const webFade = `linear-gradient(to bottom, transparent ${fadeStart}px, black ${listTopInset}px, black 100%)`;
  const entryList = (
    <ScrollView
      ref={scrollRef}
      {...(Platform.OS === "web"
        ? { dataSet: { clavispassAnalysisListScroll: "" } }
        : {})}
      style={styles.listArea}
      scrollIndicatorInsets={{ top: listTopInset }}
      contentContainerStyle={{
        paddingTop: listTopInset,
        paddingRight: SCROLLBAR_CONTENT_GAP,
        paddingBottom: GAP,
        gap: 4,
      }}
    >
      {visibleEntries.length ? (
        visibleEntries.map(isQualityTab ? renderQualityItem : renderRiskItem)
      ) : (
        <View style={{ paddingVertical: 14, paddingHorizontal: 6 }}>
          <Text style={{ opacity: 0.7, userSelect: "none" }}>
            {t(
              isQualityTab
                ? "analysis:noQualityMatches"
                : "analysis:noRiskMatches",
            )}
          </Text>
        </View>
      )}
    </ScrollView>
  );

  const LoadingCard = () => (
    <View
      style={[
        cardStyle,
        {
          paddingVertical: 18,
          marginRight: SCROLLBAR_CONTENT_GAP,
          alignItems: "center",
          gap: 10,
        },
      ]}
    >
      <ActivityIndicator animating color={theme.colors.primary} />
      <Text style={{ fontWeight: "800", userSelect: "none" }}>
        {t("analysis:loadingTitle")}
      </Text>
      <Text style={{ opacity: 0.72, textAlign: "center", userSelect: "none" }}>
        {t("analysis:loadingHint")}
      </Text>
    </View>
  );

  const tabItems: Array<{
    key: AnalysisTab;
    title: string;
    count: number;
  }> = [
    {
      key: "quality",
      title: t("analysis:qualityTitle"),
      count: qualityCounts.all,
    },
    {
      key: "risk",
      title: t("analysis:riskTitle"),
      count: riskCounts.itemsToFix,
    },
  ];

  return (
    <AnimatedContainer>
      <FocusAwareStatusBar
        animated
        style={darkmode ? "light" : "dark"}
        translucent
      />

      <SearchHeader
        idPrefix="analysis"
        title={t("bar:Analysis")}
        placeholder={t("analysis:searchHint")}
        value={searchQuery}
        onChangeText={setSearchQuery}
        resetLabel={t("common:reset")}
        onBack={() => {
          if (navigation.canGoBack()) {
            navigation.goBack();
            return;
          }
          navigation.navigate("Security");
        }}
      />

      <View style={[screenContentStyle, { flex: 1, minHeight: 0, width: "100%" }]}>
        <View style={styles.panelContent}>
          {isLoading ? (
            <LoadingCard />
          ) : (
            <>
              <View style={styles.tabs}>
                {tabItems.map((tab) => (
                  <AnimatedPressable
                    key={tab.key}
                    onPress={() => setActiveTab(tab.key)}
                    borderless={false}
                    hoverBackgroundColor={
                      activeTab === tab.key ? null : undefined
                    }
                    style={[
                      pillCardStyle(activeTab === tab.key) as any,
                      {
                        flex: 1,
                        minWidth: 0,
                        overflow: "hidden",
                      },
                    ]}
                  >
                    <View
                      style={{
                        paddingVertical: 4,
                        paddingHorizontal: 10,
                        gap: 0,
                        minHeight: 40,
                        justifyContent: "center",
                      }}
                    >
                      <Text style={{ fontWeight: "800", userSelect: "none" }}>
                        {tab.title}
                      </Text>
                      <Text style={{ opacity: 0.72, userSelect: "none" }}>
                        {tab.count}
                      </Text>
                    </View>
                  </AnimatedPressable>
                ))}
              </View>

              <View style={styles.listArea}>
                {Platform.OS === "web" ? (
                  <View
                    style={[
                      styles.listArea,
                      { maskImage: webFade, WebkitMaskImage: webFade } as ViewStyle,
                    ]}
                  >
                    {entryList}
                  </View>
                ) : (
                  <MaskedView
                    style={styles.listArea}
                    maskElement={
                      <View style={styles.listArea}>
                        <LinearGradient
                          colors={["transparent", "transparent", "black"]}
                          locations={[0, fadeStart / listTopInset, 1]}
                          style={{ height: listTopInset }}
                        />
                        <View style={styles.opaqueMask} />
                      </View>
                    }
                  >
                    {entryList}
                  </MaskedView>
                )}
                <View
                  pointerEvents="box-none"
                  style={styles.filterOverlay}
                  onLayout={(event) => setFilterHeight(event.nativeEvent.layout.height)}
                >
                  <FiltersNarrow
                    key={activeTab}
                    filterItems={isQualityTab ? qualityFilters : riskFilters}
                    bucket={isQualityTab ? qualityBucket : riskBucket}
                    setBucket={(value) => {
                      if (isQualityTab) setQualityBucket(value as QualityBucket);
                      else setRiskBucket(value as RiskBucket);
                    }}
                  />
                </View>
              </View>
            </>
          )}
        </View>
      </View>
    </AnimatedContainer>
  );
};

const styles = StyleSheet.create({
  panelContent: {
    flex: 1,
    minHeight: 0,
    width: "100%",
    maxWidth: 1100,
    alignSelf: "center",
    gap: GAP,
  },
  tabs: {
    flexDirection: "row",
    gap: GAP,
    marginTop: 2,
    marginRight: SCROLLBAR_CONTENT_GAP,
    marginBottom: 2,
  },
  listArea: {
    flex: 1,
    minHeight: 0,
    width: "100%",
  },
  opaqueMask: {
    flex: 1,
    backgroundColor: "black",
  },
  filterOverlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: SCROLLBAR_CONTENT_GAP,
    zIndex: 1,
  },
});

export default AnalysisScreen;
