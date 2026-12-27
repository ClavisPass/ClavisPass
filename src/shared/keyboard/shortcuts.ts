/**
 * Keyboard shortcut registry (web/desktop). Screens register shortcuts while they
 * are mounted; the most recently registered matching shortcut wins, so dialogs
 * can override the screen below them.
 */
export type ShortcutEntry = {
  id: number;
  /** e.g. "Ctrl+S", "Alt+ArrowUp", "Ctrl+Shift+C" ("Ctrl" also matches Cmd). */
  combo: string;
  /** i18n key (`namespace:key`) shown in the shortcut help. */
  labelKey: string;
  /** Help group, e.g. "global", "edit", "list". */
  group: string;
  /** Return false to let the event through (e.g. nothing to act on). */
  handler: (event: KeyboardEvent) => boolean | void;
  /** Also fire while a text field has focus. Default true for modified combos. */
  allowInInput?: boolean;
  enabled?: () => boolean;
  /** Higher wins over lower; equal priority prefers the newest registration. */
  priority?: number;
};

type ParsedCombo = {
  ctrl: boolean;
  alt: boolean;
  shift: boolean;
  key: string;
};

export function parseCombo(combo: string): ParsedCombo {
  const parts = combo.split("+").map((part) => part.trim());
  const key = parts[parts.length - 1];
  const modifiers = parts.slice(0, -1).map((part) => part.toLowerCase());
  return {
    ctrl: modifiers.includes("ctrl") || modifiers.includes("cmd"),
    alt: modifiers.includes("alt"),
    shift: modifiers.includes("shift"),
    key: key.length === 1 ? key.toLowerCase() : key,
  };
}

type EventLike = Pick<
  KeyboardEvent,
  "key" | "ctrlKey" | "metaKey" | "altKey" | "shiftKey"
>;

export function matchesCombo(event: EventLike, combo: string): boolean {
  const parsed = parseCombo(combo);
  const ctrl = event.ctrlKey || event.metaKey;
  if (ctrl !== parsed.ctrl || event.altKey !== parsed.alt) return false;
  // Shift only matters for modified combos; "?" already implies shift.
  if (parsed.key !== "?" && event.shiftKey !== parsed.shift) return false;
  const key = event.key.length === 1 ? event.key.toLowerCase() : event.key;
  return key === parsed.key;
}

export function isModifiedCombo(combo: string): boolean {
  const parsed = parseCombo(combo);
  return parsed.ctrl || parsed.alt;
}

let nextId = 1;
let entries: ShortcutEntry[] = [];
const listeners = new Set<() => void>();

function emit() {
  listeners.forEach((listener) => listener());
}

export function registerShortcut(
  entry: Omit<ShortcutEntry, "id">,
): () => void {
  const id = nextId++;
  entries = [...entries, { ...entry, id }];
  emit();
  return () => {
    entries = entries.filter((item) => item.id !== id);
    emit();
  };
}

export function getShortcuts(): ShortcutEntry[] {
  return entries;
}

export function subscribeShortcuts(listener: () => void): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function byPriority(a: ShortcutEntry, b: ShortcutEntry): number {
  return (b.priority ?? 0) - (a.priority ?? 0) || b.id - a.id;
}

/** Highest priority first, then newest, so dialogs beat the screen below them. */
export function findShortcut(
  event: EventLike,
  inTextInput: boolean,
): ShortcutEntry | null {
  const candidates = [...entries].sort(byPriority);
  for (const entry of candidates) {
    if (!matchesCombo(event, entry.combo)) continue;
    if (entry.enabled && !entry.enabled()) continue;
    const allowInInput = entry.allowInInput ?? isModifiedCombo(entry.combo);
    if (inTextInput && !allowInInput) continue;
    return entry;
  }
  return null;
}

/** Unique-by-combo list for the help overlay (newest registration wins). */
export function getHelpEntries(): ShortcutEntry[] {
  const seen = new Set<string>();
  const result: ShortcutEntry[] = [];
  for (const entry of [...entries].sort(byPriority)) {
    if (entry.enabled && !entry.enabled()) continue;
    if (seen.has(entry.combo)) continue;
    seen.add(entry.combo);
    result.push(entry);
  }
  return result.sort((a, b) => a.id - b.id);
}

export function formatCombo(combo: string, isMac: boolean): string {
  return combo
    .split("+")
    .map((part) => {
      const lower = part.toLowerCase();
      if (lower === "ctrl" || lower === "cmd") return isMac ? "⌘" : "Ctrl";
      if (lower === "alt") return isMac ? "⌥" : "Alt";
      if (lower === "shift") return isMac ? "⇧" : "Shift";
      if (part === "ArrowUp") return "↑";
      if (part === "ArrowDown") return "↓";
      if (part === "ArrowLeft") return "←";
      if (part === "ArrowRight") return "→";
      if (part === "Escape") return "Esc";
      return part.length === 1 ? part.toUpperCase() : part;
    })
    .join(isMac ? "" : "+");
}
