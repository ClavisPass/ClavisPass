import React from "react";
import TestRenderer, { act } from "react-test-renderer";
import { afterEach, describe, expect, it, vi } from "vitest";
import type VaultDataType from "../../model/VaultDataType";
import { VaultSession } from "../../utils/VaultSession";
import { mergeVaultData } from "../../utils/mergeVaultData";
import ListItem from "./ListItem";

vi.mock("../../../../app/providers/VaultProvider", () => ({
  useVault: () => ({
    folders: VaultSession.getFolders(),
    update: (recipe: (draft: VaultDataType) => void) => {
      const current = VaultSession.exportFullData();
      const draft = { ...current, values: [...current.values] };
      recipe(draft);
      VaultSession.unlock(draft);
      VaultSession.markDirty();
    },
  }),
}));
vi.mock("../../../../app/providers/ThemeProvider", () => ({
  useTheme: () => ({ theme: { colors: {}, dark: false }, darkmode: false }),
}));
vi.mock("expo-image", () => ({ Image: "Image" }));
vi.mock("react-native-gesture-handler/ReanimatedSwipeable", () => ({
  default: "Swipeable",
}));
vi.mock("../../../../shared/components/AnimatedPressable", () => ({
  default: "Pressable",
}));
vi.mock("../../../../shared/components/menus/AdaptiveMenu", () => ({
  default: "Menu",
}));
vi.mock("../../../../shared/components/buttons/TooltipIconButton", () => ({
  default: "IconButton",
}));
vi.mock("../../../../shared/components/tooltips/AppTooltip", () => ({
  default: "Tooltip",
}));
vi.mock("../../../../shared/components/icons/AppIcon", () => ({
  default: "Icon",
}));
vi.mock("../../../../shared/hooks/useClipboardCopy", () => ({
  useClipboardCopy: () => ({ copy: vi.fn() }),
}));
vi.mock("../../../fastaccess/utils/FastAccess", () => ({
  openFastAccess: vi.fn(),
}));
vi.mock("../modals/DeleteModal", () => ({ default: "DeleteModal" }));
vi.mock("../modals/FolderSelectModal", () => ({
  default: "FolderSelectModal",
}));

const folder = { id: "work", name: "Work" };
const oldDate = "2026-05-21T10:00:00.000Z";
const newDate = "2026-05-21T11:00:00.000Z";

describe("list item persistence", () => {
  afterEach(() => {
    VaultSession.lock();
    vi.useRealTimers();
  });

  it.each(["assign-folder", "remove-folder", "pin"])(
    "keeps %s after the save-time merge with the stored vault",
    async (action) => {
      vi.useFakeTimers();
      vi.setSystemTime(new Date(newDate));
      const stored: VaultDataType = {
        version: "1",
        devices: [],
        deletedEntries: [],
        folder: [folder],
        values: [
          {
            id: "entry",
            title: "Example",
            modules: [],
            fav: false,
            folder: action === "remove-folder" ? folder : null,
            created: oldDate,
            lastUpdated: oldDate,
          },
        ],
      };
      VaultSession.unlock(stored);
      let renderer!: TestRenderer.ReactTestRenderer;
      await act(async () => {
        renderer = TestRenderer.create(
          <ListItem item={stored.values[0]} index={0} onPress={() => {}} />,
        );
      });
      try {
        await act(async () => {
          const menu = renderer.root.findByType("Menu" as any);
          menu.props.items
            .find(
              (item: { key: string }) =>
                item.key === (action === "pin" ? "pin" : "move-folder"),
            )
            .onPress();
        });
        if (action !== "pin") {
          await act(async () => {
            const modal = renderer.root.findByType("FolderSelectModal" as any);
            expect(modal.props.visible).toBe(true);
            modal.props.onSelectFolder(
              action === "assign-folder" ? folder : null,
            );
          });
        }
        const local = VaultSession.exportFullData();
        const merged = mergeVaultData(local, stored, {
          sameTimestampConflictStrategy: "keepRemote",
        });
        expect(local.values[0].lastUpdated).toBe(newDate);
        expect(merged.vault.values).toEqual(local.values);
        expect(merged.vault.values[0].folder).toEqual(
          action === "assign-folder" ? folder : null,
        );
        if (action === "pin")
          expect(merged.vault.values[0].pinnedAt).toBe(newDate);
        expect(stored.values[0].lastUpdated).toBe(oldDate);
      } finally {
        await act(async () => renderer.unmount());
      }
    },
  );
});
