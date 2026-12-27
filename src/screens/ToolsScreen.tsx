import React, { useMemo, useState } from "react";
import { Platform, View } from "react-native";
import { Button, IconButton, Text } from "react-native-paper";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import { useTranslation } from "react-i18next";

import OverviewList, { OverviewEntry } from "../features/tools/components/OverviewList";
import ToolsReorderList from "../features/tools/components/ToolsReorderList";
import type { ToolListItem } from "../features/tools/components/ToolReorderRow";
import TooltipIconButton from "../shared/components/buttons/TooltipIconButton";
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
import { searchTools } from "../features/tools/model/toolSearch";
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

  const enabledItems = useMemo(
    () => enabled.map(toItem),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [enabled, t],
  );
  const availableItems = useMemo(
    () => available.map(toItem),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [available, t],
  );

  const searching = !editing && query.trim() !== "";
  const activeMatches = searching ? searchTools(enabledItems, query) : enabledItems;
  const hiddenMatches = searching ? searchTools(availableItems, query) : [];
  const visibleAvailable = editing ? searchTools(availableItems, query) : [];

  // While searching, active and hidden tools are listed in separate sections.
  const entries: OverviewEntry<ToolKey>[] = editing || searching ? [] : enabledItems;

  const isDefault =
    enabled.length === getDefaultEnabledTools().length &&
    enabled.every((key, index) => key === getDefaultEnabledTools()[index]);

  const sectionTitle = (text: string) => (
    <Text
      variant="labelMedium"
      style={{
        color: theme.colors.primary,
        paddingHorizontal: 8,
        paddingVertical: 4,
        userSelect: "none",
      } as any}
    >
      {text}
    </Text>
  );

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
      {searching ? (
        <>
          {activeMatches.length > 0 && hiddenMatches.length > 0
            ? sectionTitle(t("tools:toolsActive"))
            : null}
          {activeMatches.map((item) => (
            <SettingsItem
              key={item.key}
              leadingIcon={item.icon}
              subtitle={item.description}
              rightIcon="chevron-right"
              onPress={() => navigation.navigate(item.key)}
            >
              {item.title}
            </SettingsItem>
          ))}
          {hiddenMatches.length > 0 ? (
            <View style={{ paddingTop: activeMatches.length > 0 ? 8 : 0 }}>
              {sectionTitle(t("tools:toolsAvailable"))}
              {hiddenMatches.map((item) => (
                <SettingsItem
                  key={item.key}
                  leadingIcon={item.icon}
                  subtitle={item.description}
                  rightIcon="chevron-right"
                  trailing={
                    <TooltipIconButton
                      tooltip={t("tools:toolsAdd")}
                      icon="plus"
                      size={20}
                      iconColor={theme.colors.primary}
                      style={{ margin: 0, borderRadius: 12 }}
                      onPress={() => setStoredTools(addTool(enabled, item.key))}
                    />
                  }
                  onPress={() => navigation.navigate(item.key)}
                >
                  {item.title}
                </SettingsItem>
              ))}
            </View>
          ) : null}
          {activeMatches.length === 0 && hiddenMatches.length === 0
            ? hint(t("tools:toolsNoResults"))
            : null}
        </>
      ) : null}
      {editing ? (
        <>
          {enabled.length === 0 ? hint(t("tools:toolsEmpty")) : null}
          <ToolsReorderList
            items={enabledItems}
            onReorder={setStoredTools}
            onHide={(key) => setStoredTools(removeTool(enabled, key))}
          />
          <View style={{ paddingTop: 8 }}>
            {sectionTitle(t("tools:toolsAvailable"))}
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
