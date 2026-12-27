import React from "react";
import { Platform, View } from "react-native";
import { Button, IconButton, Switch, Text, TextInput } from "react-native-paper";
import { useTranslation } from "react-i18next";

import CopyToClipboard from "../../../shared/components/buttons/CopyToClipboard";
import AppChip, {
  ACTION_CHIP_STYLE,
  ACTION_CHIP_TEXT_STYLE,
} from "../../../shared/components/chips/AppChip";
import { useTheme } from "../../../app/providers/ThemeProvider";

const monospace =
  Platform.OS === "web" ? ({ fontFamily: "monospace" } as any) : null;

type InputProps = {
  label: string;
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
  multiline?: boolean;
  secureTextEntry?: boolean;
  mono?: boolean;
  keyboardType?: "default" | "numeric" | "email-address";
};

/** Labelled text field. Multiline fields grow to a readable height. */
export function ToolInput({
  label,
  value,
  onChangeText,
  placeholder,
  multiline,
  secureTextEntry,
  mono,
  keyboardType,
}: InputProps) {
  const { globalStyles, theme } = useTheme();
  return (
    <View style={{ gap: 4 }}>
      <Text
        variant="labelMedium"
        style={{ color: theme.colors.primary, userSelect: "none", paddingHorizontal: 8 } as any}
      >
        {label}
      </Text>
      <TextInput
        mode="outlined"
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        multiline={multiline}
        secureTextEntry={secureTextEntry}
        keyboardType={keyboardType}
        autoCapitalize="none"
        autoCorrect={false}
        spellCheck={false}
        outlineStyle={[globalStyles.outlineStyle]}
        style={[
          globalStyles.textInputStyle,
          { minWidth: 0 },
          multiline ? { height: undefined, minHeight: 96, paddingTop: 8 } : null,
          mono ? monospace : null,
        ]}
      />
    </View>
  );
}

type OutputProps = {
  label: string;
  value: string;
  multiline?: boolean;
  error?: string | null;
  kind?: React.ComponentProps<typeof CopyToClipboard>["kind"];
  sensitive?: boolean;
  /** Shows a regenerate button next to the copy button. */
  onRegenerate?: () => void;
  regenerateDisabled?: boolean;
};

/** Read-only result field with a copy button inside the field. */
export function ToolOutput({
  label,
  value,
  multiline,
  error,
  kind,
  sensitive,
  onRegenerate,
  regenerateDisabled,
}: OutputProps) {
  const { globalStyles, theme } = useTheme();
  const { t } = useTranslation();
  return (
    <View style={{ gap: 4 }}>
      <Text
        variant="labelMedium"
        style={{ color: theme.colors.primary, userSelect: "none", paddingHorizontal: 8 } as any}
      >
        {label}
      </Text>
      <View style={{ justifyContent: multiline ? "flex-start" : "center" }}>
        <TextInput
          mode="outlined"
          value={error ? "" : value}
          readOnly
          multiline={multiline}
          autoCapitalize="none"
          autoCorrect={false}
          error={!!error}
          placeholder={error ?? undefined}
          outlineStyle={[globalStyles.outlineStyle]}
          style={[
            globalStyles.textInputStyle,
            { minWidth: 0, paddingRight: onRegenerate ? 84 : 44, ...monospace },
            multiline ? { height: undefined, minHeight: 96, paddingTop: 8 } : null,
          ]}
        />
        <View
          style={{
            position: "absolute",
            right: 4,
            top: multiline ? 4 : undefined,
            flexDirection: "row",
            alignItems: "center",
            gap: 4,
          }}
        >
          {onRegenerate ? (
            <IconButton
              iconColor={theme.colors.primary}
              icon="autorenew"
              size={20}
              disabled={regenerateDisabled}
              style={{ margin: 0, borderRadius: 12 }}
              accessibilityLabel={t("tools:regenerateNew")}
              onPress={onRegenerate}
            />
          ) : null}
          <CopyToClipboard
            value={error ? "" : value}
            disabled={!!error || !value}
            kind={kind}
            sensitive={sensitive}
            margin={0}
            borderRadius={12}
          />
        </View>
      </View>
    </View>
  );
}

type ChipRowProps<T extends string> = {
  label?: string;
  options: { value: T; label: string }[];
  selected: T;
  onSelect: (value: T) => void;
  info?: React.ReactNode;
};

/** Single-select chip row with an optional label and info button. */
export function ToolChipRow<T extends string>({
  label,
  options,
  selected,
  onSelect,
  info,
}: ChipRowProps<T>) {
  const { theme } = useTheme();
  return (
    <View style={{ gap: 4 }}>
      {label ? (
        <View style={{ flexDirection: "row", alignItems: "center", paddingHorizontal: 8 }}>
          <Text
            variant="labelMedium"
            style={{ color: theme.colors.primary, userSelect: "none" } as any}
          >
            {label}
          </Text>
          {info}
        </View>
      ) : null}
      <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 8, paddingHorizontal: 8 }}>
        {options.map((option) => (
          <AppChip
            action
            key={option.value}
            selected={selected === option.value}
            onPress={() => onSelect(option.value)}
          >
            {option.label}
          </AppChip>
        ))}
      </View>
    </View>
  );
}

/** Small explanatory text below a field. */
export function ToolHint({
  children,
  color,
}: {
  children: React.ReactNode;
  color?: string;
}) {
  const { theme } = useTheme();
  return (
    <Text
      variant="bodySmall"
      style={{
        color: color ?? theme.colors.onSurfaceVariant,
        paddingHorizontal: 8,
      }}
    >
      {children}
    </Text>
  );
}

/** Label with a switch on the right. */
export function ToolSwitchRow({
  label,
  value,
  onValueChange,
}: {
  label: string;
  value: boolean;
  onValueChange: (value: boolean) => void;
}) {
  return (
    <View
      style={{
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        paddingHorizontal: 8,
        minHeight: 44,
        gap: 8,
      }}
    >
      <Text variant="bodyLarge" style={[{ flex: 1 }, { userSelect: "none" } as any]}>
        {label}
      </Text>
      <Switch value={value} onValueChange={onValueChange} />
    </View>
  );
}

/**
 * Action button. `contained` is the full width primary action; `contained-tonal`
 * is a small chip for secondary actions like "generate new".
 */
export function ToolButton({
  children,
  onPress,
  icon,
  loading,
  disabled,
  mode = "contained",
}: {
  children: React.ReactNode;
  onPress: () => void;
  icon?: string;
  loading?: boolean;
  disabled?: boolean;
  mode?: "contained" | "contained-tonal" | "outlined" | "text";
}) {
  if (mode === "contained-tonal") {
    return (
      <View style={{ flexDirection: "row" }}>
        <AppChip
          compact
          icon={icon}
          onPress={onPress}
          disabled={disabled || loading}
          style={ACTION_CHIP_STYLE}
          textStyle={ACTION_CHIP_TEXT_STYLE}
        >
          {children}
        </AppChip>
      </View>
    );
  }
  return (
    <Button
      mode={mode}
      icon={icon}
      onPress={onPress}
      loading={loading}
      disabled={disabled || loading}
      style={{ borderRadius: 12 }}
    >
      {children}
    </Button>
  );
}
