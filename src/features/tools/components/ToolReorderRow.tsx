import React from "react";
import { View } from "react-native";
import { Text } from "react-native-paper";
import { useTranslation } from "react-i18next";

import { EditRowControlsContainer } from "../../vault/components/EditRowControlsContainer";
import AppIcon from "../../../shared/components/icons/AppIcon";
import TooltipIconButton from "../../../shared/components/buttons/TooltipIconButton";
import { useTheme } from "../../../app/providers/ThemeProvider";
import type { ToolKey } from "../model/toolRegistry";

export type ToolListItem = {
  key: ToolKey;
  icon: string;
  title: string;
  description: string;
};

type Props = {
  item: ToolListItem;
  /** Native: starts the drag. On web the handle props come from the context. */
  onDragStart?: () => void;
  onHide: (key: ToolKey) => void;
};

/** One tool in customize mode: drag rail on the left, hide (eye) button on the right. */
function ToolReorderRow({ item, onDragStart, onHide }: Props) {
  const { t } = useTranslation();
  const { theme } = useTheme();

  return (
    <EditRowControlsContainer
      id={item.key}
      onDragStart={onDragStart}
      style={{ marginVertical: 4 }}
    >
      <View
        style={{
          minHeight: 64,
          paddingHorizontal: 14,
          paddingVertical: 10,
          flexDirection: "row",
          alignItems: "center",
          gap: 12,
        }}
      >
        <AppIcon size={24} color={theme.colors.primary} name={item.icon} />
        <View style={{ flex: 1, minWidth: 0 }}>
          <Text
            variant="bodyLarge"
            style={{ userSelect: "none" } as any}
            numberOfLines={1}
          >
            {item.title}
          </Text>
          <Text
            variant="bodySmall"
            style={{
              color: theme.colors.onSurfaceVariant,
              marginTop: 2,
              userSelect: "none",
            } as any}
            numberOfLines={1}
          >
            {item.description}
          </Text>
        </View>
        <TooltipIconButton
          tooltip={t("tools:toolsRemove")}
          icon="eye-off-outline"
          size={20}
          iconColor={theme.colors.primary}
          style={{ margin: 0, borderRadius: 12 }}
          onPress={() => onHide(item.key)}
        />
      </View>
    </EditRowControlsContainer>
  );
}

export default ToolReorderRow;
