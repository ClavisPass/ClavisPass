import * as React from "react";
import { View, StyleSheet, Animated, Easing } from "react-native";
import type { BottomTabBarProps } from "@react-navigation/bottom-tabs";
import { Text } from "react-native-paper";
import { useTheme } from "../providers/ThemeProvider";
import { useOnline } from "../providers/OnlineProvider";
import AnimatedPressable from "../../shared/components/AnimatedPressable";
import { useTranslation } from "react-i18next";
import { emitOpenProfileMenu } from "../../infrastructure/events/profileMenuBus";
import {
  SIDEBAR_WIDTH,
  TITLEBAR_HEIGHT,
} from "../../shared/components/titlebarMetrics";
import { useSetting } from "../providers/SettingsProvider";
import { resolveWindowControlsSide } from "../../infrastructure/platform/windowControls";

export const sidebarWidth = SIDEBAR_WIDTH;
const OFFLINE_BAR_HEIGHT = 24;

export default function LeftSideTabBar({
  state,
  descriptors,
  navigation,
}: BottomTabBarProps) {
  const { theme, darkmode } = useTheme();
  const { isOnline } = useOnline();
  const { t } = useTranslation();
  const offlineHeight = React.useRef(new Animated.Value(0)).current;
  const offlineOpacity = React.useRef(new Animated.Value(0)).current;
  const { value: windowControlsStyle } = useSetting("WINDOW_CONTROLS_STYLE");
  const controlsLeft =
    resolveWindowControlsSide(windowControlsStyle) === "left";

  const reserveWindowControlsSpace = TITLEBAR_HEIGHT > 0 && controlsLeft;

  // The avatar tab (settings) sits at the bottom and opens the account menu.
  const mainRoutes = React.useMemo(
    () => state.routes.filter((route) => route.name !== "SettingsStack"),
    [state.routes],
  );
  const profileRoute = React.useMemo(
    () => state.routes.find((route) => route.name === "SettingsStack"),
    [state.routes],
  );
  const profileRef = React.useRef<View>(null);

  const openProfileMenu = () => {
    const node = profileRef.current as any;
    if (node?.measureInWindow) {
      node.measureInWindow(
        (x: number, y: number, width: number, height: number) =>
          emitOpenProfileMenu({ x, y, width, height }),
      );
      return;
    }
    emitOpenProfileMenu();
  };

  const focusedKey = state.routes[state.index]?.key;
  const activeNavBackgroundColor = darkmode
    ? theme.colors.secondaryContainer
    : "rgba(120, 127, 246, 0.11)";
  const inactiveContentColor = theme.colors.onSurfaceVariant;
  const activeLabelColor = theme.colors.onSurfaceVariant;

  React.useEffect(() => {
    const easing = Easing.bezier(0.2, 0.7, 0.3, 1);

    Animated.timing(offlineHeight, {
      toValue: isOnline ? 0 : OFFLINE_BAR_HEIGHT,
      duration: 250,
      easing,
      useNativeDriver: false,
    }).start();

    Animated.timing(offlineOpacity, {
      toValue: isOnline ? 0 : 1,
      duration: isOnline ? 200 : 250,
      easing,
      useNativeDriver: true,
    }).start();
  }, [isOnline, offlineHeight, offlineOpacity]);

  return (
    <View
      style={[
        {
          position: "absolute",
          left: 0,
          top: 0,
          bottom: 0,
          zIndex: 50,
          elevation: 50,
          width: SIDEBAR_WIDTH,
          paddingTop: reserveWindowControlsSpace ? TITLEBAR_HEIGHT + 8 : 8,
          paddingHorizontal: 8,
          paddingBottom: 8,
          borderTopWidth: 0,
          borderBottomWidth: 0,
          borderLeftWidth: 0,
          borderRightWidth: 0,
          backgroundColor: "transparent",
          justifyContent: "space-between",
        },
      ]}
    >
      <View style={styles.routeGroup}>
        {mainRoutes.map((route) => {
          const isFocused = route.key === focusedKey;
          const { options } = descriptors[route.key];
          const label =
            options.tabBarLabel ?? options.title ?? (route.name as string);
          const iconEl =
            options.tabBarIcon?.({
              focused: isFocused,
              color: isFocused ? theme.colors.primary : inactiveContentColor,
              size: 26,
            }) ?? null;

          const onPress = () => {
            const event = navigation.emit({
              type: "tabPress",
              target: route.key,
              canPreventDefault: true,
            });
            if (!isFocused && !event.defaultPrevented) {
              navigation.navigate(route.name as never);
            }
          };

          return (
            <AnimatedPressable
              key={route.key}
              // Roving tab stop: only the active item is reachable with Tab,
              // the others via Alt+1..4.
              {...(isFocused ? null : ({ dataSet: { kbdSkip: "1" } } as any))}
              onPress={onPress}
              style={[
                styles.item,
                {
                  backgroundColor: isFocused
                    ? activeNavBackgroundColor
                    : "transparent",
                  opacity: isOnline ? 1 : 0.85,
                },
              ]}
            >
              <View style={styles.itemInner}>
                {iconEl}
                <Text
                  style={[
                    styles.label,
                    {
                      color: isFocused
                        ? activeLabelColor
                        : inactiveContentColor,
                    },
                  ]}
                  numberOfLines={1}
                >
                  {t(`bar:${label}`)}
                </Text>
              </View>
            </AnimatedPressable>
          );
        })}
      </View>
      <View style={styles.bottomGroup}>
        {profileRoute ? (() => {
          const isFocused = profileRoute.key === focusedKey;
          const { options } = descriptors[profileRoute.key];
          const label =
            options.tabBarLabel ??
            options.title ??
            (profileRoute.name as string);
          const iconEl =
            options.tabBarIcon?.({
              focused: isFocused,
              color: isFocused ? theme.colors.primary : inactiveContentColor,
              size: 28,
            }) ?? null;

          return (
            <View ref={profileRef} collapsable={false}>
              <AnimatedPressable
                key={profileRoute.key}
                {...({ dataSet: { kbdSkip: "1" } } as any)}
                onPress={openProfileMenu}
                style={[
                  styles.item,
                  {
                    backgroundColor: isFocused
                      ? activeNavBackgroundColor
                      : "transparent",
                    opacity: isOnline ? 1 : 0.85,
                  },
                  styles.itemAction,
                ]}
              >
                <View style={styles.itemInner}>
                  {iconEl}
                  <Text
                    style={[
                      styles.label,
                      {
                        color: isFocused
                          ? activeLabelColor
                          : inactiveContentColor,
                      },
                    ]}
                    numberOfLines={1}
                  >
                    {t(`bar:${label}`)}
                  </Text>
                </View>
              </AnimatedPressable>
            </View>
          );
        })() : null}
        <Animated.View
          style={{
            height: offlineHeight,
            overflow: "hidden",
            marginTop: isOnline ? 0 : 8,
          }}
        >
        <Animated.View
          style={{
            flex: 1,
            opacity: offlineOpacity,
            backgroundColor: theme.colors.secondary,
            justifyContent: "center",
          }}
        >
          {!isOnline ? (
            <Text style={{ textAlign: "center", color: "white", fontSize: 11 }}>
              {t("common:offline")}
            </Text>
          ) : null}
        </Animated.View>
        </Animated.View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  item: {
    height: 64,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
  },
  routeGroup: {
    gap: 8,
  },
  bottomGroup: {
    gap: 0,
  },
  itemAction: {
    borderWidth: 0,
  },
  itemInner: {
    alignItems: "center",
  },
  label: {
    fontSize: 10,
    textAlign: "center",
    marginTop: 4,
  },
});
