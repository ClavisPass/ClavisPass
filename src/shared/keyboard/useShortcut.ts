import { useEffect, useRef } from "react";
import { Platform } from "react-native";

import {
  registerShortcut,
  type ShortcutEntry,
} from "./shortcuts";

type Options = Omit<ShortcutEntry, "id" | "handler" | "combo"> & {
  handler: ShortcutEntry["handler"];
};

/**
 * Registers a keyboard shortcut while the component is mounted (web only).
 * The latest handler is always used, so no memoisation is needed by callers.
 */
export function useShortcut(combo: string, options: Options) {
  const optionsRef = useRef(options);
  optionsRef.current = options;

  useEffect(() => {
    if (Platform.OS !== "web") return;
    return registerShortcut({
      combo,
      labelKey: optionsRef.current.labelKey,
      group: optionsRef.current.group,
      allowInInput: optionsRef.current.allowInInput,
      priority: optionsRef.current.priority,
      enabled: () => optionsRef.current.enabled?.() ?? true,
      handler: (event) => optionsRef.current.handler(event),
    });
  }, [combo]);
}
