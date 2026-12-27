/**
 * DOM helpers for keyboard shortcuts (web only). Components mark their parts with
 * `dataSet`: `kbdSkip` (not a tab stop), `kbdModule` (a module row in the edit
 * screen) and `kbdAction` ("copy", "generate", "remove").
 */
export const KBD_SKIP = { dataSet: { kbdSkip: "1" } } as const;

export type KeyboardAction = "copy" | "generate" | "remove";

const CLICKABLE = 'button,[role="button"],[tabindex],a[href]';

export function getFocusedModuleElement(): HTMLElement | null {
  if (typeof document === "undefined") return null;
  const active = document.activeElement as HTMLElement | null;
  return (active?.closest?.("[data-kbd-module]") as HTMLElement | null) ?? null;
}

/**
 * Clicks the closest element with the given action: it starts at the focused
 * element and walks up until a container holds one, stopping at the module row.
 */
export function clickNearestAction(action: KeyboardAction): boolean {
  if (typeof document === "undefined") return false;
  const active = document.activeElement as HTMLElement | null;
  if (!active) return false;

  const moduleEl = active.closest("[data-kbd-module]") as HTMLElement | null;
  // Outside a module row (e.g. the title) there is nothing to act on.
  if (!moduleEl) return false;
  let scope: HTMLElement | null = active;
  while (scope) {
    const marker = scope.querySelector?.(
      `[data-kbd-action="${action}"]`,
    ) as HTMLElement | null;
    if (marker) {
      const target = marker.matches(CLICKABLE)
        ? marker
        : ((marker.querySelector(CLICKABLE) as HTMLElement | null) ?? marker);
      target.click();
      return true;
    }
    if (scope === moduleEl) break;
    scope = scope.parentElement;
  }
  return false;
}

export function isTextInputTarget(target: EventTarget | null): boolean {
  const el = target as HTMLElement | null;
  if (!el || typeof el.tagName !== "string") return false;
  const tag = el.tagName.toLowerCase();
  return tag === "input" || tag === "textarea" || el.isContentEditable;
}

/** Moves focus from the focused module to the previous/next module's first input. */
export function focusAdjacentModule(direction: 1 | -1): boolean {
  const current = getFocusedModuleElement();
  if (!current) return false;
  const all = Array.from(
    document.querySelectorAll<HTMLElement>("[data-kbd-module]"),
  );
  const next = all[all.indexOf(current) + direction];
  if (!next) return false;
  const target = next.querySelector<HTMLElement>("input,textarea");
  target?.focus();
  return Boolean(target);
}

const SEARCH_SELECTOR = '[id$="-wide-search"],[id$="-compact-search"]';

function visibleListItems(): HTMLElement[] {
  return Array.from(
    document.querySelectorAll<HTMLElement>("[data-kbd-list-item]"),
  ).filter((el) => el.offsetParent !== null);
}

/**
 * Arrow navigation through list rows: Down from the search field enters the
 * list, Up from the first row returns to the search. Rows are skipped by Tab.
 */
export function moveListFocus(direction: 1 | -1): boolean {
  if (typeof document === "undefined") return false;
  const active = document.activeElement as HTMLElement | null;
  if (!active) return false;

  const items = visibleListItems();
  if (items.length === 0) return false;

  const index = items.indexOf(active);
  if (index >= 0) {
    const next = items[index + direction];
    if (next) {
      next.focus();
      next.scrollIntoView?.({ block: "nearest" });
      return true;
    }
    if (direction === -1) {
      const search = document.querySelector<HTMLElement>(
        `${SEARCH_SELECTOR} input, ${SEARCH_SELECTOR} textarea`,
      );
      if (search) {
        search.focus();
        return true;
      }
    }
    return true;
  }

  if (direction === 1 && active.closest(SEARCH_SELECTOR)) {
    items[0].focus();
    items[0].scrollIntoView?.({ block: "nearest" });
    return true;
  }
  return false;
}

let lastFocused: HTMLElement | null = null;

/** Remembers the last focused element (blur by Keyboard.dismiss() keeps it). */
export function trackFocus(): () => void {
  const onFocusIn = (event: FocusEvent) => {
    const target = event.target as HTMLElement | null;
    if (target && target !== document.body) lastFocused = target;
  };
  document.addEventListener("focusin", onFocusIn, true);
  return () => document.removeEventListener("focusin", onFocusIn, true);
}

export function getLastFocused(): HTMLElement | null {
  return lastFocused && document.contains(lastFocused) ? lastFocused : null;
}
