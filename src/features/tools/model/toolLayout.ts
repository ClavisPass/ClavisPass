import { DEFAULT_ENABLED_TOOLS, TOOL_KEYS, ToolKey, isToolKey } from "./toolRegistry";

/** Drops unknown and duplicate keys (e.g. tools removed in a later version). */
export function normalizeEnabledTools(input: unknown): ToolKey[] | null {
  if (!Array.isArray(input)) return null;
  return Array.from(new Set(input.filter(isToolKey)));
}

/** Tools that exist but are not enabled, in registry order. */
export function getAvailableTools(enabled: readonly ToolKey[]): ToolKey[] {
  const set = new Set(enabled);
  return TOOL_KEYS.filter((key) => !set.has(key));
}

export function addTool(enabled: readonly ToolKey[], key: ToolKey): ToolKey[] {
  return enabled.includes(key) ? [...enabled] : [...enabled, key];
}

export function removeTool(enabled: readonly ToolKey[], key: ToolKey): ToolKey[] {
  return enabled.filter((entry) => entry !== key);
}

/** Moves a tool one step up (-1) or down (+1). Out of range moves are ignored. */
export function moveTool(
  enabled: readonly ToolKey[],
  key: ToolKey,
  direction: -1 | 1,
): ToolKey[] {
  const from = enabled.indexOf(key);
  const to = from + direction;
  if (from < 0 || to < 0 || to >= enabled.length) return [...enabled];
  const next = [...enabled];
  [next[from], next[to]] = [next[to], next[from]];
  return next;
}

export function getDefaultEnabledTools(): ToolKey[] {
  return [...DEFAULT_ENABLED_TOOLS];
}
