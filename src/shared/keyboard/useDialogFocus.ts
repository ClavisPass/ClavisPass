import { useEffect } from "react";
import type { RefObject } from "react";
import { Platform } from "react-native";

import { getLastFocused } from "./domActions";

const TABBABLE =
  'input:not([disabled]),textarea:not([disabled]),select:not([disabled]),button:not([disabled]),[tabindex]:not([tabindex="-1"]):not([disabled]),a[href]';

function tabbables(root: HTMLElement): HTMLElement[] {
  return Array.from(root.querySelectorAll<HTMLElement>(TABBABLE)).filter(
    (el) => el.offsetParent !== null && el.getAttribute("tabindex") !== "-1",
  );
}

/**
 * Web dialogs: focus the first field when opened, keep Tab inside the dialog and
 * give focus back to the previously focused element when it closes.
 */
export function useDialogFocus(visible: boolean, ref: RefObject<any>) {
  useEffect(() => {
    if (Platform.OS !== "web" || !visible || typeof document === "undefined") return;

    const active = document.activeElement as HTMLElement | null;
    // The opener may have blurred the field already (Keyboard.dismiss()).
    const previous =
      active && active !== document.body ? active : getLastFocused();
    let cancelled = false;

    const focusFirst = () => {
      const root = ref.current as HTMLElement | null;
      if (cancelled || !root || root.contains(document.activeElement)) return;
      const items = tabbables(root);
      const first =
        items.find((el) => el.matches("input,textarea")) ?? items[0] ?? null;
      first?.focus();
    };
    const timers = [window.setTimeout(focusFirst, 30), window.setTimeout(focusFirst, 300)];

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Tab") return;
      const root = ref.current as HTMLElement | null;
      if (!root) return;
      const items = tabbables(root);
      if (items.length === 0) {
        event.preventDefault();
        return;
      }
      const first = items[0];
      const last = items[items.length - 1];
      const active = document.activeElement as HTMLElement | null;
      if (!active || !root.contains(active)) {
        event.preventDefault();
        first.focus();
      } else if (event.shiftKey && active === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && active === last) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown, true);

    return () => {
      cancelled = true;
      timers.forEach((timer) => window.clearTimeout(timer));
      document.removeEventListener("keydown", onKeyDown, true);
      if (previous && document.contains(previous)) {
        // Closing handlers may blur the active element (Keyboard.dismiss), so
        // restore after they ran.
        const restore = () => {
          const active = document.activeElement;
          if (!active || active === document.body) previous.focus();
        };
        previous.focus();
        window.setTimeout(restore, 50);
        window.setTimeout(restore, 200);
      }
    };
  }, [visible, ref]);
}
