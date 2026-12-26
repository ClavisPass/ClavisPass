import React from "react";
import { ScrollView, View, useWindowDimensions } from "react-native";

import AnimatedContainer from "../../../shared/components/container/AnimatedContainer";
import FocusAwareStatusBar from "../../../shared/components/FocusAwareStatusBar";
import Header from "../../../shared/components/Header";
import SettingsItem from "../../settings/components/SettingsItem";
import { getScreenContentStyle } from "../../../shared/ui/glass";
import { useTheme } from "../../../app/providers/ThemeProvider";

export type OverviewEntry<K extends string> = {
  key: K;
  icon: string;
  title: string;
  description: string;
};

type Props<K extends string> = {
  title: string;
  entries: OverviewEntry<K>[];
  onOpen: (key: K) => void;
};

/** Top level overview screen: a header and one tappable card per entry. */
function OverviewList<K extends string>({ title, entries, onOpen }: Props<K>) {
  const { theme, darkmode } = useTheme();
  const { width } = useWindowDimensions();

  return (
    <AnimatedContainer>
      <FocusAwareStatusBar
        animated
        style={darkmode ? "light" : "dark"}
        translucent
      />
      <Header title={title} />
      <View
        style={{
          flex: 1,
          width: "100%",
          minHeight: 0,
          ...getScreenContentStyle(theme),
        }}
      >
        <ScrollView
          contentContainerStyle={{
            // SettingsItem hat marginVertical 4; der erste Eintrag soll
            // genau 8px unter dem Header starten (Container-Padding).
            marginTop: -4,
            paddingBottom: 16,
            paddingRight: 8,
            maxWidth: width > 900 ? 720 : undefined,
          }}
        >
          {entries.map((entry) => (
            <SettingsItem
              key={entry.key}
              leadingIcon={entry.icon}
              subtitle={entry.description}
              rightIcon="chevron-right"
              onPress={() => onOpen(entry.key)}
            >
              {entry.title}
            </SettingsItem>
          ))}
        </ScrollView>
      </View>
    </AnimatedContainer>
  );
}

export default OverviewList;
