import React, { useMemo, useState } from "react";
import {
  CommonActions,
  useFocusEffect,
  useNavigation,
} from "@react-navigation/native";
import type { BottomTabNavigationProp } from "@react-navigation/bottom-tabs";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import { Platform, ScrollView, StyleSheet, View } from "react-native";
import {
  Button,
  Divider,
  Icon,
  IconButton,
  Text,
  TextInput,
} from "react-native-paper";
import { Image } from "expo-image";
import { useTranslation } from "react-i18next";

import type {
  AppTabsParamList,
  SecurityStackParamList,
} from "../app/navigation/model/types";
import { useTheme } from "../app/providers/ThemeProvider";
import { useVault } from "../app/providers/VaultProvider";
import AnimatedContainer from "../shared/components/container/AnimatedContainer";
import Header from "../shared/components/Header";
import FocusAwareStatusBar from "../shared/components/FocusAwareStatusBar";
import AppChip from "../shared/components/chips/AppChip";
import AnimatedPressable from "../shared/components/AnimatedPressable";
import Modal from "../shared/components/modals/Modal";
import ModalSurface, {
  ModalActions,
} from "../shared/components/modals/ModalSurface";
import { deriveIdentityClusters } from "../features/identity/utils/deriveIdentityClusters";
import {
  buildFaviconUrl,
  normalizeUrl,
} from "../features/vault/utils/digitalCardTheme";
import AppIcon from "../shared/components/icons/AppIcon";
import IdentityEmailLogo from "../features/identity/components/IdentityEmailLogo";
import { getDefaultIdentityName } from "../features/identity/utils/identityDisplayName";
import {
  SCROLLBAR_CONTENT_GAP,
  getItemSurfaceStyle,
  getScreenContentStyle,
} from "../shared/ui/glass";

type IdentityDetailScreenProps = NativeStackScreenProps<
  SecurityStackParamList,
  "IdentityDetail"
>;

const failedFaviconUrls = new Set<string>();
const WEBSITE_COLLAPSED_LIMIT = 10;
const ENTRIES_COLLAPSED_LIMIT = 12;
const nonSelectableImageStyle =
  Platform.OS === "web"
    ? ({
        userSelect: "none",
        WebkitUserSelect: "none",
        WebkitUserDrag: "none",
      } as any)
    : null;

function WebsiteChip({ domain }: { domain: string }) {
  const { theme } = useTheme();
  const faviconUrl = buildFaviconUrl(normalizeUrl(domain)) ?? "";
  const [faviconFailed, setFaviconFailed] = useState(
    faviconUrl !== "" && failedFaviconUrls.has(faviconUrl),
  );

  React.useEffect(() => {
    setFaviconFailed(faviconUrl !== "" && failedFaviconUrls.has(faviconUrl));
  }, [faviconUrl]);

  const showFavicon = faviconUrl !== "" && !faviconFailed;

  return (
    <AppChip
      compact
      icon={({ color, size }) =>
        showFavicon ? (
          <Image
            style={[
              { width: size, height: size, borderRadius: 4 },
              nonSelectableImageStyle,
            ]}
            source={faviconUrl}
            contentFit="cover"
            transition={200}
            onError={() => {
              if (faviconUrl) failedFaviconUrls.add(faviconUrl);
              setFaviconFailed(true);
            }}
          />
        ) : (
          <AppIcon
            name="web"
            size={size}
            color={color ?? theme.colors.primary}
          />
        )
      }
      style={styles.chip}
    >
      {domain}
    </AppChip>
  );
}

const IdentityDetailScreen: React.FC<IdentityDetailScreenProps> = ({
  route,
  navigation,
}) => {
  const vault = useVault();
  const tabNav = useNavigation<BottomTabNavigationProp<AppTabsParamList>>();
  const { t } = useTranslation();
  const { globalStyles, theme, darkmode, setHeaderSpacing } = useTheme();
  const screenContentStyle = getScreenContentStyle(theme);
  const [displayName, setDisplayName] = useState("");
  const [draftDisplayName, setDraftDisplayName] = useState("");
  const [renameModalVisible, setRenameModalVisible] = useState(false);
  const [websitesExpanded, setWebsitesExpanded] = useState(false);
  const [entriesExpanded, setEntriesExpanded] = useState(false);
  const surfaceStyle = getItemSurfaceStyle(theme);
  const softSurfaceStyle = {
    backgroundColor: darkmode
      ? "rgba(255, 255, 255, 0.05)"
      : "rgba(120, 127, 246, 0.055)",
    borderColor: darkmode
      ? "rgba(255, 255, 255, 0.08)"
      : "rgba(120, 127, 246, 0.12)",
  };

  useFocusEffect(
    React.useCallback(() => {
      setHeaderSpacing(0);
    }, [setHeaderSpacing]),
  );

  const values = useMemo(() => {
    if (!vault.isUnlocked) return [];
    try {
      return vault.exportFullData().values ?? [];
    } catch {
      return [];
    }
  }, [vault, vault.dirty, vault.isUnlocked]);

  const identity = useMemo(
    () =>
      deriveIdentityClusters(values).find(
        (item) => item.id === route.params.identityId,
      ) ?? null,
    [route.params.identityId, values],
  );

  React.useEffect(() => {
    setWebsitesExpanded(false);
    setEntriesExpanded(false);
  }, [route.params.identityId]);

  const defaultIdentityName = identity
    ? getDefaultIdentityName(identity.email)
    : t("bar:Identities");
  const title = displayName.trim() || defaultIdentityName;
  const visibleDomains =
    identity &&
    !websitesExpanded &&
    identity.domains.length > WEBSITE_COLLAPSED_LIMIT
      ? identity.domains.slice(0, WEBSITE_COLLAPSED_LIMIT)
      : (identity?.domains ?? []);
  const hiddenDomainsCount = identity
    ? identity.domains.length - visibleDomains.length
    : 0;
  const visibleEntries =
    identity &&
    !entriesExpanded &&
    identity.entries.length > ENTRIES_COLLAPSED_LIMIT
      ? identity.entries.slice(0, ENTRIES_COLLAPSED_LIMIT)
      : (identity?.entries ?? []);
  const hiddenEntriesCount = identity
    ? identity.entries.length - visibleEntries.length
    : 0;
  const dataPointCount = identity
    ? 1 +
      identity.usernames.length +
      identity.domains.length +
      identity.moduleTypes.length
    : 0;

  const openEntry = (entryId: string) => {
    const value = values.find((item) => item.id === entryId);
    if (!value) return;

    tabNav.dispatch(
      CommonActions.navigate({
        name: "HomeStack",
        params: {
          screen: "Edit",
          params: { value, returnTo: "SecurityStack" },
        },
      }),
    );
  };

  const openRenameModal = () => {
    setDraftDisplayName(displayName.trim() || defaultIdentityName);
    setRenameModalVisible(true);
  };

  const applyDisplayName = () => {
    setDisplayName(draftDisplayName.trim());
    setRenameModalVisible(false);
  };

  return (
    <AnimatedContainer style={globalStyles.container}>
      <FocusAwareStatusBar
        animated
        style={darkmode ? "light" : "dark"}
        translucent
      />

      <Header title={title} onPress={() => navigation.goBack()} />

      <View style={{ flex: 1, width: "100%", ...screenContentStyle }}>
        <ScrollView
          style={{ flex: 1, width: "100%" }}
          contentContainerStyle={{
            gap: 8,
            paddingRight: SCROLLBAR_CONTENT_GAP,
            paddingBottom: 8,
            alignSelf: "center",
            width: "100%",
            maxWidth: 980,
          }}
        >
          {!identity ? (
            <View style={[styles.emptyState, surfaceStyle]}>
              <View
                style={[
                  styles.emptyIcon,
                  { backgroundColor: `${theme.colors.primary}14` },
                ]}
              >
                <Icon
                  source="account-search-outline"
                  size={28}
                  color={theme.colors.primary}
                />
              </View>
              <Text style={styles.emptyText}>
                {t("identities:detailMissing")}
              </Text>
            </View>
          ) : (
            <>
              <View style={[styles.heroPanel, surfaceStyle]}>
                <View style={styles.heroTopRow}>
                  <View style={styles.heroLogoShell}>
                    <IdentityEmailLogo email={identity.email} size={56} />
                  </View>
                  <View style={{ flex: 1, minWidth: 0 }}>
                    <Text
                      variant="titleLarge"
                      style={{ fontWeight: "900" }}
                      numberOfLines={1}
                    >
                      {title}
                    </Text>
                    <Text style={{ opacity: 0.68 }} numberOfLines={1}>
                      {identity.email}
                    </Text>
                  </View>
                  <IconButton
                    icon="pencil-outline"
                    size={19}
                    onPress={openRenameModal}
                    accessibilityLabel={t("common:edit")}
                    style={[
                      styles.renameButton,
                      { backgroundColor: `${theme.colors.primary}10` },
                    ]}
                    iconColor={theme.colors.primary}
                  />
                </View>

                <View style={styles.heroMetricRow}>
                  <View style={[styles.heroMetric, softSurfaceStyle]}>
                    <Icon
                      source="key-chain"
                      size={19}
                      color={theme.colors.primary}
                    />
                    <Text style={styles.heroMetricText}>
                      {t("identities:accountsCount", {
                        count: identity.entries.length,
                      })}
                    </Text>
                  </View>
                  <View style={[styles.heroMetric, softSurfaceStyle]}>
                    <Icon source="web" size={19} color={theme.colors.primary} />
                    <Text style={styles.heroMetricText}>
                      {t("identities:websitesCount", {
                        count: identity.domains.length,
                      })}
                    </Text>
                  </View>
                  <View
                    style={[
                      styles.heroMetric,
                      styles.entryRiskPill,
                      { borderColor: `${theme.colors.error}30` },
                    ]}
                  >
                    <Icon
                      source="alert-circle-outline"
                      size={19}
                      color={theme.colors.error}
                    />
                    <Text
                      style={[
                        styles.heroMetricText,
                        { color: theme.colors.error },
                      ]}
                    >
                      {t("identities:risksCount", {
                        count: identity.riskCount,
                      })}
                    </Text>
                  </View>
                </View>
              </View>

              <View style={[styles.panel, surfaceStyle]}>
                <View style={styles.sectionHeader}>
                  <View
                    style={[
                      styles.sectionIcon,
                      { backgroundColor: `${theme.colors.primary}14` },
                    ]}
                  >
                    <Icon
                      source="radar"
                      size={20}
                      color={theme.colors.primary}
                    />
                  </View>
                  <Text style={styles.sectionTitle}>
                    {t("identities:exposureTitle")}
                  </Text>
                </View>
                <View style={styles.exposureGrid}>
                  <View style={[styles.exposureCell, softSurfaceStyle]}>
                    <Icon
                      source="shield-search"
                      size={18}
                      color={theme.colors.primary}
                    />
                    <Text style={styles.exposureValue}>
                      {t("identities:confidenceExactEmail")}
                    </Text>
                    <Text style={styles.exposureLabel}>
                      {t("identities:likelySameIdentity")}
                    </Text>
                  </View>
                  <View style={[styles.exposureCell, softSurfaceStyle]}>
                    <Icon
                      source={
                        identity.riskCount > 0
                          ? "alert-circle-outline"
                          : "check-circle-outline"
                      }
                      size={18}
                      color={
                        identity.riskCount > 0
                          ? theme.colors.error
                          : theme.colors.primary
                      }
                    />
                    <Text
                      style={[
                        styles.exposureValue,
                        identity.riskCount > 0
                          ? { color: theme.colors.error }
                          : null,
                      ]}
                    >
                      {identity.riskCount > 0
                        ? t("identities:risksCount", {
                            count: identity.riskCount,
                          })
                        : t("analysisDetail:riskOk")}
                    </Text>
                    <Text style={styles.exposureLabel}>
                      {identity.riskCount > 0
                        ? t("identities:exposureHint")
                        : t("identities:noExposureHint")}
                    </Text>
                  </View>
                  <View style={[styles.exposureCell, softSurfaceStyle]}>
                    <Icon
                      source="database-outline"
                      size={18}
                      color={theme.colors.primary}
                    />
                    <Text style={styles.exposureValue}>
                      {t("identities:dataPointsCount", {
                        count: dataPointCount,
                      })}
                    </Text>
                    <Text style={styles.exposureLabel}>
                      {t("identities:dataSignalsTitle")}
                    </Text>
                  </View>
                </View>
              </View>

              <View style={[styles.panel, surfaceStyle]}>
                <View style={styles.sectionHeader}>
                  <View
                    style={[
                      styles.sectionIcon,
                      { backgroundColor: `${theme.colors.primary}14` },
                    ]}
                  >
                    <Icon
                      source="lightbulb-outline"
                      size={20}
                      color={theme.colors.primary}
                    />
                  </View>
                  <Text style={styles.sectionTitle}>
                    {t("identities:insightsTitle")}
                  </Text>
                </View>
                <View style={styles.insightList}>
                  <View style={styles.insightRow}>
                    <Icon
                      source="email-outline"
                      size={17}
                      color={theme.colors.primary}
                    />
                    <Text style={styles.insightText}>
                      {t("identities:insightAccounts", {
                        email: identity.email,
                        count: identity.entries.length,
                      })}
                    </Text>
                  </View>
                  <View style={styles.insightRow}>
                    <Icon source="web" size={17} color={theme.colors.primary} />
                    <Text style={styles.insightText}>
                      {identity.domains.length > 3
                        ? t("identities:insightDomains", {
                            count: identity.domains.length,
                          })
                        : t("identities:insightFocusedUse")}
                    </Text>
                  </View>
                  <View style={styles.insightRow}>
                    <Icon
                      source={
                        identity.riskCount > 0
                          ? "alert-circle-outline"
                          : "check-circle-outline"
                      }
                      size={17}
                      color={
                        identity.riskCount > 0
                          ? theme.colors.error
                          : theme.colors.primary
                      }
                    />
                    <Text
                      style={[
                        styles.insightText,
                        identity.riskCount > 0
                          ? { color: theme.colors.error }
                          : null,
                      ]}
                    >
                      {identity.riskCount > 0
                        ? t("identities:insightRisks", {
                            count: identity.riskCount,
                          })
                        : t("identities:insightNoRisks")}
                    </Text>
                  </View>
                  {identity.usernames.length > 0 ? (
                    <View style={styles.insightRow}>
                      <Icon
                        source="account-outline"
                        size={17}
                        color={theme.colors.primary}
                      />
                      <Text style={styles.insightText}>
                        {t("identities:insightAliases", {
                          count: identity.usernames.length,
                        })}
                      </Text>
                    </View>
                  ) : null}
                </View>
              </View>

              {identity.usernames.length > 0 ? (
                <View style={[styles.panel, surfaceStyle]}>
                  <View style={styles.sectionHeader}>
                    <View
                      style={[
                        styles.sectionIcon,
                        { backgroundColor: `${theme.colors.primary}14` },
                      ]}
                    >
                      <Icon
                        source="account-outline"
                        size={20}
                        color={theme.colors.primary}
                      />
                    </View>
                    <Text style={styles.sectionTitle}>
                      {t("identities:usernamesTitle")}
                    </Text>
                  </View>
                  <View style={styles.chipWrap}>
                    {identity.usernames.map((username) => (
                      <AppChip
                        key={username}
                        compact
                        icon="account-outline"
                        style={styles.chip}
                      >
                        {username}
                      </AppChip>
                    ))}
                  </View>
                </View>
              ) : null}

              <View style={[styles.panel, surfaceStyle]}>
                <View style={styles.sectionHeader}>
                  <View
                    style={[
                      styles.sectionIcon,
                      { backgroundColor: `${theme.colors.primary}14` },
                    ]}
                  >
                    <Icon source="web" size={20} color={theme.colors.primary} />
                  </View>
                  <Text style={styles.sectionTitle}>
                    {t("identities:websitesTitle")}
                  </Text>
                </View>
                <View style={styles.chipWrap}>
                  {identity.domains.length > 0 ? (
                    visibleDomains.map((domain) => (
                      <WebsiteChip key={domain} domain={domain} />
                    ))
                  ) : (
                    <Text style={styles.insightText}>
                      {t("identities:noWebsites")}
                    </Text>
                  )}
                  {hiddenDomainsCount > 0 ? (
                    <AppChip
                      compact
                      icon="chevron-down"
                      style={[styles.chip, styles.moreChip]}
                      onPress={() => setWebsitesExpanded(true)}
                    >
                      {t("identities:showMore", { count: hiddenDomainsCount })}
                    </AppChip>
                  ) : null}
                </View>
                {websitesExpanded &&
                identity.domains.length > WEBSITE_COLLAPSED_LIMIT ? (
                  <Button
                    compact
                    icon="chevron-up"
                    mode="text"
                    onPress={() => setWebsitesExpanded(false)}
                    labelStyle={styles.showLessText}
                    style={styles.showLessButton}
                  >
                    {t("identities:showLess")}
                  </Button>
                ) : null}
              </View>

              <View style={[styles.panel, surfaceStyle]}>
                <View style={styles.linkedHeaderRow}>
                  <View style={styles.sectionHeader}>
                    <View
                      style={[
                        styles.sectionIcon,
                        { backgroundColor: `${theme.colors.primary}14` },
                      ]}
                    >
                      <Icon
                        source="link-variant"
                        size={20}
                        color={theme.colors.primary}
                      />
                    </View>
                    <Text style={styles.sectionTitle}>
                      {t("identities:linkedEntries")}
                    </Text>
                  </View>
                </View>
                <View style={[styles.blastRadiusNote, softSurfaceStyle]}>
                  <Icon
                    source="target"
                    size={17}
                    color={theme.colors.primary}
                  />
                  <View style={{ flex: 1, minWidth: 0 }}>
                    <Text style={styles.blastRadiusTitle}>
                      {t("identities:blastRadiusTitle")}
                    </Text>
                    <Text style={styles.blastRadiusText}>
                      {t("identities:blastRadiusHint")}
                    </Text>
                  </View>
                </View>
                <View style={styles.entryList}>
                  {visibleEntries.map((entry, index) => (
                    <React.Fragment key={entry.id}>
                      {index > 0 ? (
                        <Divider style={styles.entryDivider} />
                      ) : null}
                      <AnimatedPressable
                        onPress={() => openEntry(entry.id)}
                        style={[styles.entryRow, surfaceStyle]}
                        hoverBackgroundColor={
                          darkmode
                            ? "rgba(120, 127, 246, 0.12)"
                            : "rgba(120, 127, 246, 0.08)"
                        }
                      >
                        <View style={styles.entryMainRow}>
                          <View
                            style={[
                              styles.entryIcon,
                              { backgroundColor: `${theme.colors.primary}12` },
                            ]}
                          >
                            <Icon
                              source="card-account-details-outline"
                              size={20}
                              color={theme.colors.primary}
                            />
                          </View>
                          <View style={styles.entryTitleBlock}>
                            <Text style={styles.entryTitle} numberOfLines={1}>
                              {entry.title}
                            </Text>
                            <View style={styles.entryInlineMetaRow}>
                              <View style={styles.entryMetaItem}>
                                <Icon
                                  source="web"
                                  size={13}
                                  color={theme.colors.primary}
                                />
                                <Text
                                  style={styles.entryMetaText}
                                  numberOfLines={1}
                                >
                                  {entry.domains[0] ?? t("identities:noDomain")}
                                </Text>
                              </View>
                              <View style={styles.entryMetaDot} />
                              <View style={styles.entryMetaItem}>
                                <Icon
                                  source="card-text-outline"
                                  size={13}
                                  color={theme.colors.primary}
                                />
                                <Text style={styles.entryMetaText}>
                                  {t("identities:entryInfoCount", {
                                    count: entry.moduleTypes.length,
                                  })}
                                </Text>
                              </View>
                              {entry.hasRisk ? (
                                <>
                                  <View style={styles.entryMetaDot} />
                                  <View style={styles.entryMetaItem}>
                                    <Icon
                                      source="alert-circle-outline"
                                      size={13}
                                      color={theme.colors.error}
                                    />
                                    <Text
                                      style={[
                                        styles.entryMetaText,
                                        { color: theme.colors.error },
                                      ]}
                                    >
                                      {t("identities:risksCount", { count: 1 })}
                                    </Text>
                                  </View>
                                </>
                              ) : null}
                            </View>
                          </View>
                          <Icon
                            source="chevron-right"
                            size={18}
                            color={theme.colors.primary}
                          />
                        </View>
                      </AnimatedPressable>
                    </React.Fragment>
                  ))}
                  {hiddenEntriesCount > 0 ? (
                    <AppChip
                      compact
                      icon="chevron-down"
                      style={[styles.chip, styles.moreChip]}
                      onPress={() => setEntriesExpanded(true)}
                    >
                      {t("identities:showMore", { count: hiddenEntriesCount })}
                    </AppChip>
                  ) : null}
                </View>
                {entriesExpanded &&
                identity.entries.length > ENTRIES_COLLAPSED_LIMIT ? (
                  <View style={styles.showLessRow}>
                    <Button
                      compact
                      icon="chevron-up"
                      mode="text"
                      onPress={() => setEntriesExpanded(false)}
                      labelStyle={styles.showLessText}
                      style={styles.showLessButton}
                    >
                      {t("identities:showLess")}
                    </Button>
                  </View>
                ) : null}
              </View>
            </>
          )}
        </ScrollView>
      </View>
      <Modal
        visible={renameModalVisible}
        avoidKeyboard
        onDismiss={() => setRenameModalVisible(false)}
      >
        <ModalSurface
          width={360}
          title={t("identities:renameTitle")}
          description={identity?.email}
          footer={
            <ModalActions>
              <Button
                style={styles.modalButton}
                onPress={() => setRenameModalVisible(false)}
              >
                {t("common:cancel")}
              </Button>
              <Button
                mode="contained"
                style={styles.modalButton}
                onPress={applyDisplayName}
              >
                {t("common:save")}
              </Button>
            </ModalActions>
          }
        >
          <TextInput
            autoFocus
            selectTextOnFocus
            mode="outlined"
            value={draftDisplayName}
            placeholder={t("identities:displayNamePlaceholder")}
            onChangeText={setDraftDisplayName}
            returnKeyType="done"
            onSubmitEditing={applyDisplayName}
            outlineStyle={globalStyles.outlineStyle}
            style={globalStyles.textInputStyle}
          />
        </ModalSurface>
      </Modal>
    </AnimatedContainer>
  );
};

const styles = StyleSheet.create({
  heroPanel: {
    borderRadius: 12,
    borderWidth: StyleSheet.hairlineWidth,
    padding: 8,
  },
  panel: {
    borderRadius: 12,
    borderWidth: StyleSheet.hairlineWidth,
    padding: 8,
  },
  chip: {
    borderRadius: 12,
  },
  renameButton: {
    width: 36,
    height: 36,
    margin: 0,
    borderRadius: 12,
    flexShrink: 0,
  },
  modalButton: {
    borderRadius: 12,
  },
  moreChip: {
    backgroundColor: "transparent",
  },
  chipWrap: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    marginTop: 8,
  },
  heroTopRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  heroLogoShell: {
    width: 68,
    height: 68,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(255, 255, 255, 0.34)",
  },
  heroMetricRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    marginTop: 8,
  },
  heroMetric: {
    minHeight: 38,
    borderRadius: 12,
    borderWidth: StyleSheet.hairlineWidth,
    paddingHorizontal: 8,
    paddingVertical: 8,
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  heroMetricText: {
    fontWeight: "700",
    userSelect: "none",
  },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    minWidth: 0,
  },
  sectionIcon: {
    width: 34,
    height: 34,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  sectionTitle: {
    fontWeight: "900",
    userSelect: "none",
    fontSize: 16,
  },
  insightText: {
    opacity: 0.76,
    userSelect: "none",
  },
  exposureGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    marginTop: 8,
  },
  exposureCell: {
    minHeight: 82,
    minWidth: 170,
    flexGrow: 1,
    flexBasis: 0,
    borderRadius: 12,
    borderWidth: StyleSheet.hairlineWidth,
    padding: 8,
    gap: 5,
  },
  exposureValue: {
    fontWeight: "900",
    userSelect: "none",
  },
  exposureLabel: {
    opacity: 0.66,
    fontSize: 12,
    lineHeight: 16,
    userSelect: "none",
  },
  insightList: {
    gap: 8,
    marginTop: 8,
  },
  insightRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 8,
    minWidth: 0,
  },
  linkedHeaderRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    flexWrap: "wrap",
    gap: 8,
  },
  entryList: {
    gap: 8,
    marginTop: 8,
  },
  entryDivider: {
    opacity: 0.5,
    marginHorizontal: 8,
  },
  blastRadiusNote: {
    minHeight: 54,
    borderRadius: 12,
    borderWidth: StyleSheet.hairlineWidth,
    padding: 8,
    marginTop: 8,
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 8,
  },
  blastRadiusTitle: {
    fontWeight: "900",
    fontSize: 12,
    lineHeight: 16,
    userSelect: "none",
  },
  blastRadiusText: {
    opacity: 0.68,
    fontSize: 12,
    lineHeight: 16,
    userSelect: "none",
  },
  entryRow: {
    minHeight: 64,
    borderWidth: StyleSheet.hairlineWidth,
    borderRadius: 12,
    paddingHorizontal: 8,
    paddingVertical: 8,
    overflow: "hidden",
  },
  entryMainRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    minWidth: 0,
  },
  entryIcon: {
    width: 38,
    height: 38,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  entryTitleBlock: {
    flex: 1,
    minWidth: 0,
    gap: 6,
  },
  entryTitle: {
    fontWeight: "800",
    userSelect: "none",
  },
  entryInlineMetaRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    alignItems: "center",
    columnGap: 6,
    rowGap: 3,
  },
  entryMetaItem: {
    minHeight: 18,
    maxWidth: "100%",
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  entryRiskPill: {
    backgroundColor: "rgba(244, 67, 54, 0.08)",
  },
  entryMetaDot: {
    width: 3,
    height: 3,
    borderRadius: 2,
    backgroundColor: "rgba(120, 127, 246, 0.38)",
  },
  entryMetaText: {
    opacity: 0.66,
    fontSize: 11,
    lineHeight: 14,
    userSelect: "none",
  },
  showLessRow: {
    alignItems: "center",
    marginTop: 8,
    marginBottom: 8,
  },
  showLessButton: {
    minWidth: 0,
    borderRadius: 12,
    alignSelf: "center",
    marginTop: 8,
  },
  showLessText: {
    fontSize: 12,
    lineHeight: 16,
    marginVertical: 0,
  },
  emptyState: {
    minHeight: 170,
    borderRadius: 12,
    borderWidth: StyleSheet.hairlineWidth,
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    padding: 8,
  },
  emptyIcon: {
    width: 54,
    height: 54,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
  },
  emptyText: {
    opacity: 0.72,
    textAlign: "center",
    userSelect: "none",
  },
});

export default IdentityDetailScreen;
