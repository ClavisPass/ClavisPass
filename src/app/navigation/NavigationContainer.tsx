import React from "react";
import { BackHandler, Platform } from "react-native";
import {
  CommonActions,
  NavigationContainer as ReactNavigationContainer,
  useNavigationContainerRef,
  type NavigationState,
  type PartialState,
  type Route,
} from "@react-navigation/native";
import LoginStack from "./stacks/LoginStack";
import ProtectedRoute from "../auth/ProtectedRoute";
import TabNavigator from "./TabNavigator";
import UpdateManager from "../../shared/components/UpdateManager";
import { useTheme } from "../providers/ThemeProvider";
import TrayMenuBridge from "../../shared/components/TrayMenuBridge";
import type { AppTabsParamList } from "./model/types";
import {
  subscribeOpenAddValueRequest,
  unsubscribeOpenAddValueRequest,
} from "../../infrastructure/events/openAddValueBus";

import ProfileMenu from "./ProfileMenu";
import { findStackBackTarget } from "./backNavigation";

const titlebarContentDragRoutes = new Set([
  "HomeStack",
  "Home",
  "Edit",
  "Reorder",
  "ModuleReorder",
  "SettingsStack",
  "Settings",
]);

function getFocusedRouteName(
  state?: NavigationState | PartialState<NavigationState>,
): string | undefined {
  if (!state || !state.routes.length) return undefined;

  const route = state.routes[
    state.index ?? state.routes.length - 1
  ] as Route<string> & {
    state?: NavigationState | PartialState<NavigationState>;
  };

  return getFocusedRouteName(route.state) ?? route.name;
}

function NavigationnContainer() {
  const {
    navigationTheme,
    setTitlebarCenterGap,
    setTitlebarOverlayDragEnabled,
  } = useTheme();
  const navigationRef = useNavigationContainerRef<AppTabsParamList>();

  const syncTitlebarState = React.useCallback(() => {
    if (!navigationRef.isReady()) return;

    const routeName = getFocusedRouteName(navigationRef.getRootState());
    setTitlebarCenterGap(0);
    setTitlebarOverlayDragEnabled(
      !titlebarContentDragRoutes.has(routeName ?? ""),
    );
  }, [
    navigationRef,
    setTitlebarCenterGap,
    setTitlebarOverlayDragEnabled,
  ]);

  React.useEffect(() => {
    const openAddValue = () => {
      if (!navigationRef.isReady()) return;

      navigationRef.navigate("HomeStack", {
        screen: "Home",
        params: { triggerAdd: Date.now() },
      });
    };

    subscribeOpenAddValueRequest(openAddValue);
    return () => unsubscribeOpenAddValueRequest(openAddValue);
  }, [navigationRef]);

  // Android back: pop the inner stack first, switch tabs only afterwards.
  React.useEffect(() => {
    if (Platform.OS !== "android") return;

    const subscription = BackHandler.addEventListener(
      "hardwareBackPress",
      () => {
        if (!navigationRef.isReady()) return false;

        const target = findStackBackTarget(navigationRef.getRootState() as any);
        if (!target) return false;

        navigationRef.dispatch({
          ...CommonActions.goBack(),
          target: target.stackKey,
        });
        if (target.returnTo) navigationRef.navigate(target.returnTo as never);
        return true;
      },
    );

    return () => subscription.remove();
  }, [navigationRef]);

  return (
    <ReactNavigationContainer
      ref={navigationRef}
      theme={navigationTheme}
      onReady={syncTitlebarState}
      onStateChange={syncTitlebarState}
    >
      <TrayMenuBridge navigationRef={navigationRef} />
      <ProtectedRoute loginScreen={<LoginStack />}>
        <TabNavigator />
        <ProfileMenu navigationRef={navigationRef} />
      </ProtectedRoute>
      <UpdateManager />
    </ReactNavigationContainer>
  );
}

export default NavigationnContainer;
