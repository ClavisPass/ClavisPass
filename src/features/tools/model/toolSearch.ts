import { TOOL_DEFINITIONS, ToolKey } from "./toolRegistry";

/** Lowercase and strip accents, so "Prüfen" finds "pruefen"-style typing and "Pruefen" alike. */
export function normalizeSearchText(text: string): string {
  return text
    .toLowerCase()
    .replace(/ä/g, "ae")
    .replace(/ö/g, "oe")
    .replace(/ü/g, "ue")
    .replace(/ß/g, "ss")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

export type SearchableTool = {
  key: ToolKey;
  title: string;
  description: string;
};

function scoreTool(tool: SearchableTool, tokens: string[]): number | null {
  const title = normalizeSearchText(tool.title);
  const titleWords = title.split(/[^a-z0-9]+/).filter(Boolean);
  const description = normalizeSearchText(tool.description);
  const keywords = TOOL_DEFINITIONS[tool.key].keywords;

  let total = 0;
  for (const token of tokens) {
    if (titleWords.some((word) => word.startsWith(token))) total += 0;
    else if (title.includes(token)) total += 1;
    else if (keywords.some((word) => word.startsWith(token))) total += 2;
    else if (keywords.some((word) => word.includes(token))) total += 3;
    else if (description.includes(token)) total += 4;
    else return null;
  }
  return total;
}

/**
 * Finds tools whose title, description or keywords contain every search term.
 * Best matches (title first) come first; ties keep the given order.
 */
export function searchTools<T extends SearchableTool>(tools: readonly T[], query: string): T[] {
  const tokens = normalizeSearchText(query).split(/\s+/).filter(Boolean);
  if (tokens.length === 0) return [...tools];

  return tools
    .map((tool, index) => ({ tool, index, score: scoreTool(tool, tokens) }))
    .filter((entry): entry is { tool: T; index: number; score: number } => entry.score !== null)
    .sort((a, b) => a.score - b.score || a.index - b.index)
    .map((entry) => entry.tool);
}
