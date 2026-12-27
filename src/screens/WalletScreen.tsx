import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Platform, ScrollView, View } from "react-native";
import { Button, Text } from "react-native-paper";
import { FlashList } from "@shopify/flash-list";
import {
  CommonActions,
  useNavigation,
  useScrollToTop,
} from "@react-navigation/native";
import type { BottomTabNavigationProp } from "@react-navigation/bottom-tabs";
import { useTranslation } from "react-i18next";

import AnimatedContainer from "../shared/components/container/AnimatedContainer";
import FocusAwareStatusBar from "../shared/components/FocusAwareStatusBar";
import SearchHeader from "../shared/components/SearchHeader";
import TotpItem from "../features/vault/components/items/TotpItem";
import CardItem from "../features/vault/components/items/CardItem";
import ModulesEnum from "../features/vault/model/ModulesEnum";
import ValuesType from "../features/vault/model/ValuesType";
import DigitalCardModuleType from "../features/vault/model/modules/DigitalCardModuleType";
import DigitalCardType from "../features/vault/model/DigitalCardType";
import { extractUrlFromEntry } from "../features/vault/utils/digitalCardTheme";
import { orderPinnedFirst } from "../features/vault/utils/pinnedEntries";
import { SCROLLBAR_CONTENT_GAP, getScreenContentStyle } from "../shared/ui/glass";
import { useTheme } from "../app/providers/ThemeProvider";
import { useVault } from "../app/providers/VaultProvider";
import AppIcon from "../shared/components/icons/AppIcon";
import type { AppTabsParamList } from "../app/navigation/model/types";

type TotpEntry = { key: string; item: ValuesType; value: string };
type CardEntry = {
  key: string;
  item: ValuesType;
  value: string;
  type: DigitalCardType;
  title: string;
  sourceUrl: string | null;
};

const CARD_WIDTH = 296;

// Web: while the pointer is over the card strip the vertical mouse wheel scrolls
// the strip sideways and never the page (native non-passive listener, so the
// page scroll can be cancelled). If the strip does not overflow, the page scrolls.
function HorizontalCardStrip({ children }: { children: React.ReactNode }) {
  const ref = useRef<ScrollView>(null);

  useEffect(() => {
    if (Platform.OS !== "web") return;
    const node = (ref.current as any)?.getScrollableNode?.() as HTMLElement | undefined;
    if (!node) return;

    // Ease towards a target offset instead of jumping per wheel notch.
    let target = node.scrollLeft;
    let frame: number | null = null;

    const step = () => {
      const max = node.scrollWidth - node.clientWidth;
      target = Math.min(Math.max(0, target), max);
      const distance = target - node.scrollLeft;
      if (Math.abs(distance) < 0.5) {
        node.scrollLeft = target;
        frame = null;
        return;
      }
      node.scrollLeft += distance * 0.2;
      frame = window.requestAnimationFrame(step);
    };

    const scrollTo = (next: number) => {
      target = next;
      if (frame === null) frame = window.requestAnimationFrame(step);
    };

    const onWheel = (event: WheelEvent) => {
      const { deltaX, deltaY, deltaMode, shiftKey } = event;
      if (node.scrollWidth <= node.clientWidth) return;
      const raw = shiftKey || Math.abs(deltaX) > Math.abs(deltaY)
        ? shiftKey ? deltaY || deltaX : deltaX
        : deltaY;
      const unit = deltaMode === 1 ? 16 : deltaMode === 2 ? node.clientWidth : 1;
      event.preventDefault();
      // Keep the target in sync when the user dragged/scrolled by other means.
      if (frame === null) target = node.scrollLeft;
      scrollTo(target + raw * unit);
    };

    node.addEventListener("wheel", onWheel, { passive: false });
    return () => {
      node.removeEventListener("wheel", onWheel);
      if (frame !== null) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <ScrollView
      ref={ref}
      horizontal
      showsHorizontalScrollIndicator={false}
      snapToInterval={Platform.OS === "web" ? undefined : CARD_WIDTH + 8}
      decelerationRate="fast"
      contentContainerStyle={{ gap: 8 }}
    >
      {children}
    </ScrollView>
  );
}

function WalletScreen() {
  const { theme, darkmode } = useTheme();
  const { t } = useTranslation();
  const vault = useVault();
  const tabNav = useNavigation<BottomTabNavigationProp<AppTabsParamList>>();
  const [searchQuery, setSearchQuery] = useState("");
  const listRef = useRef<any>(null);
  useScrollToTop(
    useRef({
      scrollToTop: () =>
        listRef.current?.scrollToOffset?.({ offset: 0, animated: true }),
    }),
  );
  const [dismissCompactSearchSignal, setDismissCompactSearchSignal] =
    useState(0);
  const dismissCompactSearchIfEmpty = useCallback(() => {
    setDismissCompactSearchSignal((current) => current + 1);
    return false;
  }, []);

  const values = useMemo<ValuesType[]>(() => {
    try {
      if (!vault.isUnlocked) return [];
      return vault.exportFullData()?.values ?? [];
    } catch {
      return [];
    }
  }, [vault.isUnlocked, vault.entries, vault.folders, vault.dirty]);

  const query = searchQuery.trim().toLowerCase();

  const totpEntries = useMemo<TotpEntry[]>(() => {
    const result: TotpEntry[] = [];
    for (const item of orderPinnedFirst(values)) {
      if (query && !item.title.toLowerCase().includes(query)) continue;
      for (const mod of item.modules) {
        if (mod.module !== ModulesEnum.TOTP) continue;
        result.push({
          key: `${item.id}:${mod.id}`,
          item,
          value: (mod as { value: string }).value,
        });
      }
    }
    return result;
  }, [values, query]);

  const cardEntries = useMemo<CardEntry[]>(() => {
    const result: CardEntry[] = [];
    for (const item of orderPinnedFirst(values)) {
      if (query && !item.title.toLowerCase().includes(query)) continue;
      for (const mod of item.modules) {
        if (mod.module !== ModulesEnum.DIGITAL_CARD) continue;
        const card = mod as DigitalCardModuleType;
        if (!card.value) continue;
        result.push({
          key: `${item.id}:${mod.id}`,
          item,
          value: card.value,
          type: card.type,
          title: item.title,
          sourceUrl: extractUrlFromEntry(item),
        });
      }
    }
    return result;
  }, [values, query]);

  const openEdit = useCallback(
    (item: ValuesType) => {
      const navigate = () =>
        tabNav.dispatch(
          CommonActions.navigate({
            name: "HomeStack",
            params: {
              screen: "Edit",
              params: { value: item, returnTo: "WalletStack" },
            },
          }),
        );
      if (Platform.OS === "web") requestAnimationFrame(navigate);
      else navigate();
    },
    [tabNav],
  );

  const openCardDetails = useCallback(
    (entry: CardEntry, extra: { accentColor?: string | null; faviconUrl?: string | null; sourceUrl?: string | null }) => {
      tabNav.dispatch(
        CommonActions.navigate({
          name: "HomeStack",
          params: {
            screen: "CardDetails",
            params: {
              value: entry.value,
              title: entry.title,
              type: entry.type,
              sourceUrl: extra.sourceUrl ?? entry.sourceUrl,
              faviconUrl: extra.faviconUrl ?? null,
              accentColor: extra.accentColor ?? null,
              returnTo: "WalletStack",
            },
          },
        }),
      );
    },
    [tabNav],
  );

  const screenContentStyle = getScreenContentStyle(theme);
  const listContentStyle = {
    paddingLeft: 0,
    paddingRight: SCROLLBAR_CONTENT_GAP,
    paddingTop: 0,
    paddingBottom: 16,
  };

  const openAddEntry = useCallback(() => {
    tabNav.dispatch(
      CommonActions.navigate({
        name: "HomeStack",
        params: { screen: "Home", params: { triggerAdd: Date.now() } },
      }),
    );
  }, [tabNav]);

  const hasAnyEntries = totpEntries.length > 0 || cardEntries.length > 0;

  const sectionTitle = (label: string, count: number) => (
    <Text
      variant="titleSmall"
      style={{ color: theme.colors.onSurfaceVariant, paddingBottom: 8 }}
    >
      {`${label} · ${count}`}
    </Text>
  );

  return (
    <AnimatedContainer>
      <FocusAwareStatusBar
        animated
        style={darkmode ? "light" : "dark"}
        translucent
      />
      <SearchHeader
        idPrefix="wallet"
        title={t("bar:Wallet")}
        placeholder={t("tools:walletSearch")}
        value={searchQuery}
        onChangeText={setSearchQuery}
        resetLabel={t("common:reset")}
        dismissCompactSearchSignal={dismissCompactSearchSignal}
      />
      <View
        onStartShouldSetResponderCapture={dismissCompactSearchIfEmpty}
        style={{
          flex: 1,
          width: "100%",
          minHeight: 0,
          ...screenContentStyle,
        }}
      >
        {!hasAnyEntries ? (
          <View
            style={{
              flex: 1,
              alignItems: "center",
              justifyContent: "center",
              padding: 16,
              gap: 16,
            }}
          >
            <Text
              variant="bodyMedium"
              style={{
                color: theme.colors.onSurfaceVariant,
                textAlign: "center",
                maxWidth: 360,
              }}
            >
              {query ? t("tools:walletNoResults") : t("tools:walletEmptyAll")}
            </Text>
            {!query ? (
              <Button
                mode="contained"
                icon={({ size }) => (
                  <AppIcon name="plus" size={size} color={theme.colors.onPrimary} />
                )}
                onPress={openAddEntry}
              >
                {t("tools:walletAddEntry")}
              </Button>
            ) : null}
          </View>
        ) : (
        <FlashList
          ref={listRef}
          data={totpEntries}
          keyExtractor={(entry) => entry.key}
          contentContainerStyle={listContentStyle}
          ListHeaderComponent={
            <View>
              {cardEntries.length > 0 ? (
                <View>
                  {sectionTitle(t("tools:walletCards"), cardEntries.length)}
                  <HorizontalCardStrip>
                    {cardEntries.map((entry, index) => (
                      <View key={entry.key} style={{ width: CARD_WIDTH }}>
                        <CardItem
                          title={entry.title}
                          value={entry.value}
                          type={entry.type}
                          item={entry.item}
                          sourceUrl={entry.sourceUrl}
                          index={index}
                          denseSpacing
                          denseHorizontalInset={0}
                          onPressEdit={() => openEdit(entry.item)}
                          onPress={({ accentColor, sourceUrl, faviconUrl }) =>
                            openCardDetails(entry, { accentColor, sourceUrl, faviconUrl })
                          }
                        />
                      </View>
                    ))}
                  </HorizontalCardStrip>
                </View>
              ) : null}
              {totpEntries.length > 0
                ? sectionTitle(t("tools:walletTwoFactor"), totpEntries.length)
                : null}
            </View>
          }
          renderItem={({ item, index }) => (
            <TotpItem
              value={item.value}
              item={item.item}
              index={index}
              denseSpacing
              denseHorizontalInset={0}
              onPress={() => openEdit(item.item)}
            />
          )}
        />
        )}
      </View>
    </AnimatedContainer>
  );
}

export default WalletScreen;
