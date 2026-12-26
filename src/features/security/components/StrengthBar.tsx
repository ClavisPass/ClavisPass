import React from "react";
import { View } from "react-native";
import { Text } from "react-native-paper";

import AnimatedPressable from "../../../shared/components/AnimatedPressable";
import { useTheme } from "../../../app/providers/ThemeProvider";

export type StrengthSegment = {
  key: string;
  label: string;
  count: number;
  color: string;
  onPress: () => void;
};

type Props = {
  segments: StrengthSegment[];
};

/** Stacked bar plus a legend; each legend entry opens the matching analysis filter. */
function StrengthBar({ segments }: Props) {
  const { theme } = useTheme();
  const total = segments.reduce((sum, s) => sum + s.count, 0);

  return (
    <View style={{ gap: 8 }}>
      <View
        style={{
          flexDirection: "row",
          height: 16,
          borderRadius: 8,
          overflow: "hidden",
          backgroundColor: theme.colors.surfaceVariant,
          gap: 2,
        }}
      >
        {segments
          .filter((s) => s.count > 0)
          .map((s) => (
            <View
              key={s.key}
              style={{ flex: s.count / Math.max(1, total), backgroundColor: s.color }}
            />
          ))}
      </View>
      <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 8 }}>
        {segments.map((s) => (
          <AnimatedPressable
            key={s.key}
            onPress={s.onPress}
            accessibilityRole="button"
            style={{ borderRadius: 8 }}
          >
            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                gap: 8,
                paddingHorizontal: 8,
                paddingVertical: 4,
              }}
            >
              <View
                style={{
                  width: 8,
                  height: 8,
                  borderRadius: 4,
                  backgroundColor: s.color,
                }}
              />
              <Text variant="bodyMedium" style={{ color: theme.colors.onSurface }}>
                {`${s.label} · ${s.count}`}
              </Text>
            </View>
          </AnimatedPressable>
        ))}
      </View>
    </View>
  );
}

export default StrengthBar;
