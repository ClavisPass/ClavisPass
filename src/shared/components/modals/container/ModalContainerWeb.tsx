import { ReactNode, useEffect, useRef } from "react";
import { Pressable, View } from "react-native";
import { Portal } from "react-native-paper";
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from "react-native-reanimated";
import { useTheme } from "../../../../app/providers/ThemeProvider";
import React from "react";
import { useShortcut } from "../../../keyboard/useShortcut";
import { useDialogFocus } from "../../../keyboard/useDialogFocus";

type Props = {
  children: ReactNode;
  visible: boolean;
  onDismiss: () => void;
  top?: number
};

function ModalContainerWeb(props: Props) {
  const { theme } = useTheme();
  const opacity = useSharedValue(0);

  const dialogRef = useRef<any>(null);
  useDialogFocus(props.visible, dialogRef);
  useShortcut("Escape", {
    priority: 100,
    allowInInput: true,
    labelKey: "shortcuts:close",
    group: "dialog",
    enabled: () => props.visible,
    handler: () => props.onDismiss(),
  });

  const animatedOpacity = useAnimatedStyle(() => ({
    opacity: opacity.value,
  }));

  useEffect(() => {
    if (props.visible) {
      opacity.value = withTiming(1, {
        duration: 250,
        easing: Easing.out(Easing.exp),
      });
    } else {
      opacity.value = withTiming(0, {
        duration: 250,
        easing: Easing.out(Easing.exp),
      });
    }
  }, [props.visible]);

  if (!props.visible) return null;

  return (
    <Portal>
      <Animated.View
        style={[
          {
            position: "absolute",
            top: props.top || 40,
            bottom: 0,
            left: 0,
            right: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 9999,
          },
          animatedOpacity,
        ]}
      >
        <Pressable
          style={{
            position: "absolute",
            top: 0,
            bottom: 0,
            left: 0,
            right: 0,
          }}
          onPress={props.onDismiss}
        />
        <View
          ref={dialogRef}
          style={{
            overflow: "hidden",
            backgroundColor: theme.colors?.background,
            borderRadius: 12,
            alignSelf: "center",
            zIndex: 10000,
            display: "flex",
            flexDirection: "column",
          }}
        >
          {props.children}
        </View>
      </Animated.View>
    </Portal>
  );
}

export default ModalContainerWeb;
