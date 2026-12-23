import React from "react";
import { Platform, View, useWindowDimensions } from "react-native";
import { Text } from "react-native-paper";
import { BottomSheetModalProvider } from "@gorhom/bottom-sheet";
import type { NavigationContainerRefWithCurrent } from "@react-navigation/native";
import { useTranslation } from "react-i18next";

import AdaptiveMenu, {
  AdaptiveMenuItem,
} from "../../shared/components/menus/AdaptiveMenu";
import type { MenuAnchorRect } from "../../shared/components/menus/Menu";
import AccountAvatar from "../../features/account/AccountAvatar";
import { useAccountInfo } from "../../features/account/useAccountInfo";
import { useAuth } from "../providers/AuthProvider";
import { useTheme } from "../providers/ThemeProvider";
import {
  ProfileMenuAnchor,
  subscribeOpenProfileMenu,
  unsubscribeOpenProfileMenu,
} from "../../infrastructure/events/profileMenuBus";
import type { AppTabsParamList } from "./model/types";

type Props = {
  navigationRef: NavigationContainerRefWithCurrent<AppTabsParamList>;
};

const PROVIDER_LABEL: Record<string, string> = {
  dropbox: "Dropbox",
  googleDrive: "Google Drive",
  clavispassHub: "ClavisPass Hub",
};

/** Account menu of the avatar tab: settings and locking the vault. */
function ProfileMenu({ navigationRef }: Props) {
  const { t } = useTranslation();
  const { theme } = useTheme();
  const auth = useAuth();
  const { provider, info } = useAccountInfo();
  const { width, height } = useWindowDimensions();
  const [visible, setVisible] = React.useState(false);
  const [anchor, setAnchor] = React.useState<ProfileMenuAnchor | null>(null);

  React.useEffect(() => {
    const open = (nextAnchor?: ProfileMenuAnchor | null) => {
      setAnchor(nextAnchor ?? null);
      setVisible(true);
    };
    subscribeOpenProfileMenu(open);
    return () => unsubscribeOpenProfileMenu(open);
  }, []);

  const items: AdaptiveMenuItem[] = [
    {
      key: "settings",
      label: t("bar:Settings"),
      icon: "cog-outline",
      onPress: () => {
        if (!navigationRef.isReady()) return;
        navigationRef.navigate("SettingsStack", { screen: "Settings" });
      },
    },
    {
      key: "lock",
      label: t("bar:LockVault"),
      icon: "lock-outline",
      onPress: () => auth.logout(),
    },
  ];

  const providerLabel =
    PROVIDER_LABEL[provider] ?? t("tools:accountNotConnected");
  const anchorRect: MenuAnchorRect | null = anchor;

  const topContent = (
    <View
      style={{
        flexDirection: "row",
        alignItems: "center",
        gap: 8,
        padding: 8,
        minHeight: 56,
      }}
    >
      <AccountAvatar size={40} />
      <View style={{ flex: 1, minWidth: 0 }}>
        <Text variant="titleSmall" numberOfLines={1}>
          {info?.username ?? providerLabel}
        </Text>
        {info?.username ? (
          <Text
            variant="bodySmall"
            numberOfLines={1}
            style={{ color: theme.colors.onSurfaceVariant }}
          >
            {providerLabel}
          </Text>
        ) : null}
      </View>
    </View>
  );

  // Without a measured anchor (bottom bar) the web popover opens in the bottom right.
  const positionY = anchor ? anchor.y : Math.max(0, height - 188);
  const positionX = anchor ? anchor.x + anchor.width : Math.max(0, width - 208);

  return (
    <BottomSheetModalProvider>
      <AdaptiveMenu
        visible={visible}
        setVisible={setVisible}
        positionY={positionY}
        positionX={Platform.OS === "web" ? positionX : undefined}
        anchorRect={anchorRect}
        items={items}
        topContent={topContent}
      />
    </BottomSheetModalProvider>
  );
}

export default ProfileMenu;
