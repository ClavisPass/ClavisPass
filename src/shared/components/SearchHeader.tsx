import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  Keyboard,
  Platform,
  StyleSheet,
  View,
  useWindowDimensions,
} from "react-native";
import Constants from "expo-constants";
import { IconButton, Text } from "react-native-paper";
import { useIsFocused } from "@react-navigation/native";
import Animated, {
  Easing,
  FadeInLeft,
  FadeOutLeft,
  Layout,
  withTiming,
} from "react-native-reanimated";

import { useTheme } from "../../app/providers/ThemeProvider";
import { useSetting } from "../../app/providers/SettingsProvider";
import {
  getWideSearchCenterFlex,
  TITLEBAR_CONTROLS_WIDTH,
  TITLEBAR_HEIGHT,
} from "./titlebarMetrics";
import { resolveWindowControlsSide } from "../../infrastructure/platform/windowControls";
import SearchInput from "./SearchInput";
import { getGlassChromeStyle } from "../ui/glass";
import {
  WindowDragRegion,
  WindowNoDragRegion,
  windowNoDragStyle as webNoDragStyle,
} from "./WindowDragRegion";

const searchTransition = Easing.out(Easing.cubic);

const compactSearchEnter = () => {
  "worklet";
  return {
    initialValues: {
      opacity: 0,
      transform: [{ translateX: 96 }, { scaleX: 0.72 }],
    },
    animations: {
      opacity: withTiming(1, { duration: 190, easing: searchTransition }),
      transform: [
        {
          translateX: withTiming(0, {
            duration: 190,
            easing: searchTransition,
          }),
        },
        {
          scaleX: withTiming(1, {
            duration: 190,
            easing: searchTransition,
          }),
        },
      ],
    },
  };
};

const compactSearchExit = () => {
  "worklet";
  return {
    initialValues: {
      opacity: 1,
      transform: [{ translateX: 0 }, { scaleX: 1 }],
    },
    animations: {
      opacity: withTiming(0, { duration: 140, easing: searchTransition }),
      transform: [
        {
          translateX: withTiming(96, {
            duration: 140,
            easing: searchTransition,
          }),
        },
        {
          scaleX: withTiming(0.72, {
            duration: 140,
            easing: searchTransition,
          }),
        },
      ],
    },
  };
};

type SearchHeaderProps = {
  idPrefix: string;
  title: string;
  placeholder: string;
  value: string;
  onChangeText: (value: string) => void;
  onBack?: () => void;
  resetLabel?: string;
  marginBottom?: number;
  dismissCompactSearchSignal?: number;
  /** Buttons at the right edge of the header (e.g. a customize toggle). */
  rightActions?: React.ReactNode;
};

export default function SearchHeader({
  idPrefix,
  title,
  placeholder,
  value,
  onChangeText,
  onBack,
  resetLabel = "Reset",
  marginBottom = 0,
  dismissCompactSearchSignal = 0,
  rightActions,
}: SearchHeaderProps) {
  const { theme, darkmode } = useTheme();
  const { width } = useWindowDimensions();
  const isFocused = useIsFocused();
  const searchRef = useRef<any>(null);
  const suppressNextCompactSearchOpenRef = useRef(false);
  const [searchHeaderVisible, setSearchHeaderVisible] = useState(false);
  const { value: windowControlsStyle } = useSetting("WINDOW_CONTROLS_STYLE");

  const isCompactHeader = width < 600;
  const controlsLeft =
    resolveWindowControlsSide(windowControlsStyle) === "left";
  const wideSearchWidth = Math.min(340, Math.max(200, width * 0.32));
  const glassChromeStyle = getGlassChromeStyle(darkmode);

  const wideFlex = getWideSearchCenterFlex(
    Platform.OS === "web" && TITLEBAR_HEIGHT > 0 && !controlsLeft ? 104 : 0,
    width,
    wideSearchWidth,
  );

  useEffect(() => {
    if (!isCompactHeader) {
      setSearchHeaderVisible(false);
      return;
    }

    if (value.trim() !== "") setSearchHeaderVisible(true);
  }, [isCompactHeader, value]);

  useEffect(() => {
    if (Platform.OS !== "web") return;

    const styleId = `clavispass-${idPrefix}-search-selection-style`;
    if (document.getElementById(styleId)) return;

    const style = document.createElement("style");
    style.id = styleId;
    style.textContent = `
      #${idPrefix}-compact-search,
      #${idPrefix}-compact-search *,
      #${idPrefix}-wide-search,
      #${idPrefix}-wide-search * {
        -webkit-user-select: none;
        user-select: none;
      }

      #${idPrefix}-compact-search input,
      #${idPrefix}-compact-search textarea,
      #${idPrefix}-wide-search input,
      #${idPrefix}-wide-search textarea {
        -webkit-user-select: text;
        user-select: text;
      }

      #${idPrefix}-compact-search input::placeholder,
      #${idPrefix}-compact-search textarea::placeholder,
      #${idPrefix}-wide-search input::placeholder,
      #${idPrefix}-wide-search textarea::placeholder {
        -webkit-user-select: none;
        user-select: none;
      }
    `;
    document.head.appendChild(style);
  }, [idPrefix]);

  const closeCompactSearchIfEmpty = useCallback(() => {
    if (!isCompactHeader) return;
    if (!isFocused) return;
    if (value.trim() !== "") return;

    if (Platform.OS === "web" && searchHeaderVisible) {
      suppressNextCompactSearchOpenRef.current = true;
      window.setTimeout(() => {
        suppressNextCompactSearchOpenRef.current = false;
      }, 250);
    }

    searchRef.current?.blur?.();
    Keyboard.dismiss();
    setSearchHeaderVisible(false);
  }, [isCompactHeader, isFocused, searchHeaderVisible, value]);

  const lastDismissSignalRef = useRef(dismissCompactSearchSignal);

  useEffect(() => {
    if (lastDismissSignalRef.current === dismissCompactSearchSignal) return;

    lastDismissSignalRef.current = dismissCompactSearchSignal;
    closeCompactSearchIfEmpty();
  }, [closeCompactSearchIfEmpty, dismissCompactSearchSignal]);

  const openHeaderSearch = useCallback(() => {
    if (suppressNextCompactSearchOpenRef.current) {
      suppressNextCompactSearchOpenRef.current = false;
      return;
    }

    setSearchHeaderVisible(true);
    // The input mounts with an enter animation; retry so the keyboard opens
    // reliably on native.
    requestAnimationFrame(() => {
      searchRef.current?.focus?.();
    });
    setTimeout(() => {
      searchRef.current?.focus?.();
    }, 120);
  }, []);

  useEffect(() => {
    if (Platform.OS !== "web") return;

    const handleSearchShortcut = (event: KeyboardEvent) => {
      if (!isFocused) return;
      if (event.key === "Escape" && isCompactHeader && searchHeaderVisible) {
        event.preventDefault();
        event.stopPropagation();

        if (value.trim() === "") {
          setSearchHeaderVisible(false);
          return;
        }

        onChangeText("");
        requestAnimationFrame(() => {
          searchRef.current?.focus?.();
        });
        return;
      }

      if (!(event.ctrlKey || event.metaKey)) return;
      if (event.altKey) return;
      if (event.key.toLowerCase() !== "f") return;

      event.preventDefault();
      event.stopPropagation();

      if (isCompactHeader) {
        openHeaderSearch();
        return;
      }

      requestAnimationFrame(() => {
        searchRef.current?.focus?.();
      });
    };

    document.addEventListener("keydown", handleSearchShortcut, true);
    return () => {
      document.removeEventListener("keydown", handleSearchShortcut, true);
    };
  }, [
    isCompactHeader,
    isFocused,
    onChangeText,
    openHeaderSearch,
    searchHeaderVisible,
    value,
  ]);

  return (
    <View
      style={{
        ...glassChromeStyle,
        minHeight: 37 + Constants.statusBarHeight,
        width: "100%",
        display: "flex",
        flexDirection: "column",
        marginBottom,
        paddingTop: Constants.statusBarHeight + 4,
        paddingBottom: 3,
        borderRadius: 12,
        borderTopLeftRadius: 0,
        borderTopRightRadius: 0,
        borderBottomLeftRadius: 0,
        borderBottomRightRadius: 0,
        justifyContent: "center",
        borderBottomWidth: StyleSheet.hairlineWidth,
        borderTopWidth: 0,
        borderLeftWidth: 0,
        borderRightWidth: 0,
      }}
    >
      <View
        style={{
          width: "100%",
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
          minHeight: 34,
          paddingLeft:
            (Platform.OS === "web" &&
            TITLEBAR_HEIGHT > 0 &&
            isCompactHeader &&
            controlsLeft
              ? TITLEBAR_CONTROLS_WIDTH
              : 0) + (isCompactHeader && searchHeaderVisible ? 4 : 0),
          paddingRight:
            (Platform.OS === "web" && TITLEBAR_HEIGHT > 0 && !controlsLeft
              ? 104
              : 0) + (isCompactHeader && searchHeaderVisible ? 4 : 0),
          gap: 8,
          position: "relative",
          zIndex: 4,
        }}
      >
        {isCompactHeader && searchHeaderVisible ? (
          <Animated.View
            id={`${idPrefix}-compact-search`}
            entering={compactSearchEnter}
            exiting={compactSearchExit}
            layout={Layout.duration(180).easing(searchTransition)}
            style={[
              {
                flex: 1,
                height: 32,
                marginLeft: 0,
                overflow: "hidden",
                position: "relative",
                zIndex: 5,
              },
              webNoDragStyle,
            ]}
          >
            <View
              style={{
                height: 32,
                maxHeight: 32,
                flex: 1,
                ...webNoDragStyle,
              }}
            >
              <SearchInput
                ref={searchRef}
                autoFocus
                placeholder={placeholder}
                value={value}
                onChangeText={onChangeText}
                onBlur={closeCompactSearchIfEmpty}
                onSubmitEditing={closeCompactSearchIfEmpty}
                resetLabel={resetLabel}
                height={32}
                fontSize={16}
                compact
              />
            </View>
          </Animated.View>
        ) : (
          <Animated.View
            entering={FadeInLeft.duration(180).easing(searchTransition)}
            exiting={FadeOutLeft.duration(120).easing(searchTransition)}
            layout={Layout.duration(180).easing(searchTransition)}
            style={[
              {
                display: "flex",
                flexDirection: "row",
                alignItems: "center",
                flex: wideFlex.left,
                minWidth: 0,
                position: "relative",
                zIndex: 5,
              },
            ]}
          >
            {onBack ? (
              <WindowNoDragRegion>
                <IconButton
                  icon="chevron-left"
                  iconColor={theme.colors.primary}
                  size={20}
                  onPress={onBack}
                  style={[
                    { margin: 0 },
                    webNoDragStyle,
                    Platform.OS === "web"
                      ? ({ cursor: "pointer" } as any)
                      : null,
                  ]}
                />
              </WindowNoDragRegion>
            ) : null}
            <WindowDragRegion
              id={`${idPrefix}-header-title-drag-region`}
              enabled={isFocused && !searchHeaderVisible}
              style={{
                flex: 1,
                alignSelf: "stretch",
                justifyContent: "center",
              }}
            >
              <Text
                style={{
                  color: theme.colors.onSurfaceVariant,
                  userSelect: "none",
                  fontSize: 15,
                  marginLeft: onBack ? 0 : 16,
                }}
                variant="titleSmall"
                numberOfLines={1}
              >
                {title}
              </Text>
            </WindowDragRegion>
          </Animated.View>
        )}

        {!isCompactHeader ? (
          <WindowNoDragRegion
            id={`${idPrefix}-wide-search`}
            style={{
              height: 34,
              width: wideSearchWidth,
              flexShrink: 0,
            }}
          >
            <SearchInput
              ref={searchRef}
              placeholder={placeholder}
              onChangeText={onChangeText}
              value={value}
              resetLabel={resetLabel}
              height={34}
              fontSize={13}
            />
          </WindowNoDragRegion>
        ) : null}

        {isCompactHeader ? (
          !searchHeaderVisible ? (
            <WindowNoDragRegion
              style={{ flexDirection: "row", alignItems: "center" }}
            >
              {rightActions}
              <IconButton
                accessibilityLabel={placeholder}
                icon="magnify"
                iconColor={theme.colors.primary}
                size={22}
                onPress={openHeaderSearch}
                style={{
                  margin: 0,
                  marginRight: 8,
                  width: 36,
                  height: 32,
                  position: "relative",
                  zIndex: 5,
                  ...webNoDragStyle,
                }}
              />
            </WindowNoDragRegion>
          ) : null
        ) : (
          <>
            <WindowDragRegion
            id={`${idPrefix}-header-right-drag-region`}
            enabled={isFocused}
            style={[
              {
                flex: wideFlex.right,
                alignSelf: "stretch",
                minHeight: 34,
              },
            ]}
          />
          {rightActions ? (
            <WindowNoDragRegion
              style={{
                position: "absolute",
                right:
                  Platform.OS === "web" && TITLEBAR_HEIGHT > 0 && !controlsLeft
                    ? 104
                    : 0,
                top: 0,
                bottom: 0,
                flexDirection: "row",
                alignItems: "center",
                zIndex: 5,
              }}
            >
              {rightActions}
            </WindowNoDragRegion>
          ) : null}
          </>
        )}
      </View>
    </View>
  );
}
