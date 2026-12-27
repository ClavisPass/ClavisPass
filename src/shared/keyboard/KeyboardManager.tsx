import React, { useEffect, useState, useSyncExternalStore } from "react";
import { Platform, View } from "react-native";
import { Text } from "react-native-paper";
import { useTranslation } from "react-i18next";

import { useTheme } from "../../app/providers/ThemeProvider";
import Modal from "../components/modals/Modal";
import ModalSurface from "../components/modals/ModalSurface";
import { isTextInputTarget, moveListFocus, trackFocus } from "./domActions";
import {
  findShortcut,
  formatCombo,
  getHelpEntries,
  getShortcuts,
  subscribeShortcuts,
} from "./shortcuts";
import { useShortcut } from "./useShortcut";

const SKIP_SELECTOR = "[data-kbd-skip]";
const FOCUSABLE_SELECTOR =
  'button,a[href],[role="button"],[role="switch"],[role="checkbox"],[tabindex="0"],[data-rfd-drag-handle-draggable-id]';

const MODULE_SECONDARY_SELECTOR =
  'button,[role="button"],a[href],[tabindex="0"]';
const MODULE_KEEP_SELECTOR =
  'input,textarea,select,[role="switch"],[role="checkbox"],[role="radio"],[data-kbd-keep]';

/** Takes everything marked `kbdSkip` out of the tab order (still clickable). */
function applyTabSkips() {
  // Inside edit modules only the fields are tab stops; icon buttons (copy,
  // reveal, open, drag) are reached with shortcuts or the mouse.
  document.querySelectorAll<HTMLElement>("[data-kbd-module]").forEach((row) => {
    row.querySelectorAll<HTMLElement>(MODULE_SECONDARY_SELECTOR).forEach((el) => {
      if (el.matches(MODULE_KEEP_SELECTOR)) return;
      if (el.getAttribute("tabindex") !== "-1") el.setAttribute("tabindex", "-1");
    });
  });

  document.querySelectorAll<HTMLElement>(SKIP_SELECTOR).forEach((root) => {
    const targets = [
      ...(root.matches(FOCUSABLE_SELECTOR) ? [root] : []),
      ...Array.from(root.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)),
    ];
    targets.forEach((el) => {
      if (el.getAttribute("tabindex") !== "-1") el.setAttribute("tabindex", "-1");
    });
  });
}

function useWebKeyboard(primary: string) {
  // Central dispatcher for the shortcut registry.
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      // Not checking defaultPrevented: the desktop shell blocks some browser
      // combos (e.g. Ctrl+S) by preventing them, which must not hide ours.
      if (event.isComposing) return;
      const entry = findShortcut(event, isTextInputTarget(event.target));
      if (!entry) return;
      if (entry.handler(event) === false) return;
      event.preventDefault();
      event.stopPropagation();
    };
    window.addEventListener("keydown", onKeyDown, true);
    return () => window.removeEventListener("keydown", onKeyDown, true);
  }, []);

  useEffect(() => trackFocus(), []);

  // Keep secondary controls out of the tab order as the UI changes.
  useEffect(() => {
    let frame = 0;
    const schedule = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        applyTabSkips();
      });
    };
    applyTabSkips();
    const observer = new MutationObserver(schedule);
    observer.observe(document.body, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ["tabindex"],
    });
    return () => {
      observer.disconnect();
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  // Visible focus ring for keyboard users.
  useEffect(() => {
    const id = "clavispass-focus-ring-style";
    let style = document.getElementById(id) as HTMLStyleElement | null;
    if (!style) {
      style = document.createElement("style");
      style.id = id;
      document.head.appendChild(style);
    }
    style.textContent = `
      [tabindex]:focus-visible,
      button:focus-visible,
      [role="button"]:focus-visible,
      [role="switch"]:focus-visible,
      a:focus-visible {
        outline: 2px solid ${primary} !important;
        outline-offset: 2px;
      }
      input:focus-visible, textarea:focus-visible { outline: none !important; }
    `;
  }, [primary]);
}

function ShortcutHelp({
  visible,
  onDismiss,
}: {
  visible: boolean;
  onDismiss: () => void;
}) {
  const { t } = useTranslation();
  const { theme } = useTheme();
  useSyncExternalStore(subscribeShortcuts, getShortcuts);
  const isMac =
    typeof navigator !== "undefined" && /Mac|iPhone|iPad/i.test(navigator.platform);

  const entries = visible ? getHelpEntries() : [];
  const groups = Array.from(new Set(entries.map((entry) => entry.group)));

  return (
    <Modal visible={visible} onDismiss={onDismiss}>
      <ModalSurface width={420} title={t("shortcuts:title")}>
        <View style={{ gap: 12 }}>
          {groups.map((group) => (
            <View key={group} style={{ gap: 4 }}>
              <Text
                variant="labelMedium"
                style={{ color: theme.colors.primary, userSelect: "none" } as any}
              >
                {t(`shortcuts:group_${group}`)}
              </Text>
              {entries
                .filter((entry) => entry.group === group)
                .map((entry) => (
                  <View
                    key={entry.combo}
                    style={{
                      flexDirection: "row",
                      alignItems: "center",
                      justifyContent: "space-between",
                      gap: 16,
                    }}
                  >
                    <Text style={{ color: theme.colors.onSurface, flex: 1 }}>
                      {t(entry.labelKey)}
                    </Text>
                    <View
                      style={{
                        paddingHorizontal: 8,
                        paddingVertical: 2,
                        borderRadius: 8,
                        backgroundColor: theme.colors.surfaceVariant,
                      }}
                    >
                      <Text
                        variant="labelMedium"
                        style={{
                          color: theme.colors.onSurfaceVariant,
                          fontFamily: "monospace",
                        }}
                      >
                        {formatCombo(entry.combo, isMac)}
                      </Text>
                    </View>
                  </View>
                ))}
            </View>
          ))}
        </View>
      </ModalSurface>
    </Modal>
  );
}

function WebKeyboardManager() {
  const { theme } = useTheme();
  const [helpVisible, setHelpVisible] = useState(false);

  useWebKeyboard(theme.colors.primary);

  useShortcut("Ctrl+/", {
    labelKey: "shortcuts:help",
    group: "global",
    handler: () => setHelpVisible((visible) => !visible),
  });
  useShortcut("?", {
    labelKey: "shortcuts:help",
    group: "global",
    allowInInput: false,
    handler: () => setHelpVisible((visible) => !visible),
  });
  useShortcut("ArrowDown", {
    labelKey: "shortcuts:listNext",
    group: "list",
    allowInInput: true,
    handler: () => moveListFocus(1),
  });
  useShortcut("ArrowUp", {
    labelKey: "shortcuts:listPrev",
    group: "list",
    allowInInput: true,
    handler: () => moveListFocus(-1),
  });
  useShortcut("Escape", {
    priority: 120,
    allowInInput: true,
    labelKey: "shortcuts:close",
    group: "global",
    enabled: () => helpVisible,
    handler: () => setHelpVisible(false),
  });

  return <ShortcutHelp visible={helpVisible} onDismiss={() => setHelpVisible(false)} />;
}

/** Mount once near the app root. Does nothing outside the web/desktop build. */
export default function KeyboardManager() {
  if (Platform.OS !== "web") return null;
  return <WebKeyboardManager />;
}
