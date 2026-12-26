import React from "react";
import { View } from "react-native";
import Svg, { Circle } from "react-native-svg";
import { Text } from "react-native-paper";

import { useTheme } from "../../../app/providers/ThemeProvider";

type Props = {
  /** 0-100, or null to show an empty ring. */
  score: number | null;
  color: string;
  size?: number;
  strokeWidth?: number;
};

function ScoreRing({ score, color, size = 104, strokeWidth = 10 }: Props) {
  const { theme } = useTheme();
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const progress = score === null ? 0 : Math.max(0, Math.min(100, score)) / 100;

  return (
    <View
      style={{
        width: size,
        height: size,
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <Svg width={size} height={size}>
        <Circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke={theme.colors.surfaceVariant}
          strokeWidth={strokeWidth}
          fill="none"
        />
        <Circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          fill="none"
          strokeDasharray={`${circumference} ${circumference}`}
          strokeDashoffset={circumference * (1 - progress)}
          transform={`rotate(-90 ${size / 2} ${size / 2})`}
        />
      </Svg>
      <View style={{ position: "absolute", alignItems: "center" }}>
        <Text
          variant="headlineLarge"
          style={{ color: theme.colors.onSurface, fontWeight: "700" }}
        >
          {score === null ? "–" : score}
        </Text>
      </View>
    </View>
  );
}

export default ScoreRing;
