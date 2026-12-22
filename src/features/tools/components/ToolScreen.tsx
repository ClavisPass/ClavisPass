import React, { ReactNode } from "react";
import { ScrollView, View } from "react-native";

import AnimatedContainer from "../../../shared/components/container/AnimatedContainer";
import FocusAwareStatusBar from "../../../shared/components/FocusAwareStatusBar";
import Header from "../../../shared/components/Header";
import { getItemSurfaceStyle, getScreenContentStyle } from "../../../shared/ui/glass";
import { useTheme } from "../../../app/providers/ThemeProvider";

type Props = {
  title: string;
  onBack: () => void;
  children: ReactNode;
  /** Max width of the card. Default 360. */
  maxWidth?: number;
};

/** Shared frame for single tool screens: header with back button and a centered card. */
function ToolScreen({ title, onBack, children, maxWidth = 360 }: Props) {
  const { theme, darkmode } = useTheme();

  return (
    <AnimatedContainer>
      <FocusAwareStatusBar
        animated
        style={darkmode ? "light" : "dark"}
        translucent
      />
      <Header title={title} onPress={onBack} />
      <View
        style={{
          flex: 1,
          width: "100%",
          minHeight: 0,
          ...getScreenContentStyle(theme),
        }}
      >
        <ScrollView
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={{
            alignItems: "center",
            paddingBottom: 16,
            paddingRight: 8,
          }}
        >
          <View
            style={{
              width: "100%",
              maxWidth,
              padding: 8,
              borderRadius: 12,
              gap: 8,
              ...getItemSurfaceStyle(theme),
            }}
          >
            {children}
          </View>
        </ScrollView>
      </View>
    </AnimatedContainer>
  );
}

export default ToolScreen;
