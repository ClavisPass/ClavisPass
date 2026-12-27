import React, { ReactNode } from "react";
import { Platform, StyleSheet, View, useWindowDimensions } from "react-native";
import { IconButton, Text } from "react-native-paper";
import Constants from "expo-constants";
import FocusAwareStatusBar from "./FocusAwareStatusBar";
import { useTheme } from "../../app/providers/ThemeProvider";
import {
  TITLEBAR_CONTROLS_WIDTH,
  TITLEBAR_HEIGHT,
  TITLEBAR_RIGHT_CONTROLS_WIDTH,
} from "./titlebarMetrics";
import { useSetting } from "../../app/providers/SettingsProvider";
import { isTauriEnvironment } from "../../infrastructure/platform/isTauri";
import { resolveWindowControlsSide } from "../../infrastructure/platform/windowControls";
import { isDemoDistribution } from "../utils/distribution";
import { getGlassChromeStyle } from "../ui/glass";
import { WindowDragRegion, WindowNoDragRegion } from "./WindowDragRegion";

type Props = {
  children?: ReactNode;
  title?: string;
  onPress?: () => void;
  leftNode?: ReactNode;
  leftContentDraggable?: boolean;
  marginBottom?: number;
};

function Header(props: Props) {
  const { theme, darkmode } = useTheme();
  const { width } = useWindowDimensions();
  const { value: windowControlsStyle } = useSetting("WINDOW_CONTROLS_STYLE");
  const controlsLeft =
    resolveWindowControlsSide(windowControlsStyle) === "left";
  const reserveMacControlsSpace =
    !isDemoDistribution() &&
    isTauriEnvironment() &&
    TITLEBAR_HEIGHT > 0 &&
    width < 600 &&
    controlsLeft;
  const reserveRightControlsSpace =
    !isDemoDistribution() &&
    isTauriEnvironment() &&
    TITLEBAR_HEIGHT > 0 &&
    !controlsLeft;
  const headerLeftPadding =
    (reserveMacControlsSpace ? TITLEBAR_CONTROLS_WIDTH : 0) +
    (props.onPress ? 8 : 0);
  const contentDraggable = props.leftContentDraggable ?? true;
  const glassChromeStyle = getGlassChromeStyle(darkmode);

  return (
    <View
      style={{
        ...glassChromeStyle,
        minHeight: 37 + Constants.statusBarHeight,
        width: "100%",
        display: "flex",
        flexDirection: "column",
        marginBottom: props.marginBottom ?? 0,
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
          justifyContent: "space-between",
          minHeight: 34,
          paddingLeft: headerLeftPadding,
          paddingRight: reserveRightControlsSpace
            ? TITLEBAR_RIGHT_CONTROLS_WIDTH + 8
            : 0,
        }}
      >
        <FocusAwareStatusBar
          animated={true}
          style={darkmode ? "light" : "dark"}
          translucent={true}
        />
        <View
          style={{
            display: "flex",
            flexDirection: "row",
            alignItems: "center",
            flex: 1,
            width: "100%",
            minWidth: 0,
          }}
        >
          {props.onPress ? (
            <WindowNoDragRegion>
              <IconButton
                {...({ dataSet: { kbdSkip: "1" } } as any)}
                {...(Platform.OS === "web"
                  ? ({ className: "clavispass-cursor-pointer" } as any)
                  : null)}
                icon={"chevron-left"}
                iconColor={theme.colors?.primary}
                size={20}
                onPress={props.onPress}
                style={[
                  { margin: 0 },
                  Platform.OS === "web" ? ({ cursor: "pointer" } as any) : null,
                ]}
              />
            </WindowNoDragRegion>
          ) : null}
          {props.title ? (
            <WindowDragRegion
              enabled={contentDraggable}
              style={{ justifyContent: "center" }}
            >
              <Text
                style={{
                  color: theme.colors.onSurfaceVariant,
                  userSelect: "none",
                  fontSize: 15,
                  marginLeft: props.leftNode ? 0 : 16,
                }}
                variant="titleSmall"
              >
                {props.title}
              </Text>
            </WindowDragRegion>
          ) : null}
          {props.leftNode ? (
            <WindowNoDragRegion style={{ minWidth: 0, flexShrink: 1 }}>
              {props.leftNode}
            </WindowNoDragRegion>
          ) : null}
          {contentDraggable ? (
            <WindowDragRegion
              style={
                {
                  flex: 1,
                  alignSelf: "stretch",
                  minWidth: 24,
                  cursor: Platform.OS === "web" ? "default" : undefined,
                } as any
              }
            />
          ) : null}
        </View>
        <WindowNoDragRegion
          style={{
            display: "flex",
            flexDirection: "row",
            gap: 2,
            alignItems: "center",
            paddingLeft: 16,
            flexShrink: 0,
          }}
        >
          {props.children}
        </WindowNoDragRegion>
      </View>
    </View>
  );
}

export default Header;
