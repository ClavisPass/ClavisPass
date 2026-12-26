import { isTauriEnvironment } from "../../infrastructure/platform/isTauri";

export const TITLEBAR_HEIGHT = isTauriEnvironment() ? 40 : 0;
export const TITLEBAR_CONTROLS_WIDTH = 78;
export const TITLEBAR_WINDOWS_CONTROL_BUTTON_WIDTH = 50;
export const TITLEBAR_WINDOWS_CONTROLS_GAP = 2;
export const TITLEBAR_RIGHT_CONTROLS_WIDTH =
  TITLEBAR_WINDOWS_CONTROL_BUTTON_WIDTH * 2 + TITLEBAR_WINDOWS_CONTROLS_GAP;

// Width of the desktop left sidebar (shared so headers can center on the whole page).
export const SIDEBAR_WIDTH = 88;

const HEADER_RIGHT_MIN_WIDTH = 48;
// Row padding (16 + 16) and the two 8px gaps around the wide search.
const HEADER_FIXED_SPACE = 48;

/**
 * Flex-grow values for the left (title) and right (drag) part of the wide header so
 * the search sits in the center of the page (the area right of the sidebar) and not
 * in the center of the header row, which is narrowed by `rightPadding` (window
 * controls). The title side grows by rightPadding / 2 and the drag side shrinks by
 * the same amount, but the drag side keeps HEADER_RIGHT_MIN_WIDTH. Use as
 * `flex: left` / `flex: right`; both are 1 when no shift is needed.
 */
export function getWideSearchCenterFlex(
  rightPadding: number,
  windowWidth: number,
  searchWidth: number,
) {
  if (rightPadding <= 0) return { left: 1, right: 1 };
  const free =
    windowWidth -
    SIDEBAR_WIDTH -
    rightPadding -
    searchWidth -
    HEADER_FIXED_SPACE;
  if (free <= 0) return { left: 1, right: 1 };
  const shift = Math.min(
    rightPadding / 2,
    Math.max(0, free / 2 - HEADER_RIGHT_MIN_WIDTH),
  );
  return { left: free / 2 + shift, right: free / 2 - shift };
}
