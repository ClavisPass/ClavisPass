import React from "react";
import { Alert, View } from "react-native";
import { useTranslation } from "react-i18next";

import theme from "../../ui/theme";
import { useClipboardCopy } from "../../hooks/useClipboardCopy";
import { emitClipboardCopied } from "../../../infrastructure/events/clipboardBus";
import { ClipboardContentKind } from "../../../infrastructure/clipboard/clipboardOwnership";
import TooltipIconButton from "./TooltipIconButton";

type Props = {
  value: string;
  disabled?: boolean;
  margin?: number;
  kind?: ClipboardContentKind;
  sensitive?: boolean;
  compact?: boolean;
  /** Corner radius of the button; round by default. */
  borderRadius?: number;
  confirmTitle?: string;
  confirmMessage?: string;
};

function CopyToClipboard({
  value,
  disabled,
  margin,
  kind,
  sensitive,
  compact,
  borderRadius,
  confirmTitle,
  confirmMessage,
}: Props) {
  const { t } = useTranslation();
  const [icon, setIcon] = React.useState<"content-copy" | "check">(
    "content-copy",
  );
  const { copy } = useClipboardCopy();

  const iconTimerRef = React.useRef<ReturnType<typeof setTimeout> | null>(null);

  React.useEffect(() => {
    return () => {
      if (iconTimerRef.current) clearTimeout(iconTimerRef.current);
    };
  }, []);

  const performCopy = async () => {
    if (iconTimerRef.current) clearTimeout(iconTimerRef.current);

    const { durationMs } = await copy(value, { kind, sensitive });

    setIcon("check");
    iconTimerRef.current = setTimeout(() => setIcon("content-copy"), 1000);
    if (!durationMs || durationMs <= 0) return;
    emitClipboardCopied({
      durationMs,
      createdAt: Date.now(),
    });
  };

  const copyToClipboard = async () => {
    if (!confirmMessage) {
      await performCopy();
      return;
    }

    Alert.alert(confirmTitle ?? t("common:copy"), confirmMessage, [
      { text: t("common:cancel"), style: "cancel" },
      {
        text: t("common:copy"),
        style: "destructive",
        onPress: () => {
          void performCopy();
        },
      },
    ]);
  };

  const buttonSize = compact ? 32 : 40;

  return (
    <View
      {...({ dataSet: { kbdAction: "copy" } } as any)}
      style={{
        width: buttonSize,
        height: buttonSize,
        marginLeft: margin ?? 8,
      }}
    >
      <TooltipIconButton
        tooltip={t("common:copy")}
        animated
        icon={icon}
        iconColor={theme.colors.primary}
        size={20}
        onPress={copyToClipboard}
        disabled={disabled}
        style={{
          margin: margin ?? 0,
          width: buttonSize,
          height: buttonSize,
          ...(borderRadius !== undefined ? { borderRadius } : null),
        }}
      />
    </View>
  );
}

export default React.memo(CopyToClipboard);
