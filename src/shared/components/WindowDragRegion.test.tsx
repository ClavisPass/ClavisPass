import React from "react";
import TestRenderer, { act } from "react-test-renderer";
import type { ReactTestInstance } from "react-test-renderer";
import { StyleSheet } from "react-native";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import Header from "./Header";
import SearchHeader from "./SearchHeader";
import CustomTitlebar from "./CustomTitlebar";
import { WindowDragRegion } from "./WindowDragRegion";

const runtime = vi.hoisted(() => ({
  width: 1024,
  platform: "web",
  focused: true,
  controlsSide: "right",
}));
vi.mock("react-native", async (importOriginal) => ({
  ...(await importOriginal<typeof import("react-native")>()),
  Platform: {
    get OS() {
      return runtime.platform;
    },
  },
  useWindowDimensions: () => ({ width: runtime.width, height: 800 }),
}));
vi.mock("react-native-reanimated", () => {
  const transition = {
    duration() {
      return this;
    },
    easing() {
      return this;
    },
  };
  return {
    default: { View: "AnimatedView" },
    Easing: { out: (value: unknown) => value, cubic: "cubic" },
    FadeInLeft: transition,
    FadeOutLeft: transition,
    Layout: transition,
    withTiming: (value: unknown) => value,
  };
});
vi.mock("@react-navigation/native", () => ({
  useIsFocused: () => runtime.focused,
}));
vi.mock("../../app/providers/ThemeProvider", () => ({
  useTheme: () => ({
    darkmode: false,
    headerSpacing: 0,
    theme: { colors: {} },
  }),
}));
vi.mock("../../app/providers/SettingsProvider", () => ({
  useSetting: () => ({ value: runtime.controlsSide, isReady: false }),
}));
vi.mock("../../app/providers/AuthProvider", () => ({
  useAuth: () => ({ isLoggedIn: true }),
}));
vi.mock("../../infrastructure/platform/isTauri", () => ({
  isTauriEnvironment: () => runtime.platform === "web",
  useIsTauriEnvironment: () => runtime.platform === "web",
  isMacWebRuntime: () => false,
}));
vi.mock("../../infrastructure/platform/showMainWindow", () => ({
  default: vi.fn(),
}));

let renderer: TestRenderer.ReactTestRenderer | undefined;
async function render(element: React.ReactElement) {
  await act(async () => {
    renderer = TestRenderer.create(element);
  });
  return renderer!;
}
function hostDragRegions(root: ReactTestInstance) {
  return root.findAll(
    (node) =>
      typeof node.type === "string" &&
      node.props.dataSet?.tauriDragRegion === "",
  );
}
function expectInteractive(node: ReactTestInstance) {
  let current: ReactTestInstance | null = node;
  let hasNoDragBoundary = false;
  while (current) {
    if (typeof current.type === "string") {
      expect(current.props.dataSet?.tauriDragRegion).toBeUndefined();
      expect(current.props.pointerEvents).not.toBe("none");
      hasNoDragBoundary ||= current.props.dataSet?.windowNoDrag === "";
    }
    current = current.parent;
  }
  expect(hasNoDragBoundary).toBe(true);
}

describe("desktop header drag boundaries", () => {
  beforeEach(() => {
    runtime.width = 1024;
    runtime.platform = "web";
    runtime.focused = true;
    runtime.controlsSide = "right";
    vi.stubGlobal("document", {
      getElementById: () => null,
      createElement: () => ({ textContent: "", id: "" }),
      head: { appendChild: vi.fn() },
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    });
  });
  afterEach(async () => {
    if (renderer) await act(async () => renderer!.unmount());
    renderer = undefined;
    vi.unstubAllGlobals();
  });

  it("routes decorative content to its drag handle without using native CSS drag", async () => {
    const view = await render(
      <WindowDragRegion>
        <span>Title</span>
      </WindowDragRegion>,
    );
    const [region] = hostDragRegions(view.root);
    expect(
      StyleSheet.flatten(region.props.style).WebkitAppRegion,
    ).toBeUndefined();
    expect(region.findByType("span").parent?.props.pointerEvents).toBe("none");
  });

  it.each([false, true])(
    "disables dragging for inactive/native headers (native: %s)",
    async (native) => {
      runtime.platform = native ? "android" : "web";
      const view = await render(
        <WindowDragRegion enabled={native}>Title</WindowDragRegion>,
      );
      expect(hostDragRegions(view.root)).toHaveLength(0);
    },
  );

  it("keeps arbitrary controls in standard header slots interactive", async () => {
    const view = await render(
      <Header title="Edit" onPress={vi.fn()} leftNode={<input />}>
        <button>Save</button>
      </Header>,
    );
    expect(hostDragRegions(view.root).length).toBeGreaterThan(0);
    expectInteractive(view.root.findByType("input"));
    expectInteractive(view.root.findByType("button"));
    expectInteractive(view.root.findByType("PaperIconButton" as any));
  });

  it.each([600, 1024, 1800])(
    "keeps wide search between drag handles at width %s, including its text cursor",
    async (width) => {
      runtime.width = width;
      const view = await render(
        <SearchHeader
          idPrefix="test"
          title="Items"
          placeholder="Search"
          resetLabel="Clear"
          value="query"
          onChangeText={vi.fn()}
          onBack={vi.fn()}
        />,
      );
      const search = view.root.findByType("PaperSearchbar" as any);
      expectInteractive(search);
      expect(StyleSheet.flatten(search.props.inputStyle).cursor).toBe("text");
      const slot = view.root.findByProps({ id: "test-wide-search" });
      expect(StyleSheet.flatten(slot.props.style).position).not.toBe(
        "absolute",
      );
      const buttons = view.root.findAllByType("PaperIconButton" as any);
      expect(buttons.length).toBeGreaterThan(0);
      buttons.forEach(expectInteractive);
      expect(hostDragRegions(view.root)).toHaveLength(2);
    },
  );

  it("removes title drag handles while compact search is open", async () => {
    runtime.width = 500;
    const view = await render(
      <SearchHeader
        idPrefix="test"
        title="Items"
        placeholder="Search"
        value="query"
        onChangeText={vi.fn()}
      />,
    );
    const input = view.root.findByType("TextInput" as any);
    expectInteractive(input);
    expect(StyleSheet.flatten(input.props.style).cursor).toBe("text");
    expect(hostDragRegions(view.root)).toHaveLength(0);
  });

  it("keeps the compact search button outside the title drag handle", async () => {
    runtime.width = 500;
    const view = await render(
      <SearchHeader
        idPrefix="test"
        title="Items"
        placeholder="Search"
        value=""
        onChangeText={vi.fn()}
      />,
    );
    expectInteractive(view.root.findByType("PaperIconButton" as any));
    expect(hostDragRegions(view.root)).toHaveLength(1);
  });

  it("does not mark inactive search headers as draggable", async () => {
    runtime.focused = false;
    const view = await render(
      <SearchHeader
        idPrefix="test"
        title="Items"
        placeholder="Search"
        value=""
        onChangeText={vi.fn()}
      />,
    );
    expect(hostDragRegions(view.root)).toHaveLength(0);
  });

  it.each(["left", "right"])(
    "keeps %s window controls drag-free without forcing descendant cursors",
    async (side) => {
      runtime.controlsSide = side;
      const view = await render(<CustomTitlebar />);
      const buttons = view.root.findAllByType("PaperTouchableRipple" as any);
      expect(buttons).toHaveLength(2);
      buttons.forEach(expectInteractive);
      expect(hostDragRegions(view.root)).toHaveLength(0);
      const style = vi.mocked(document.head.appendChild).mock.calls[0][0];
      expect(style.textContent).not.toContain("[data-tauri-drag-region] *");
    },
  );
});
