import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Platform, useWindowDimensions } from "react-native";
import { Feather } from "@expo/vector-icons";

import HomeStack from "./stacks/HomeStack";
import WalletStack from "./stacks/WalletStack";
import SecurityStack from "./stacks/SecurityStack";
import ToolsStack from "./stacks/ToolsStack";
import SettingsStack from "./stacks/SettingsStack";

import CustomBottomTabBar from "./CustomBottomTab";
import LeftSideTabBar from "./LeftSideBar";
import AccountAvatar from "../../features/account/AccountAvatar";
import { AppTabsParamList } from "./model/types";

const Tab = createBottomTabNavigator<AppTabsParamList>();

export default function TabNavigator() {
  const { width } = useWindowDimensions();

  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        animation: "fade",
        freezeOnBlur: false,
        lazy: Platform.OS === "web",
        sceneStyle:
          width > 600
            ? { marginLeft: 88, backgroundColor: "transparent" }
            : { backgroundColor: "transparent" },
      }}
      tabBar={(props) =>
        width > 600 ? (
          <LeftSideTabBar {...props} />
        ) : (
          <CustomBottomTabBar {...props} />
        )
      }
      initialRouteName="HomeStack"
      detachInactiveScreens={false}
    >
      <Tab.Screen
        name="HomeStack"
        component={HomeStack}
        options={{
          tabBarLabel: "Home",
          title: "Home",
          tabBarIcon: ({ color, size }) => (
            <Feather name="home" size={size} color={color} />
          ),
        }}
      />

      <Tab.Screen
        name="WalletStack"
        component={WalletStack}
        options={{
          tabBarLabel: "Wallet",
          title: "Wallet",
          tabBarIcon: ({ color, size }) => (
            <Feather name="credit-card" size={size} color={color} />
          ),
        }}
      />

      <Tab.Screen
        name="SecurityStack"
        component={SecurityStack}
        options={{
          tabBarLabel: "Security",
          title: "Security",
          tabBarIcon: ({ color, size }) => (
            <Feather name="shield" size={size} color={color} />
          ),
        }}
      />

      <Tab.Screen
        name="ToolsStack"
        component={ToolsStack}
        options={{
          tabBarLabel: "Tools",
          title: "Tools",
          tabBarIcon: ({ color, size }) => (
            <Feather name="tool" size={size} color={color} />
          ),
        }}
      />

      {/* Avatar tab: a tap opens the account menu (settings, lock vault). */}
      <Tab.Screen
        name="SettingsStack"
        component={SettingsStack}
        options={{
          tabBarLabel: "Account",
          title: "Account",
          tabBarIcon: ({ focused, color, size }) => (
            <AccountAvatar size={size + 2} focused={focused} color={color} />
          ),
        }}
      />
    </Tab.Navigator>
  );
}
