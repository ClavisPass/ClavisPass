import React from "react";
import { View } from "react-native";
import { Button, Text } from "react-native-paper";

import AnimatedPressable from "../../../shared/components/AnimatedPressable";
import AppIcon from "../../../shared/components/icons/AppIcon";
import { useTheme } from "../../../app/providers/ThemeProvider";
import { getItemSurfaceStyle } from "../../../shared/ui/glass";

type Props = {
  icon: string;
  label: string;
  /** Number of affected entries, or null while unknown (e.g. leak check not run). */
  count: number | null;
  /** Shown instead of the count when `count` is null. */
  actionLabel?: string;
  onAction?: () => void;
  /** Disables the action button and shows a spinner while it runs. */
  busy?: boolean;
  onPress?: () => void;
};

function FixTile({
  icon,
  label,
  count,
  actionLabel,
  onAction,
  busy,
  onPress,
}: Props) {
  const { theme } = useTheme();
  const clean = count === 0;
  const accent = count === null
    ? theme.colors.onSurfaceVariant
    : clean
      ? theme.colors.success
      : theme.colors.error;

  const tileStyle = [
    getItemSurfaceStyle(theme),
    {
      flexGrow: 1,
      flexBasis: 200,
      minWidth: 0,
      borderRadius: 12,
      borderWidth: 1,
      padding: 16,
      gap: 8,
    },
  ];

  const content = (
    <>
      <View style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
        <AppIcon
          name={clean ? "check-circle" : icon}
          size={20}
          color={accent}
        />
        <Text
          variant="titleSmall"
          style={{ color: theme.colors.onSurfaceVariant, flexShrink: 1 }}
          numberOfLines={1}
        >
          {label}
        </Text>
      </View>
      {count === null ? (
        <Button
          mode="contained-tonal"
          compact
          onPress={onAction}
          loading={busy}
          disabled={busy}
        >
          {actionLabel}
        </Button>
      ) : (
        <Text
          variant="headlineMedium"
          style={{ color: clean ? theme.colors.onSurface : accent, fontWeight: "700" }}
        >
          {count}
        </Text>
      )}
    </>
  );

  // The unknown state holds a button, so it must not be a pressable itself.
  if (count === null) return <View style={tileStyle}>{content}</View>;

  return (
    <AnimatedPressable
      onPress={clean ? undefined : onPress}
      disabled={clean}
      accessibilityRole="button"
      borderless={false}
      style={tileStyle}
    >
      {content}
    </AnimatedPressable>
  );
}

export default FixTile;
