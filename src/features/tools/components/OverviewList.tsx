import React, { ReactNode, useCallback, useRef, useState } from "react";
import { useScrollToTop } from "@react-navigation/native";
import { ScrollView, View, useWindowDimensions } from "react-native";
import { NestableScrollContainer } from "react-native-draggable-flatlist";

import AnimatedContainer from "../../../shared/components/container/AnimatedContainer";
import FocusAwareStatusBar from "../../../shared/components/FocusAwareStatusBar";
import Header from "../../../shared/components/Header";
import SearchHeader from "../../../shared/components/SearchHeader";
import SettingsItem from "../../settings/components/SettingsItem";
import { getScreenContentStyle } from "../../../shared/ui/glass";
import { useTheme } from "../../../app/providers/ThemeProvider";

export type OverviewEntry<K extends string> = {
  key: K;
  icon: string;
  title: string;
  description: string;
  /** Replaces the chevron, e.g. with action buttons. */
  trailing?: ReactNode;
  /** Icon on the right; `null` hides it. Defaults to a chevron. */
  rightIcon?: string | null;
  /** Overrides `onOpen` for this entry. */
  onPress?: () => void;
};

type Props<K extends string> = {
  title: string;
  entries: OverviewEntry<K>[];
  onOpen: (key: K) => void;
  /** Actions in the header, right aligned. */
  headerRight?: ReactNode;
  /** Shows a search field in the header. */
  search?: {
    value: string;
    onChange: (value: string) => void;
    placeholder: string;
    resetLabel: string;
  };
  /** Use a scroll container that nested draggable lists can live in (native). */
  nestable?: boolean;
  /** Rendered below the entries inside the scroll area. */
  children?: ReactNode;
};

/** Top level overview screen: a header and one tappable card per entry. */
function OverviewList<K extends string>({
  title,
  entries,
  onOpen,
  headerRight,
  search,
  nestable,
  children,
}: Props<K>) {
  const { theme, darkmode } = useTheme();
  const { width } = useWindowDimensions();
  const scrollRef = useRef<any>(null);
  useScrollToTop(
    useRef({
      scrollToTop: () => scrollRef.current?.scrollTo?.({ y: 0, animated: true }),
    }),
  );
  const [dismissSignal, setDismissSignal] = useState(0);
  const dismissSearchIfEmpty = useCallback(() => {
    setDismissSignal((current) => current + 1);
    return false;
  }, []);
  const Scroll: React.ComponentType<any> = nestable
    ? NestableScrollContainer
    : ScrollView;

  return (
    <AnimatedContainer>
      <FocusAwareStatusBar
        animated
        style={darkmode ? "light" : "dark"}
        translucent
      />
      {search ? (
        <SearchHeader
          idPrefix="tools"
          title={title}
          placeholder={search.placeholder}
          value={search.value}
          onChangeText={search.onChange}
          resetLabel={search.resetLabel}
          rightActions={headerRight}
          dismissCompactSearchSignal={dismissSignal}
        />
      ) : (
        <Header title={title}>{headerRight}</Header>
      )}
      <View
        onStartShouldSetResponderCapture={dismissSearchIfEmpty}
        style={{
          flex: 1,
          width: "100%",
          minHeight: 0,
          ...getScreenContentStyle(theme),
        }}
      >
        <Scroll
          ref={scrollRef}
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
              rightIcon={entry.rightIcon === undefined ? "chevron-right" : entry.rightIcon}
              trailing={entry.trailing}
              onPress={entry.onPress ?? (() => onOpen(entry.key))}
            >
              {entry.title}
            </SettingsItem>
          ))}
          {children}
        </Scroll>
      </View>
    </AnimatedContainer>
  );
}

export default OverviewList;
