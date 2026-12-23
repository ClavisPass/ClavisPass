import React, { useEffect, useState } from "react";
import { Image, View } from "react-native";
import { Text } from "react-native-paper";
import { Feather } from "@expo/vector-icons";

import { useTheme } from "../../app/providers/ThemeProvider";
import { getAccountInitial, useAccountInfo } from "./useAccountInfo";

type Props = {
  size: number;
  /** Draws a ring in the primary colour, used for the active tab. */
  focused?: boolean;
  /** Icon colour for the fallback. Defaults to the primary colour. */
  color?: string;
};

/**
 * Account picture: the provider avatar if available, otherwise the first letter of
 * the account name, otherwise a generic account icon.
 */
function AccountAvatar({ size, focused, color }: Props) {
  const { theme } = useTheme();
  const { info } = useAccountInfo();
  const [imageFailed, setImageFailed] = useState(false);

  useEffect(() => {
    setImageFailed(false);
  }, [info?.avatar]);

  const initial = getAccountInitial(info?.username);
  const ring = focused ? theme.colors.primary : "transparent";

  return (
    <View
      style={{
        width: size,
        height: size,
        borderRadius: size / 2,
        borderWidth: 2,
        borderColor: ring,
        overflow: "hidden",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: theme.colors.secondaryContainer,
      }}
    >
      {info?.avatar && !imageFailed ? (
        <Image
          source={{ uri: info.avatar }}
          resizeMode="cover"
          onError={() => setImageFailed(true)}
          style={{ width: size, height: size }}
        />
      ) : initial ? (
        <Text
          style={{
            color: theme.colors.primary,
            fontSize: Math.round(size * 0.5),
            lineHeight: Math.round(size * 0.6),
            fontWeight: "600",
            userSelect: "none",
          } as any}
        >
          {initial}
        </Text>
      ) : (
        <Feather
          name="user"
          size={Math.round(size * 0.58)}
          color={color ?? theme.colors.primary}
        />
      )}
    </View>
  );
}

export default AccountAvatar;
