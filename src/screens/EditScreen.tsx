import React, { useEffect, useRef, useState } from "react";
import {
  Keyboard,
  Platform,
  StyleSheet,
  View,
  useWindowDimensions,
} from "react-native";
import type { ColorValue } from "react-native";
import ModulesType, { ModuleType } from "../features/vault/model/ModulesType";

import ModulesEnum from "../features/vault/model/ModulesEnum";

import type { NativeStackScreenProps } from "@react-navigation/native-stack";

import { Icon, Text } from "react-native-paper";
import Header from "../shared/components/Header";
import ValuesType from "../features/vault/model/ValuesType";
import getModuleData from "../features/vault/utils/getModuleData";
import AddModuleModal from "../features/vault/components/modals/AddModuleModal";
import { getDateTime } from "../shared/utils/Timestamp";
import TitleModule from "../features/vault/components/modules/TitleModule";
import WebsitePresetSuggestions from "../features/vault/components/WebsitePresetSuggestions";
import {
  applyWebsitePreset,
  findWebsitePresets,
  type WebsitePreset,
} from "../features/vault/utils/websitePresets";
import AnimatedContainer from "../shared/components/container/AnimatedContainer";
import FolderSelectModal from "../features/vault/components/modals/FolderSelectModal";
import { useTheme } from "../app/providers/ThemeProvider";
import DiscardChangesModal from "../features/vault/components/modals/DiscardChangesModal";
import { useFocusEffect, useIsFocused } from "@react-navigation/native";
import FocusAwareStatusBar from "../shared/components/FocusAwareStatusBar";
import Constants from "expo-constants";
import SquaredContainerButton from "../shared/components/buttons/SquaredContainerButton";
import DeleteModal from "../features/vault/components/modals/DeleteModal";
import Button from "../shared/components/buttons/Button";
import DeleteModuleModal from "../features/vault/components/modals/DeleteModuleModal";
import ClearModulesModal from "../features/vault/components/modals/ClearModulesModal";
import ClearCompletedTasksModal from "../features/vault/components/modals/ClearCompletedTasksModal";
import EditHistoryModal from "../features/vault/components/modals/EditHistoryModal";
import EntryTagsModal, {
  normalizeTags,
} from "../features/vault/components/modals/EntryTagsModal";
import { LinearGradient } from "expo-linear-gradient";

import useAppLifecycle from "../shared/hooks/useAppLifecycle";
import {
  openFastAccess,
  hideFastAccess,
  prepareFastAccess,
} from "../features/fastaccess/utils/FastAccess";
import { detectTauriEnvironment } from "../infrastructure/platform/isTauri";
import extractFastAccessObject from "../features/fastaccess/utils/extractFastAccessObject";
import FastAccessType from "../features/fastaccess/model/FastAccessType";
import FolderType from "../features/vault/model/FolderType";
import MetaInformationModule from "../features/vault/components/modules/MetaInformationModule";
import { useTranslation } from "react-i18next";
import { useSetting } from "../app/providers/SettingsProvider";
import ModulesList from "../features/vault/components/lists/ModulesList";
import { useVault } from "../app/providers/VaultProvider";
import { HomeStackParamList } from "../app/navigation/model/types";
import { logger } from "../infrastructure/logging/logger";
import { useEditHistory } from "../features/vault/utils/editHistory";
import AdaptiveMenu, {
  AdaptiveMenuItem,
} from "../shared/components/menus/AdaptiveMenu";
import AppTooltip from "../shared/components/tooltips/AppTooltip";
import AppChip, {
  ACTION_CHIP_STYLE,
  ACTION_CHIP_TEXT_STYLE,
} from "../shared/components/chips/AppChip";
import AppIcon from "../shared/components/icons/AppIcon";
import PerfProfiler from "../shared/performance/PerfProfiler";
import AnimatedPressable from "../shared/components/AnimatedPressable";
import {
  DEFAULT_FOLDER_ICON,
  getFolderColor,
  getFolderIcon,
} from "../features/vault/utils/folderAppearance";
import {
  canExportVCard,
  exportVCard,
} from "../features/vault/utils/vcardExport";
import { getItemSurfaceStyle, getScreenContentStyle } from "../shared/ui/glass";

import { returnToOriginTab } from "../app/navigation/returnNavigation";
import { useShortcut } from "../shared/keyboard/useShortcut";
import {
  clickNearestAction,
  getFocusedModuleElement,
} from "../shared/keyboard/domActions";

type EditScreenProps = NativeStackScreenProps<HomeStackParamList, "Edit">;

const styles = StyleSheet.create({
  editListWrap: {
    flex: 1,
    width: "100%",
    position: "relative",
  },
  editControlsOverlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    zIndex: 8,
  },
  editListMask: {
    flex: 1,
    width: "100%",
  },
  editListMaskMiddle: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    width: "100%",
    backgroundColor: "black",
  },
});

const EditScreen: React.FC<EditScreenProps> = ({ route, navigation }) => {
  const {
    value: routeValue,
    favorite: routeFavorite,
    folder: routeFolder,
    searchstring: routeSearchstring,
  } = route.params!;
  const vault = useVault();

  const {
    globalStyles,
    theme,
    darkmode,
    setHeaderSpacing,
    setTitlebarCenterGap,
    setTitlebarOverlayDragEnabled,
  } = useTheme();
  const { t } = useTranslation();
  const { width } = useWindowDimensions();
  const isFocused = useIsFocused();
  const screenContentStyle = getScreenContentStyle(theme);
  const itemSurfaceStyle = getItemSurfaceStyle(theme);

  const { value: fastAccessBehavior } = useSetting("FAST_ACCESS");

  const {
    value,
    canUndo,
    canRedo,
    sessionLog,
    applyChange,
    replaceCurrent,
    undo,
    redo,
    reset,
  } = useEditHistory(routeValue);

  const [addModuleModalVisible, setAddModuleModalVisible] = useState(false);
  const [folderModalVisible, setFolderModalVisible] = useState(false);
  const [discardChangesVisible, setDiscardChangesVisible] = useState(false);

  const [deleteModalVisible, setDeleteModalVisible] = useState(false);
  const [deleteModuleModalVisible, setDeleteModuleModalVisible] =
    useState(false);
  const [clearModulesModalVisible, setClearModulesModalVisible] =
    useState(false);
  const [clearCompletedTasksModalVisible, setClearCompletedTasksModalVisible] =
    useState(false);
  const [historyModalVisible, setHistoryModalVisible] = useState(false);
  const [tagsModalVisible, setTagsModalVisible] = useState(false);
  const [overflowMenuVisible, setOverflowMenuVisible] = useState(false);
  const [overflowMenuAnchor, setOverflowMenuAnchor] = useState<{
    x: number;
    y: number;
    width: number;
    height: number;
  } | null>(null);
  const [pendingModuleDeleteId, setPendingModuleDeleteId] = useState<
    string | null
  >(null);
  const allowNextBeforeRemoveRef = useRef(false);

  const [favIcon, setFavIcon] = useState("star-outline");

  const didValidateFolderRef = useRef(false);
  const moreChipRef = useRef<View>(null);
  const [actionChipViewportWidth, setActionChipViewportWidth] = useState(0);
  const [actionChipWidths, setActionChipWidths] = useState<
    Record<string, number>
  >({});

  const [fastAccessObject, setFastAccessObject] =
    useState<FastAccessType | null>(
      extractFastAccessObject(value.modules, value.title),
    );
  const moduleAutoFocus = useRef(routeValue.title.trim().length > 0).current;
  const isNewEntry = useRef(
    !vault.entries.some((entry) => entry.id === routeValue.id),
  ).current;
  const [titleFocused, setTitleFocused] = useState(false);
  const [presetsDismissed, setPresetsDismissed] = useState(false);
  const titleBlurTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);
  const websiteSuggestions = React.useMemo(
    () =>
      isNewEntry && isFocused && titleFocused && !presetsDismissed
        ? findWebsitePresets(value.title)
        : [],
    [isNewEntry, isFocused, titleFocused, presetsDismissed, value.title],
  );

  useEffect(
    () => () => {
      if (titleBlurTimeout.current) clearTimeout(titleBlurTimeout.current);
    },
    [],
  );

  const handleTitleFocus = () => {
    if (titleBlurTimeout.current) clearTimeout(titleBlurTimeout.current);
    setTitleFocused(true);
  };

  const handleTitleBlur = () => {
    if (titleBlurTimeout.current) clearTimeout(titleBlurTimeout.current);
    // Let a suggestion receive its click after the title loses focus on web.
    titleBlurTimeout.current = setTimeout(() => setTitleFocused(false), 150);
  };

  const selectWebsitePreset = (preset: WebsitePreset) => {
    applyChange((current) => applyWebsitePreset(current, preset), {
      action: "modules",
      label: t("common:editHistoryWebsitePresetApplied", { name: preset.name }),
    });
    setPresetsDismissed(true);
    Keyboard.dismiss();
  };

  const currentFolder = React.useMemo(() => {
    if (!value.folder) return null;
    return (
      (vault.folders ?? []).find((folder) => folder.id === value.folder?.id) ??
      value.folder
    );
  }, [value.folder, vault.folders]);

  useFocusEffect(
    React.useCallback(() => {
      setHeaderSpacing(260);
      setTitlebarCenterGap(0);
      setTitlebarOverlayDragEnabled(false);

      return () => {
        Keyboard.dismiss();
      };
    }, [setHeaderSpacing, setTitlebarCenterGap, setTitlebarOverlayDragEnabled]),
  );

  useEffect(() => {
    const fastAccess = extractFastAccessObject(value.modules, value.title);
    setFastAccessObject(fastAccess);
  }, [value.modules, value.title, value]);

  useEffect(() => {
    if (fastAccessBehavior !== "auto") return;
    if (Platform.OS === "web") return;
    if (!fastAccessObject?.username || !fastAccessObject?.password) return;

    prepareFastAccess().catch((error) => {
      logger.warn("[EditScreen] Failed to prepare fast access:", error);
    });
  }, [fastAccessBehavior, fastAccessObject]);

  useAppLifecycle({
    onBackground: async () => {
      if (fastAccessBehavior === "auto") {
        showFastAccess();
      }
    },
    onForeground: () => {
      hideFastAccess();
    },
  });

  useEffect(() => {
    const unsubscribe = navigation.addListener("beforeRemove", (e) => {
      Keyboard.dismiss();

      if (allowNextBeforeRemoveRef.current) {
        allowNextBeforeRemoveRef.current = false;
        return;
      }

      if (!canUndo) return;
      e.preventDefault();
      setDiscardChangesVisible(true);
    });

    return unsubscribe;
  }, [canUndo, navigation]);

  useEffect(() => {
    if (routeFavorite !== undefined && routeFavorite === true) {
      if (routeFolder !== undefined && routeFolder !== null) {
        changeMultipleEntries(routeFolder, routeFavorite);
      } else {
        changeFav(routeFavorite);
      }
    } else {
      if (routeFolder !== undefined && routeFolder !== null) {
        changeSelectedFolder(routeFolder);
      }
    }
  }, [routeFavorite, routeFolder]);

  useEffect(() => {
    if (didValidateFolderRef.current) return;

    const folders = vault.folders;
    if (!folders) return;

    didValidateFolderRef.current = true;

    replaceCurrent((prev) => {
      if (!prev.folder) return prev;

      const exists = folders.some((f) => f.id === prev.folder!.id);
      if (exists) return prev;

      return { ...prev, folder: null };
    });
  }, [replaceCurrent, vault.folders]);

  useEffect(() => {
    if (!value.folder) return;

    const matchingFolder = (vault.folders ?? []).find(
      (folder) => folder.id === value.folder?.id,
    );
    if (!matchingFolder) return;

    const folderChanged =
      value.folder.name !== matchingFolder.name ||
      value.folder.icon !== matchingFolder.icon ||
      value.folder.color !== matchingFolder.color;
    if (!folderChanged) return;

    replaceCurrent((prev) => ({ ...prev, folder: matchingFolder }));
  }, [replaceCurrent, value.folder, vault.folders]);

  useEffect(() => {
    if (Platform.OS !== "web") return;

    const handleKeyDown = (event: KeyboardEvent) => {
      const isUndo =
        (event.ctrlKey || event.metaKey) &&
        !event.shiftKey &&
        event.key.toLowerCase() === "z";
      const isRedo =
        (event.ctrlKey || event.metaKey) &&
        (event.key.toLowerCase() === "y" ||
          (event.shiftKey && event.key.toLowerCase() === "z"));

      if (isUndo && canUndo) {
        event.preventDefault();
        undo();
        return;
      }

      if (isRedo && canRedo) {
        event.preventDefault();
        redo();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [canRedo, canUndo, redo, undo]);

  const moveFocusedModule = (direction: 1 | -1) => {
    const moduleId = getFocusedModuleElement()?.dataset.kbdModule;
    if (!moduleId) return false;
    const index = value.modules.findIndex((item) => item.id === moduleId);
    const target = index + direction;
    if (index < 0 || target < 0 || target >= value.modules.length) return false;

    const modules = [...value.modules];
    [modules[index], modules[target]] = [modules[target], modules[index]];
    reorderModules(modules as ModulesType);

    // The row may remount: put the cursor back into the moved module.
    setTimeout(() => {
      const el = document.querySelector<HTMLElement>(
        `[data-kbd-module="${moduleId}"] input, [data-kbd-module="${moduleId}"] textarea`,
      );
      el?.focus();
    }, 60);
    return true;
  };

  useShortcut("Ctrl+S", {
    labelKey: "shortcuts:save",
    group: "edit",
    handler: () => {
      if (!canUndo || value.title === "") return false;
      saveValue();
    },
  });
  useShortcut("Escape", {
    allowInInput: true,
    labelKey: "shortcuts:back",
    group: "edit",
    handler: () => {
      if (canUndo) setDiscardChangesVisible(true);
      else goBack();
    },
  });
  useShortcut("Alt+C", {
    labelKey: "shortcuts:copyField",
    group: "edit",
    handler: () => clickNearestAction("copy"),
  });
  useShortcut("Ctrl+G", {
    labelKey: "shortcuts:generate",
    group: "edit",
    handler: () => clickNearestAction("generate"),
  });
  useShortcut("Alt+ArrowUp", {
    labelKey: "shortcuts:moveUp",
    group: "edit",
    handler: () => moveFocusedModule(-1),
  });
  useShortcut("Alt+ArrowDown", {
    labelKey: "shortcuts:moveDown",
    group: "edit",
    handler: () => moveFocusedModule(1),
  });
  useShortcut("Ctrl+Shift+Backspace", {
    labelKey: "shortcuts:remove",
    group: "edit",
    handler: () => clickNearestAction("remove"),
  });

  const showFastAccess = () => {
    if (
      fastAccessObject === null ||
      fastAccessObject.username === "" ||
      fastAccessObject.password === ""
    )
      return;
    openFastAccess(
      fastAccessObject.title,
      fastAccessObject.username,
      fastAccessObject.password,
    );
  };

  const openFastAccessFeature = async () => {
    if (Platform.OS === "web" && (await detectTauriEnvironment())) {
      if (
        fastAccessObject === null ||
        fastAccessObject.username === "" ||
        fastAccessObject.password === ""
      )
        return;
      const tauri = require("@tauri-apps/api/webviewWindow");
      const win = await tauri.WebviewWindow.getByLabel("main");
      if (!win) {
        return;
      }
      win.minimize();
    }
    showFastAccess();
  };

  const saveValue = () => {
    Keyboard.dismiss();

    const updated: ValuesType = {
      ...value,
      lastUpdated: getDateTime(),
    };

    vault.upsertEntry(updated);
    reset(updated);
    goBack();
  };

  const goBack = () => {
    Keyboard.dismiss();
    setDiscardChangesVisible(false);
    allowNextBeforeRemoveRef.current = true;
    navigation.goBack();
    returnToOriginTab(navigation, route.params?.returnTo);
  };

  const addModule = (module: ModulesEnum) => {
    const newElement = getModuleData(module);
    const newModules: ModulesType = [
      ...value.modules,
      newElement as ModuleType,
    ];
    changeModules(newModules);
    return newElement.id;
  };

  const changeModules = (modules: ModulesType) => {
    applyChange(
      (current) => ({
        ...current,
        modules,
      }),
      {
        action: "modules",
        label: t("common:editHistoryModulesUpdated"),
      },
    );
    setAddModuleModalVisible(false);
  };

  const changeMultipleEntries = (
    folder: FolderType | null,
    favorite?: boolean,
  ) => {
    applyChange(
      (current) => ({
        ...current,
        folder,
        fav: favorite === undefined ? !current.fav : favorite,
      }),
      {
        action: "folder",
        label: t("common:editHistoryFolderFavoriteUpdated"),
      },
    );
    setFolderModalVisible(false);
  };

  const changeSelectedFolder = (folder: FolderType | null) => {
    applyChange(
      (current) => ({
        ...current,
        folder,
      }),
      {
        action: "folder",
        label: t("common:editHistoryFolderUpdated"),
      },
    );
    setFolderModalVisible(false);
  };

  const changeFav = (favorite?: boolean) => {
    applyChange(
      (current) => ({
        ...current,
        fav: favorite === undefined ? !current.fav : favorite,
      }),
      {
        action: "favorite",
        label: t("common:editHistoryFavoriteUpdated"),
      },
    );
  };

  const changePin = () => {
    applyChange(
      (current) => ({
        ...current,
        pinnedAt: current.pinnedAt ? null : new Date().toISOString(),
      }),
      {
        action: "pin",
        label: t("common:editHistoryPinUpdated"),
      },
    );
  };

  const changeTags = (tags: string[]) => {
    const nextTags = normalizeTags(tags);

    applyChange(
      (current) => ({
        ...current,
        tags: nextTags.length > 0 ? nextTags : undefined,
      }),
      {
        action: "tags",
        label: t("common:editHistoryTagsUpdated"),
      },
    );
  };

  const deleteModule = (id: string) => {
    const newModules: ModulesType = [
      ...value.modules.filter((item: ModuleType) => item.id !== id),
    ];
    changeModules(newModules);
  };

  const moduleHasMeaningfulContent = (input: unknown): boolean => {
    if (input === null || input === undefined) return false;
    if (typeof input === "string") return input.trim().length > 0;
    if (typeof input === "boolean") return input;
    if (typeof input === "number") return Number.isFinite(input) && input !== 0;

    if (Array.isArray(input)) {
      if (input.length === 0) return false;
      return input.some((item) => moduleHasMeaningfulContent(item));
    }

    if (typeof input === "object") {
      return Object.entries(input as Record<string, unknown>)
        .filter(([key]) => !["id", "module"].includes(key))
        .some(([, value]) => moduleHasMeaningfulContent(value));
    }

    return false;
  };

  const requestDeleteModule = (id: string) => {
    const moduleToDelete = value.modules.find((item) => item.id === id);

    if (!moduleToDelete || !moduleHasMeaningfulContent(moduleToDelete)) {
      deleteModule(id);
      return;
    }

    setPendingModuleDeleteId(id);
    setDeleteModuleModalVisible(true);
  };

  const confirmDeleteModule = () => {
    if (!pendingModuleDeleteId) return;

    deleteModule(pendingModuleDeleteId);
    setPendingModuleDeleteId(null);
    setDeleteModuleModalVisible(false);
  };

  const changeModule = (module: ModuleType) => {
    applyChange(
      (current) => {
        const index = current.modules.findIndex((val) => val.id === module.id);
        if (index === -1) return current;

        const newModules = [...current.modules];
        newModules[index] = module;

        return {
          ...current,
          modules: newModules,
        };
      },
      {
        action: "module",
        label: t("common:editHistoryModuleUpdated"),
        coalesceKey: `module:${module.id}`,
      },
    );
  };

  const changeTitle = (title: string) => {
    setPresetsDismissed(false);
    applyChange(
      (current) => ({
        ...current,
        title,
      }),
      {
        action: "title",
        label: t("common:editHistoryTitleUpdated"),
        coalesceKey: "title",
      },
    );
  };

  const reorderModules = (modules: ModulesType) => {
    applyChange(
      (current) => ({
        ...current,
        modules,
      }),
      {
        action: "modules",
        label: t("common:editHistoryModulesReordered"),
      },
    );
  };

  const clearModules = () => {
    applyChange(
      (current) => ({
        ...current,
        modules: [] as ModulesType,
      }),
      {
        action: "modules",
        label: t("common:editHistoryModulesCleared"),
      },
    );
    setClearModulesModalVisible(false);
  };

  const openModuleReorderScreen = () => {
    if (value.modules.length < 2) return;

    Keyboard.dismiss();

    navigation.navigate("ModuleReorder", {
      modules: [...value.modules] as ModulesType,
      onApply: reorderModules,
    });
  };

  const taskModuleCount = value.modules.filter(
    (module) => module.module === ModulesEnum.TASK,
  ).length;
  const completedTaskModuleCount = value.modules.filter(
    (module) =>
      module.module === ModulesEnum.TASK &&
      "completed" in module &&
      module.completed,
  ).length;

  const tagSuggestions = React.useMemo(
    () =>
      normalizeTags([
        ...vault.entries.flatMap((entry) => entry.tags ?? []),
        ...(value.tags ?? []),
      ]).sort((a, b) => a.localeCompare(b)),
    [value.tags, vault.entries],
  );

  const sortCompletedTasksDown = () => {
    if (taskModuleCount <= 1) return;

    const sortTaskBlock = (modules: ModulesType): ModulesType =>
      [
        ...modules.filter(
          (module) => !("completed" in module) || !module.completed,
        ),
        ...modules.filter(
          (module) => "completed" in module && module.completed,
        ),
      ] as ModulesType;

    const newModules: ModuleType[] = [];
    let taskBlock: ModuleType[] = [];

    value.modules.forEach((module) => {
      if (module.module === ModulesEnum.TASK) {
        taskBlock.push(module);
        return;
      }

      if (taskBlock.length > 0) {
        newModules.push(...sortTaskBlock(taskBlock as ModulesType));
        taskBlock = [];
      }
      newModules.push(module);
    });

    if (taskBlock.length > 0) {
      newModules.push(...sortTaskBlock(taskBlock as ModulesType));
    }

    const changed = newModules.some(
      (module, index) => module.id !== value.modules[index].id,
    );
    if (changed) {
      reorderModules(newModules as ModulesType);
    }
  };

  const clearCompletedTasks = () => {
    if (completedTaskModuleCount === 0) return;

    applyChange(
      (current) => ({
        ...current,
        modules: current.modules.filter(
          (module) =>
            module.module !== ModulesEnum.TASK ||
            !("completed" in module) ||
            !module.completed,
        ) as ModulesType,
      }),
      {
        action: "modules",
        label: t("common:editHistoryCompletedTasksCleared"),
      },
    );
    setClearCompletedTasksModalVisible(false);
  };

  const deleteValue = (id: string) => {
    vault.deleteEntry(id);
    setDeleteModalVisible(false);
    goBack();
  };

  useEffect(() => {
    if (value.fav) {
      setFavIcon("star");
    } else {
      setFavIcon("star-outline");
    }
  }, [value, value.fav]);

  type EditToolbarAction = AdaptiveMenuItem & {
    chipIcon?: React.ComponentProps<typeof AppChip>["icon"];
  };

  const editSectionSpacing = 8;
  const editActionChipsHeight = 30 + editSectionSpacing * 2;
  const editControlOverlayHeight = 40 + editSectionSpacing * 2;
  const editListTopFadeStart = 0;
  const editListTopFadeSolidEnd = editControlOverlayHeight / 2;
  const editListTopFadeEnd = editControlOverlayHeight + editSectionSpacing;
  const editListTopFadeSolidLocation =
    editListTopFadeSolidEnd / editListTopFadeEnd;
  const actionChipHorizontalPadding = 0;
  const moreActionKey = "__more";

  const recordActionChipWidth = React.useCallback(
    (key: string, width: number) => {
      const roundedWidth = Math.ceil(width);
      setActionChipWidths((prev) =>
        prev[key] === roundedWidth ? prev : { ...prev, [key]: roundedWidth },
      );
    },
    [],
  );

  const editToolbarActions = React.useMemo<EditToolbarAction[]>(
    () => [
      {
        key: "addModule",
        icon: "plus",
        label: t("common:addModule"),
        onPress: () => {
          Keyboard.dismiss();
          setAddModuleModalVisible(true);
        },
      },
      {
        key: "reorderModules",
        icon: "arrow-split-horizontal",
        disabled: value.modules.length < 2,
        label: t("home:reorderChip"),
        onPress: openModuleReorderScreen,
      },
      {
        key: "tags",
        icon: (value.tags?.length ?? 0) > 0 ? "tag" : "tag-outline",
        label: t("common:tags"),
        onPress: () => setTagsModalVisible(true),
      },
      ...(taskModuleCount > 1
        ? [
            {
              key: "sortCompletedTasksDown",
              icon: "sort-descending",
              label: t("common:sortCompletedTasksDown"),
              onPress: sortCompletedTasksDown,
            },
          ]
        : []),
      ...(completedTaskModuleCount > 0
        ? [
            {
              key: "clearCompletedTasks",
              icon: "playlist-remove",
              label: t("common:clearCompletedTasks"),
              onPress: () => setClearCompletedTasksModalVisible(true),
            },
          ]
        : []),
      {
        key: "pin",
        icon: value.pinnedAt ? "pin-off-outline" : "pin-outline",
        label: value.pinnedAt ? t("common:removePin") : t("common:addPin"),
        onPress: changePin,
      },
      ...(canExportVCard(value)
        ? [
            {
              key: "exportVCard",
              icon: "card-account-details-outline",
              label: t("common:exportVCard"),
              onPress: () => {
                void exportVCard(value);
              },
            },
          ]
        : []),
      {
        key: "history",
        icon: "history",
        label: t("common:editHistory"),
        onPress: () => setHistoryModalVisible(true),
      },
      ...(value.modules.length > 0
        ? [
            {
              key: "clearModules",
              icon: "delete-sweep-outline",
              label: t("common:clearModules"),
              onPress: () => setClearModulesModalVisible(true),
            },
          ]
        : []),
      {
        key: "delete",
        icon: "trash-can-outline",
        label: t("common:delete"),
        onPress: () => setDeleteModalVisible(true),
        withDivider: false,
      },
    ],
    [
      clearCompletedTasks,
      completedTaskModuleCount,
      openModuleReorderScreen,
      sortCompletedTasksDown,
      t,
      taskModuleCount,
      value,
      value.modules.length,
      value.pinnedAt,
      value.tags?.length,
    ],
  );

  const { visibleEditActions, editOverflowItems } = React.useMemo(() => {
    const availableWidth = Math.max(
      0,
      actionChipViewportWidth - actionChipHorizontalPadding,
    );
    const moreWidth = actionChipWidths[moreActionKey];
    const allWidthsKnown =
      availableWidth > 0 &&
      Boolean(moreWidth) &&
      editToolbarActions.every((action) =>
        Boolean(actionChipWidths[action.key]),
      );

    if (!allWidthsKnown) {
      const fallbackVisibleActions = editToolbarActions.slice(0, 3);
      return {
        visibleEditActions: fallbackVisibleActions,
        editOverflowItems: editToolbarActions.slice(
          fallbackVisibleActions.length,
        ),
      };
    }

    const getActionsWidth = (actions: EditToolbarAction[]) =>
      actions.reduce((sum, action) => sum + actionChipWidths[action.key], 0) +
      Math.max(0, actions.length - 1) * editSectionSpacing;

    if (getActionsWidth(editToolbarActions) <= availableWidth) {
      return {
        visibleEditActions: editToolbarActions,
        editOverflowItems: [],
      };
    }

    const visibleActions: EditToolbarAction[] = [];
    for (const action of editToolbarActions) {
      const nextVisibleActions = [...visibleActions, action];
      const totalWithMore =
        getActionsWidth(nextVisibleActions) + moreWidth + editSectionSpacing;

      if (totalWithMore > availableWidth) break;
      visibleActions.push(action);
    }

    return {
      visibleEditActions: visibleActions,
      editOverflowItems: editToolbarActions.slice(visibleActions.length),
    };
  }, [actionChipViewportWidth, actionChipWidths, editToolbarActions]);

  const actionChipStyle = ACTION_CHIP_STYLE;
  const actionChipTextStyle = ACTION_CHIP_TEXT_STYLE;

  const openOverflowMenu = () => {
    if (Platform.OS !== "web") {
      setOverflowMenuVisible(true);
      return;
    }

    moreChipRef.current?.measureInWindow?.((x, y, width, height) => {
      setOverflowMenuAnchor({ x, y, width, height });
      setOverflowMenuVisible(true);
    });
  };

  const renderActionChip = (
    action: EditToolbarAction,
    options?: { measureOnly?: boolean },
  ) => {
    const isPrimaryAction = action.key === "addModule";

    return (
      <AppChip
        key={action.key}
        {...({ dataSet: { kbdSkip: "1" } } as any)}
        compact
        disabled={action.disabled}
        icon={
          isPrimaryAction
            ? ({ size }) => <AppIcon name="plus" size={size} color="white" />
            : (action.chipIcon ?? action.icon)
        }
        onLayout={(event) => {
          if (options?.measureOnly) {
            recordActionChipWidth(action.key, event.nativeEvent.layout.width);
          }
        }}
        onPress={action.onPress}
        style={[
          actionChipStyle,
          isPrimaryAction ? { backgroundColor: theme.colors.primary } : null,
        ]}
        textStyle={[
          actionChipTextStyle,
          isPrimaryAction ? { color: "white", fontWeight: "700" } : null,
        ]}
      >
        {action.label}
      </AppChip>
    );
  };

  const renderEditActionChips = () => (
    <View
      onLayout={(event) => {
        setActionChipViewportWidth(event.nativeEvent.layout.width);
      }}
      style={{
        flexGrow: 0,
        width: "100%",
        paddingTop: 0,
        paddingBottom: 0,
        overflow: "hidden",
      }}
    >
      <View
        pointerEvents="none"
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          opacity: 0,
          flexDirection: "row",
          alignItems: "center",
          gap: editSectionSpacing,
          zIndex: -1,
        }}
      >
        {editToolbarActions.map((action) =>
          renderActionChip(action, { measureOnly: true }),
        )}
        <AppChip
          {...({ dataSet: { kbdSkip: "1" } } as any)}
          compact
          icon="dots-horizontal"
          onLayout={(event) => {
            recordActionChipWidth(
              moreActionKey,
              event.nativeEvent.layout.width,
            );
          }}
          style={actionChipStyle}
          textStyle={actionChipTextStyle}
        >
          {t("common:more")}
        </AppChip>
      </View>
      <View
        {...({ dataSet: { kbdSkip: "1" } } as any)}
        style={{
          alignItems: "center",
          flexDirection: "row",
          gap: editSectionSpacing,
          justifyContent: "flex-start",
          minHeight: 30,
        }}
      >
        {visibleEditActions.map((action) => renderActionChip(action))}
        {editOverflowItems.length > 0 ? (
          <View ref={moreChipRef} collapsable={false}>
            <AppChip
              {...({ dataSet: { kbdSkip: "1" } } as any)}
              compact
              icon="dots-horizontal"
              onPress={openOverflowMenu}
              style={actionChipStyle}
              textStyle={actionChipTextStyle}
            >
              {t("common:more")}
            </AppChip>
          </View>
        ) : null}
      </View>
    </View>
  );

  const renderControlDivider = () => (
    <View
      style={{
        width: StyleSheet.hairlineWidth,
        height: 24,
        alignSelf: "center",
        backgroundColor: darkmode
          ? "rgba(255, 255, 255, 0.1)"
          : "rgba(24, 28, 38, 0.1)",
      }}
    />
  );

  const editControlSurfaceStyle = {
    ...itemSurfaceStyle,
  };
  const editControlContentColor = darkmode
    ? "rgba(255, 255, 255, 0.82)"
    : "rgba(24, 28, 38, 0.76)";
  const hasFastAccess =
    fastAccessObject !== null &&
    fastAccessObject.username !== "" &&
    fastAccessObject.password !== "";

  const renderControlSegment = ({
    children,
    disabled,
    flexGrow,
    justifyContent = "center",
    onPress,
    roundedEnd,
    roundedStart,
    tooltip,
  }: {
    children: React.ReactNode;
    disabled?: boolean;
    flexGrow?: number;
    justifyContent?: "center" | "flex-start";
    onPress: () => void;
    roundedEnd?: boolean;
    roundedStart?: boolean;
    tooltip: string;
  }) => {
    const pressable = (
      <AnimatedPressable
        disabled={disabled}
        style={{
          flex: 1,
          width: "100%",
          height: 40,
          minHeight: 40,
          padding: 0,
          display: "flex",
          justifyContent,
          alignItems: "center",
          backgroundColor: "transparent",
          borderTopLeftRadius: roundedStart ? 12 : 0,
          borderBottomLeftRadius: roundedStart ? 12 : 0,
          borderTopRightRadius: roundedEnd ? 12 : 0,
          borderBottomRightRadius: roundedEnd ? 12 : 0,
          overflow: "hidden",
        }}
        onPress={onPress}
      >
        {children}
      </AnimatedPressable>
    );

    return (
      <View
        style={{
          width: flexGrow ? undefined : 40,
          flexBasis: flexGrow ? 100 : undefined,
          flexGrow: flexGrow ?? 0,
          flexShrink: flexGrow ? 1 : 0,
          overflow: "hidden",
          justifyContent: "center",
          alignSelf: "stretch",
          height: "100%",
        }}
      >
        {Platform.OS === "web" ? (
          <AppTooltip title={tooltip}>{pressable}</AppTooltip>
        ) : (
          pressable
        )}
      </View>
    );
  };

  const renderEditControlGroup = () => (
    <View
      style={{
        height: 40,
        flexBasis: 220,
        flexGrow: 1,
        flexShrink: 1,
        flexDirection: "row",
        alignItems: "stretch",
        borderRadius: 12,
        margin: 0,
        overflow: "hidden",
        minWidth: 0,
        ...editControlSurfaceStyle,
        borderWidth: StyleSheet.hairlineWidth,
      }}
    >
      {renderControlSegment({
        disabled: !canUndo,
        onPress: undo,
        roundedStart: true,
        tooltip: t("common:undo"),
        children: (
          <AppIcon
            name="undo-variant"
            color={
              canUndo ? editControlContentColor : theme.colors.onSurfaceDisabled
            }
            size={20}
          />
        ),
      })}
      {renderControlDivider()}
      {renderControlSegment({
        disabled: !canRedo,
        onPress: redo,
        tooltip: t("common:redo"),
        children: (
          <AppIcon
            name="redo-variant"
            color={
              canRedo ? editControlContentColor : theme.colors.onSurfaceDisabled
            }
            size={20}
          />
        ),
      })}
      {renderControlDivider()}
      {renderControlSegment({
        onPress: () => changeFav(!value.fav),
        tooltip: value.fav
          ? t("common:removeFavorite")
          : t("common:addFavorite"),
        children: (
          <Icon
            source={favIcon}
            color={value.fav ? theme.colors.primary : editControlContentColor}
            size={20}
          />
        ),
      })}
      {renderControlDivider()}
      {renderControlSegment({
        flexGrow: 5,
        justifyContent: "center",
        onPress: () => {
          setFolderModalVisible(true);
        },
        roundedEnd: true,
        tooltip: t("common:moveToFolder"),
        children: (
          <View
            style={{
              display: "flex",
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "center",
              gap: 4,
              minWidth: 0,
              width: "100%",
            }}
          >
            <AppIcon
              name={
                currentFolder
                  ? getFolderIcon(currentFolder)
                  : DEFAULT_FOLDER_ICON
              }
              size={20}
              color={
                currentFolder
                  ? (getFolderColor(currentFolder) ?? theme.colors.primary)
                  : editControlContentColor
              }
            />
            <Text
              numberOfLines={1}
              ellipsizeMode="tail"
              style={{
                color: editControlContentColor,
                userSelect: "none",
                flexShrink: 1,
              }}
            >
              {currentFolder === null ||
              currentFolder.name === "" ||
              currentFolder === undefined
                ? t("common:none")
                : currentFolder.name}
            </Text>
          </View>
        ),
      })}
    </View>
  );

  const webEditListFadeMaskStyle =
    Platform.OS === "web"
      ? ({
          WebkitMaskImage: `linear-gradient(to bottom, transparent ${editListTopFadeStart}px, transparent ${editListTopFadeSolidEnd}px, black ${editListTopFadeEnd}px, black 100%)`,
          maskImage: `linear-gradient(to bottom, transparent ${editListTopFadeStart}px, transparent ${editListTopFadeSolidEnd}px, black ${editListTopFadeEnd}px, black 100%)`,
        } as any)
      : null;
  const nativeEditListFadeColors: readonly [
    ColorValue,
    ColorValue,
    ColorValue,
  ] = darkmode
    ? [theme.colors.background, theme.colors.background, "rgba(26, 26, 26, 0)"]
    : ["rgb(248, 248, 248)", "rgb(248, 248, 248)", "rgba(248, 248, 248, 0)"];

  const modulesList = (
    <PerfProfiler id="EditScreen.ModulesList">
      <ModulesList
        value={value}
        deleteModule={requestDeleteModule}
        changeModule={changeModule}
        addModule={addModule}
        fastAccess={fastAccessObject}
        navigation={navigation}
        topPadding={editControlOverlayHeight}
        bottomPadding={width > 600 ? 12 : 96}
        footerBottomPadding={8}
        moduleAutoFocus={moduleAutoFocus}
        footer={
          <MetaInformationModule
            lastUpdated={value.lastUpdated}
            created={value.created}
          />
        }
        stickyFooter={
          width > 600 || !canUndo ? undefined : (
            <View
              style={{
                paddingHorizontal: 0,
                paddingRight: editSectionSpacing,
                paddingBottom: editSectionSpacing,
                width: "100%",
              }}
            >
              <Button
                icon="content-save"
                onPress={saveValue}
                disabled={value.title === ""}
                style={{
                  boxShadow: theme.colors?.shadow,
                }}
              />
            </View>
          )
        }
      />
    </PerfProfiler>
  );

  const renderFadedModulesList = () => {
    if (Platform.OS === "web") {
      return (
        <View
          style={[
            {
              flex: 1,
              width: "100%",
            },
            webEditListFadeMaskStyle,
          ]}
        >
          {modulesList}
        </View>
      );
    }

    return (
      <View
        style={{
          flex: 1,
          width: "100%",
          position: "relative",
        }}
      >
        {modulesList}
        <LinearGradient
          pointerEvents="none"
          colors={nativeEditListFadeColors}
          locations={[0, editListTopFadeSolidLocation, 1]}
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: editListTopFadeEnd,
          }}
        />
      </View>
    );
  };

  return (
    <AnimatedContainer style={globalStyles.container}>
      <FocusAwareStatusBar
        animated={true}
        style={darkmode ? "light" : "dark"}
        translucent={true}
      />
      <Header
        marginBottom={0}
        leftContentDraggable={isFocused}
        onPress={() => {
          if (canUndo) {
            setDiscardChangesVisible(true);
          } else {
            goBack();
          }
        }}
        leftNode={
          <TitleModule
            value={value}
            changeTitle={changeTitle}
            initialTitle={routeSearchstring ?? null}
            onFocus={handleTitleFocus}
            onBlur={handleTitleBlur}
          />
        }
      />
      <WebsitePresetSuggestions
        presets={websiteSuggestions}
        onSelect={selectWebsitePreset}
        onDismiss={() => setPresetsDismissed(true)}
      />
      <View style={[styles.editListWrap, screenContentStyle]}>
        {renderEditActionChips()}
        {renderFadedModulesList()}
        <View
          {...({ dataSet: { kbdSkip: "1" } } as any)}
          pointerEvents="box-none"
          style={[styles.editControlsOverlay, { top: editActionChipsHeight }]}
        >
          <View
            style={{
              width: "100%",
              paddingTop: 0,
              paddingBottom: 0,
              paddingLeft: editSectionSpacing,
              paddingRight: editSectionSpacing,
              display: "flex",
              flexDirection: "row",
              alignItems: "center",
              gap: editSectionSpacing,
            }}
          >
            {width > 600 && (
              <View style={{}}>
                <Button
                  icon="content-save"
                  onPress={saveValue}
                  disabled={!canUndo || value.title === ""}
                  style={{
                    boxShadow: theme.colors?.shadow,
                  }}
                />
              </View>
            )}
            {renderEditControlGroup()}
            {hasFastAccess ? (
              <AppTooltip title={t("common:fastAccess")}>
                <View style={{ flexShrink: 0 }}>
                  <SquaredContainerButton onPress={openFastAccessFeature}>
                    <AppIcon
                      name={"tooltip-account"}
                      color={theme.colors.primary}
                      size={20}
                    />
                  </SquaredContainerButton>
                </View>
              </AppTooltip>
            ) : null}
          </View>
        </View>
      </View>
      <AdaptiveMenu
        visible={overflowMenuVisible}
        setVisible={setOverflowMenuVisible}
        positionY={
          overflowMenuAnchor
            ? overflowMenuAnchor.y + overflowMenuAnchor.height
            : Constants.statusBarHeight + (width > 600 ? 126 : 120)
        }
        positionX={overflowMenuAnchor?.x}
        anchorRect={overflowMenuAnchor}
        items={editOverflowItems}
      />
      <AddModuleModal
        addModule={addModule}
        visible={addModuleModalVisible}
        setVisible={setAddModuleModalVisible}
      />
      <FolderSelectModal
        visible={folderModalVisible}
        setVisible={setFolderModalVisible}
        folders={vault.folders ?? []}
        selectedFolder={currentFolder}
        onSelectFolder={changeSelectedFolder}
      />
      <DiscardChangesModal
        visible={discardChangesVisible}
        setVisible={setDiscardChangesVisible}
        onDiscard={goBack}
      />
      <DeleteModal
        visible={deleteModalVisible}
        setVisible={setDeleteModalVisible}
        onDelete={() => {
          deleteValue(value.id);
        }}
      />
      <DeleteModuleModal
        visible={deleteModuleModalVisible}
        setVisible={(visible) => {
          setDeleteModuleModalVisible(visible);
          if (!visible) setPendingModuleDeleteId(null);
        }}
        onDelete={confirmDeleteModule}
      />
      <ClearModulesModal
        visible={clearModulesModalVisible}
        setVisible={setClearModulesModalVisible}
        onClear={clearModules}
      />
      <ClearCompletedTasksModal
        visible={clearCompletedTasksModalVisible}
        setVisible={setClearCompletedTasksModalVisible}
        onClear={clearCompletedTasks}
      />
      <EditHistoryModal
        visible={historyModalVisible}
        setVisible={setHistoryModalVisible}
        entries={sessionLog}
      />
      <EntryTagsModal
        visible={tagsModalVisible}
        setVisible={setTagsModalVisible}
        tags={value.tags ?? []}
        suggestions={tagSuggestions}
        onChangeTags={changeTags}
      />
    </AnimatedContainer>
  );
};

export default EditScreen;
