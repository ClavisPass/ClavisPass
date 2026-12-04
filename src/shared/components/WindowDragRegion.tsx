import React from "react";
import { Platform, View } from "react-native";
import type { ViewProps } from "react-native";

export const windowNoDragStyle =
  Platform.OS === "web"
    ? ({ WebkitAppRegion: "no-drag", appRegion: "no-drag" } as any)
    : undefined;

/**
 * A drag handle containing only decorative content (titles/logos) or empty space.
 * Keep interactive content in a sibling WindowNoDragRegion. Do not use CSS
 * app-region: drag: it can intercept input even behind overlapping DOM elements.
 */
export function WindowDragRegion({
  enabled = true,
  children,
  style,
  ...props
}: ViewProps & { enabled?: boolean }) {
  return (
    <View
      {...props}
      {...(Platform.OS === "web" && enabled
        ? { dataSet: { tauriDragRegion: "" } }
        : {})}
      style={[
        { minWidth: 0, overflow: "hidden" },
        Platform.OS === "web" ? ({ cursor: "default" } as any) : null,
        style,
      ]}
    >
      {children != null ? (
        <View
          pointerEvents={Platform.OS === "web" ? "none" : "auto"}
          style={{ flexDirection: "row", alignItems: "center", minWidth: 0 }}
        >
          {children}
        </View>
      ) : null}
    </View>
  );
}

/** An explicit interactive slot; no drag attributes or cursor overrides. */
export function WindowNoDragRegion({ style, ...props }: ViewProps) {
  return (
    <View
      {...props}
      {...(Platform.OS === "web" ? { dataSet: { windowNoDrag: "" } } : {})}
      style={[windowNoDragStyle, style]}
    />
  );
}
