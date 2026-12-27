import React, { useEffect, useRef, useState } from "react";
import { glassLayerOpacity } from "./src/shared/ui/glassAppearance";
import "react-native-gesture-handler";
import {
  useFonts,
  LexendExa_400Regular,
  LexendExa_700Bold,
} from "@expo-google-fonts/lexend-exa";
import { AuthProvider } from "./src/app/providers/AuthProvider";
import { View } from "react-native";
import CustomTitlebar from "./src/shared/components/CustomTitlebar";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import GlobalShortcuts from "./src/shared/components/shortcuts/GlobalShortcuts";
import KeyboardManager from "./src/shared/keyboard/KeyboardManager";
import { ThemeProvider } from "./src/app/providers/ThemeProvider";
import { CloudProvider } from "./src/app/providers/CloudProvider";
import { OnlineProvider } from "./src/app/providers/OnlineProvider";
import FastAccessScreen from "./src/screens/FastAccessScreen";
import { DevModeProvider } from "./src/app/providers/DevModeProvider";
import { AutocompleteDropdownContextProvider } from "react-native-autocomplete-dropdown";
import { logger } from "./src/infrastructure/logging/logger";
import GlobalErrorSnackbar from "./src/shared/components/GlobalErrorSnackbar";
import { SettingsProvider } from "./src/app/providers/SettingsProvider";
import I18nBridge from "./src/shared/components/I18nBridge";
import DropdownLayer from "./src/shared/components/web/DropdownLayer";
import NavigationContainer from "./src/app/navigation/NavigationContainer";
import { VaultProvider } from "./src/app/providers/VaultProvider";
import { ContentProtectionProvider } from "./src/app/providers/ContentProtectionProvider";
import GlobalClipboardSnackbar from "./src/shared/components/GlobalClipboardSnackbar";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { getAppScheme } from "./src/shared/utils/appScheme";
import MobileFastAccessOverlay from "./src/features/fastaccess/components/MobileFastAccessOverlay";
import FastAccessSessionBridge from "./src/features/fastaccess/components/FastAccessSessionBridge";
import BrowserBridgeSessionSync from "./src/features/browserBridge/components/BrowserBridgeSessionSync";
import BrowserBridgeWriteSync from "./src/features/browserBridge/components/BrowserBridgeWriteSync";
import BrowserBridgePairingPrompt from "./src/features/browserBridge/components/BrowserBridgePairingPrompt";
import ExpiryNotificationScheduler from "./src/features/vault/components/ExpiryNotificationScheduler";
import { useTheme } from "./src/app/providers/ThemeProvider";
import ClipboardLifecycleCleanup from "./src/shared/components/ClipboardLifecycleCleanup";
import VaultFileOpenHandler from "./src/shared/components/VaultFileOpenHandler";
import AmbientBackground from "./src/shared/components/AmbientBackground";
import {
  detectTauriEnvironment,
  useIsTauriEnvironment,
} from "./src/infrastructure/platform/isTauri";
import StartupScreen, {
  applyStartupDocumentBackground,
} from "./src/shared/components/StartupScreen";
import { useSetting } from "./src/app/providers/SettingsProvider";
import { resolveWindowCornerRadius } from "./src/infrastructure/platform/windowCorners";
import { isDemoDistribution } from "./src/shared/utils/distribution";
import { useAuth } from "./src/app/providers/AuthProvider";
import { useVault } from "./src/app/providers/VaultProvider";
import {
  createDemoVault,
  DEMO_MASTER_PASSWORD,
} from "./src/features/demo/demoVault";
import showMainWindow from "./src/infrastructure/platform/showMainWindow";

applyStartupDocumentBackground();

function withAlpha(color: string, alpha: number) {
  const hex = color.trim().replace("#", "");

  if (hex.length === 6) {
    const r = parseInt(hex.slice(0, 2), 16);
    const g = parseInt(hex.slice(2, 4), 16);
    const b = parseInt(hex.slice(4, 6), 16);
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
  }

  return color;
}

export function AppWithNavigation() {
  useEffect(() => {
    void (async () => {
      if (!(await detectTauriEnvironment())) {
        return;
      }

      const { register } = await import("@tauri-apps/plugin-deep-link");
      await register(getAppScheme());
    })();
  }, []);

  useEffect(() => {
    let cleanup: Promise<() => void> | null = null;
    void (async () => {
      if (!(await detectTauriEnvironment())) {
        return;
      }

      const { onOpenUrl } = await import("@tauri-apps/plugin-deep-link");
      cleanup = onOpenUrl((event) => {
        logger.info("Deep link received:", event);
        void (async () => {
          try {
            const { invoke } = await import("@tauri-apps/api/core");
            await invoke("focus_main_window");
          } catch (focusError) {
            logger.warn(
              "Failed to focus main window from deep link:",
              focusError,
            );
          }
        })();
        try {
          const url = new URL(event as any);
          const code = url.searchParams.get("code");
          if (code) {
            logger.info("Received code:", code);
          }
        } catch (err) {
          logger.error("Fehler beim Parsen der URL:", err);
        }
      });
    })();
    return () => {
      cleanup?.then((off) => off());
    };
  }, []);

  return (
    <SafeAreaProvider>
      <GestureHandlerRootView
        style={{ flex: 1, backgroundColor: "transparent" }}
      >
        <AutocompleteDropdownContextProvider>
          <SettingsProvider>
            <ContentProtectionProvider defaultEnabled={true}>
              <CloudProvider>
                <VaultProvider>
                  <ThemeProvider>
                    <AppShell />
                  </ThemeProvider>
                </VaultProvider>
              </CloudProvider>
            </ContentProtectionProvider>
          </SettingsProvider>
        </AutocompleteDropdownContextProvider>
      </GestureHandlerRootView>
    </SafeAreaProvider>
  );
}

const getCurrentWindowSafe = async () => {
  if (!(await detectTauriEnvironment())) {
    return null;
  }
  const { getCurrentWindow } = await import("@tauri-apps/api/window");
  const win = getCurrentWindow();
  const label = await win.label;
  return { label };
};

export default function App() {
  const [fontsLoaded, fontError] = useFonts({
    LexendExa_400Regular,
    LexendExa_700Bold,
  });
  const [fontLoadTimedOut, setFontLoadTimedOut] = useState(false);
  const [view, setView] = useState<"main" | "popup" | null>(null);
  const reportedFontFallback = useRef(false);

  useEffect(() => {
    if (fontsLoaded || fontError) {
      return;
    }

    const timeout = setTimeout(() => {
      setFontLoadTimedOut(true);
    }, 2500);

    return () => clearTimeout(timeout);
  }, [fontError, fontsLoaded]);

  useEffect(() => {
    if (
      (fontError || fontLoadTimedOut) &&
      !fontsLoaded &&
      !reportedFontFallback.current
    ) {
      reportedFontFallback.current = true;
      logger.warn(
        "Fonts could not be confirmed during startup; rendering with fallback fonts.",
        fontError,
      );
    }
  }, [fontError, fontLoadTimedOut, fontsLoaded]);

  useEffect(() => {
    let cancelled = false;
    const fallback = setTimeout(() => {
      if (!cancelled) {
        logger.warn(
          "Tauri window detection timed out; falling back to main view.",
        );
        setView((current) => current ?? "main");
      }
    }, 3000);

    const detectWindow = async () => {
      if (!(await detectTauriEnvironment())) {
        if (!cancelled) {
          clearTimeout(fallback);
          setView("main");
        }
        return;
      }

      try {
        const windowInfo = await getCurrentWindowSafe();
        if (!windowInfo) {
          if (!cancelled) {
            clearTimeout(fallback);
            setView("main");
          }
          return;
        }
        const { label } = windowInfo;
        if (!cancelled) {
          clearTimeout(fallback);
          setView(label === "popup" ? "popup" : "main");
        }
      } catch (e) {
        logger.warn("Fehler beim Lesen des Fensters:", e);
        if (!cancelled) {
          clearTimeout(fallback);
          setView("main");
        }
      }
    };

    detectWindow();

    return () => {
      cancelled = true;
      clearTimeout(fallback);
    };
  }, []);

  const canRenderWithFonts = fontsLoaded || fontError || fontLoadTimedOut;

  if (!canRenderWithFonts || view === null) return <StartupScreen />;

  if (view === "popup") {
    return (
      <SafeAreaProvider>
        <GestureHandlerRootView
          style={{ flex: 1, backgroundColor: "transparent" }}
        >
          <SettingsProvider>
            <ThemeProvider>
              <I18nBridge />
              <FastAccessScreen />
            </ThemeProvider>
          </SettingsProvider>
        </GestureHandlerRootView>
      </SafeAreaProvider>
    );
  }

  return <AppWithNavigation />;
}

function AppShell() {
  const { theme, darkmode, glassAppearance } = useTheme();
  const isTauri = useIsTauriEnvironment();
  const { value: windowCornerStyle } = useSetting("WINDOW_CORNER_STYLE");
  const windowCornerRadius = isTauri
    ? resolveWindowCornerRadius(windowCornerStyle)
    : 0;
  const shellBackgroundColor = isTauri
    ? withAlpha(
        darkmode ? theme.colors.background : "#FAFCFF",
        glassLayerOpacity(darkmode ? 0.54 : 0.78, glassAppearance.transparency),
      )
    : theme.colors.background;

  return (
    <>
      <MainWindowReadySignal />
      <DropdownLayer />
      <I18nBridge />
      <OnlineProvider>
        <AuthProvider>
          <ClipboardLifecycleCleanup />
          <FastAccessSessionBridge />
          <DemoBootstrap />
          <BrowserBridgeSessionSync />
          <BrowserBridgeWriteSync />
          <ExpiryNotificationScheduler />
          <DevModeProvider>
            <GlobalErrorSnackbar />
            <GlobalClipboardSnackbar />
            <VaultFileOpenHandler />
            <MobileFastAccessOverlay />
            <View style={{ flex: 1, backgroundColor: "transparent" }}>
              <View
                style={{
                  borderRadius: windowCornerRadius,
                  backgroundColor: shellBackgroundColor,
                  overflow: "hidden",
                  flex: 1,
                }}
              >
                <GlobalShortcuts />
                <KeyboardManager />
                <CustomTitlebar />
                <AmbientBackground />
                <NavigationContainer />
                <BrowserBridgePairingPrompt />
              </View>
            </View>
          </DevModeProvider>
        </AuthProvider>
      </OnlineProvider>
    </>
  );
}

function MainWindowReadySignal() {
  const reportedRef = useRef(false);

  useEffect(() => {
    if (reportedRef.current) return;
    reportedRef.current = true;

    void showMainWindow().catch((error) => {
      logger.warn("Failed to show main window after startup:", error);
    });
  }, []);

  return null;
}

function DemoBootstrap() {
  const auth = useAuth();
  const vault = useVault();
  const initializedRef = useRef(false);

  useEffect(() => {
    if (!isDemoDistribution() || initializedRef.current) {
      return;
    }

    initializedRef.current = true;
    vault.unlockWithDecryptedVault(createDemoVault());
    auth.login(DEMO_MASTER_PASSWORD);
  }, [auth, vault]);

  return null;
}
