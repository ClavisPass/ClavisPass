import React, { useMemo, useState } from "react";
import { Platform, View } from "react-native";
import { Button, IconButton, Text } from "react-native-paper";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import { useTranslation } from "react-i18next";

import OverviewList, { OverviewEntry } from "../features/tools/components/OverviewList";
import ToolsReorderList from "../features/tools/components/ToolsReorderList";
import type { ToolListItem } from "../features/tools/components/ToolReorderRow";
import SettingsItem from "../features/settings/components/SettingsItem";
import {
  TOOL_DEFINITIONS,
  ToolKey,
} from "../features/tools/model/toolRegistry";
import {
  addTool,
  getAvailableTools,
  getDefaultEnabledTools,
  normalizeEnabledTools,
  removeTool,
} from "../features/tools/model/toolLayout";
import { useSetting } from "../app/providers/SettingsProvider";
import { useTheme } from "../app/providers/ThemeProvider";
import type { ToolsStackParamList } from "../app/navigation/model/types";

type ToolsScreenProps = NativeStackScreenProps<ToolsStackParamList, "Tools">;

function ToolsScreen({ navigation }: ToolsScreenProps) {
  const { t } = useTranslation();
  const { theme } = useTheme();
  const { value: storedTools, setValue: setStoredTools } = useSetting("TOOLS_ENABLED");
  const [editing, setEditing] = useState(false);
  const [query, setQuery] = useState("");

  const enabled = useMemo(
    () => normalizeEnabledTools(storedTools) ?? getDefaultEnabledTools(),
    [storedTools],
  );
  const available = useMemo(() => getAvailableTools(enabled), [enabled]);

  const toItem = (key: ToolKey): ToolListItem => {
    const definition = TOOL_DEFINITIONS[key];
    return {
      key,
      icon: definition.icon,
      title: t(`tools:${definition.i18nKey}`),
      description: t(`tools:${definition.i18nKey}Description`),
    };
  };

  const matches = (item: ToolListItem) => {
    const needle = query.trim().toLowerCase();
    if (!needle) return true;
    return (
      item.title.toLowerCase().includes(needle) ||
      item.description.toLowerCase().includes(needle)
    );
  };

  const enabledItems = useMemo(
    () => enabled.map(toItem),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [enabled, t],
  );
  const visibleEnabled = editing ? enabledItems : enabledItems.filter(matches);
  const visibleAvailable = available.map(toItem).filter(matches);

  const entries: OverviewEntry<ToolKey>[] = editing ? [] : visibleEnabled;

  const isDefault =
    enabled.length === getDefaultEnabledTools().length &&
    enabled.every((key, index) => key === getDefaultEnabledTools()[index]);

  const hint = (text: string) => (
    <Text
      variant="bodyMedium"
      style={{ color: theme.colors.onSurfaceVariant, padding: 8 }}
    >
      {text}
    </Text>
  );

  return (
    <OverviewList
      title={t("bar:Tools")}
      entries={entries}
      onOpen={(key) => navigation.navigate(key)}
      nestable={editing && Platform.OS !== "web"}
      search={{
        value: query,
        onChange: setQuery,
        placeholder: t("tools:toolsSearchHint"),
        resetLabel: t("common:reset"),
      }}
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
      {!editing && query.trim() && visibleEnabled.length === 0
        ? hint(t("tools:toolsNoResults"))
        : null}
      {editing ? (
        <>
          {enabled.length === 0 ? hint(t("tools:toolsEmpty")) : null}
          <ToolsReorderList
            items={enabledItems}
            onReorder={setStoredTools}
            onHide={(key) => setStoredTools(removeTool(enabled, key))}
          />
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
            {available.length === 0 ? hint(t("tools:toolsAllAdded")) : null}
            {available.length > 0 && visibleAvailable.length === 0
              ? hint(t("tools:toolsNoResults"))
              : null}
            {visibleAvailable.map((item) => (
              <SettingsItem
                key={item.key}
                leadingIcon={item.icon}
                subtitle={item.description}
                rightIcon="plus"
                onPress={() => setStoredTools(addTool(enabled, item.key))}
              >
                {item.title}
              </SettingsItem>
            ))}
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
        </>
      ) : null}
    </OverviewList>
  );
}

export default ToolsScreen;
