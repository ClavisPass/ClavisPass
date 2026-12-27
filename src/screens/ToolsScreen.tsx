import React, { useMemo, useState } from "react";
import { View } from "react-native";
import { Button, IconButton, Text } from "react-native-paper";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import { useTranslation } from "react-i18next";

import OverviewList, { OverviewEntry } from "../features/tools/components/OverviewList";
import {
  TOOL_DEFINITIONS,
  ToolKey,
} from "../features/tools/model/toolRegistry";
import {
  addTool,
  getAvailableTools,
  getDefaultEnabledTools,
  moveTool,
  normalizeEnabledTools,
  removeTool,
} from "../features/tools/model/toolLayout";
import SettingsItem from "../features/settings/components/SettingsItem";
import { useSetting } from "../app/providers/SettingsProvider";
import { useTheme } from "../app/providers/ThemeProvider";
import type { ToolsStackParamList } from "../app/navigation/model/types";

type ToolsScreenProps = NativeStackScreenProps<ToolsStackParamList, "Tools">;

function ToolsScreen({ navigation }: ToolsScreenProps) {
  const { t } = useTranslation();
  const { theme } = useTheme();
  const { value: storedTools, setValue: setStoredTools } = useSetting("TOOLS_ENABLED");
  const [editing, setEditing] = useState(false);

  const enabled = useMemo(
    () => normalizeEnabledTools(storedTools) ?? getDefaultEnabledTools(),
    [storedTools],
  );
  const available = useMemo(() => getAvailableTools(enabled), [enabled]);

  const toEntry = (key: ToolKey): OverviewEntry<ToolKey> => {
    const definition = TOOL_DEFINITIONS[key];
    return {
      key,
      icon: definition.icon,
      title: t(`tools:${definition.i18nKey}`),
      description: t(`tools:${definition.i18nKey}Description`),
    };
  };

  const entries: OverviewEntry<ToolKey>[] = enabled.map((key, index) => {
    const entry = toEntry(key);
    if (!editing) return entry;
    return {
      ...entry,
      rightIcon: null,
      onPress: () => undefined,
      trailing: (
        <View style={{ flexDirection: "row", alignItems: "center" }}>
          <IconButton
            icon="chevron-up"
            size={20}
            style={{ margin: 0, borderRadius: 12 }}
            disabled={index === 0}
            accessibilityLabel={t("tools:toolsMoveUp")}
            onPress={() => setStoredTools(moveTool(enabled, key, -1))}
          />
          <IconButton
            icon="chevron-down"
            size={20}
            style={{ margin: 0, borderRadius: 12 }}
            disabled={index === enabled.length - 1}
            accessibilityLabel={t("tools:toolsMoveDown")}
            onPress={() => setStoredTools(moveTool(enabled, key, 1))}
          />
          <IconButton
            icon="eye-off-outline"
            size={20}
            style={{ margin: 0, borderRadius: 12 }}
            accessibilityLabel={t("tools:toolsRemove")}
            onPress={() => setStoredTools(removeTool(enabled, key))}
          />
        </View>
      ),
    };
  });

  const isDefault =
    enabled.length === getDefaultEnabledTools().length &&
    enabled.every((key, index) => key === getDefaultEnabledTools()[index]);

  return (
    <OverviewList
      title={t("bar:Tools")}
      entries={entries}
      onOpen={(key) => navigation.navigate(key)}
      headerRight={
        <IconButton
          icon={editing ? "check" : "tune-variant"}
          size={20}
          style={{ margin: 0, borderRadius: 12 }}
          iconColor={theme.colors.primary}
          accessibilityLabel={editing ? t("tools:toolsCustomizeDone") : t("tools:toolsCustomize")}
          onPress={() => setEditing((current) => !current)}
        />
      }
    >
      {editing && enabled.length === 0 ? (
        <Text
          variant="bodyMedium"
          style={{ color: theme.colors.onSurfaceVariant, padding: 8 }}
        >
          {t("tools:toolsEmpty")}
        </Text>
      ) : null}
      {editing ? (
        <View style={{ paddingTop: 8 }}>
          <Text
            variant="labelMedium"
            style={{
              color: theme.colors.primary,
              paddingHorizontal: 8,
              paddingVertical: 4,
              userSelect: "none",
            } as any}
          >
            {t("tools:toolsAvailable")}
          </Text>
          {available.length === 0 ? (
            <Text
              variant="bodyMedium"
              style={{ color: theme.colors.onSurfaceVariant, padding: 8 }}
            >
              {t("tools:toolsAllAdded")}
            </Text>
          ) : null}
          <AvailableTools
            keys={available}
            toEntry={toEntry}
            onAdd={(key) => setStoredTools(addTool(enabled, key))}
          />
          {!isDefault ? (
            <View style={{ alignItems: "flex-start", paddingTop: 8 }}>
              <Button
                mode="text"
                icon="restore"
                style={{ borderRadius: 12 }}
                onPress={() => setStoredTools(getDefaultEnabledTools())}
              >
                {t("tools:toolsReset")}
              </Button>
            </View>
          ) : null}
        </View>
      ) : null}
    </OverviewList>
  );
}

function AvailableTools({
  keys,
  toEntry,
  onAdd,
}: {
  keys: ToolKey[];
  toEntry: (key: ToolKey) => OverviewEntry<ToolKey>;
  onAdd: (key: ToolKey) => void;
}) {
  return (
    <>
      {keys.map((key) => {
        const entry = toEntry(key);
        return (
          <SettingsItem
            key={key}
            leadingIcon={entry.icon}
            subtitle={entry.description}
            rightIcon="plus"
            onPress={() => onAdd(key)}
          >
            {entry.title}
          </SettingsItem>
        );
      })}
    </>
  );
}

export default ToolsScreen;
