import React, { useEffect, useState } from "react";
import { View } from "react-native";
import { Text } from "react-native-paper";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import { useTranslation } from "react-i18next";

import ToolScreen from "../features/tools/components/ToolScreen";
import { ToolButton, ToolHint, ToolInput } from "../features/tools/components/ToolFields";
import { getPwnedCountForPassword } from "../features/analysis/utils/hibp";
import { useTheme } from "../app/providers/ThemeProvider";
import type { ToolsStackParamList } from "../app/navigation/model/types";

type Props = NativeStackScreenProps<ToolsStackParamList, "LeakCheck">;

type State =
  | { kind: "idle" }
  | { kind: "loading" }
  | { kind: "done"; count: number }
  | { kind: "failed" };

function LeakCheckScreen({ navigation }: Props) {
  const { t } = useTranslation();
  const { theme } = useTheme();
  const [password, setPassword] = useState("");
  const [state, setState] = useState<State>({ kind: "idle" });

  // A new input invalidates the previous result.
  useEffect(() => {
    setState({ kind: "idle" });
  }, [password]);

  const run = async () => {
    if (!password) return;
    const checked = password;
    setState({ kind: "loading" });
    const count = await getPwnedCountForPassword(checked);
    // Ignore the answer when the user typed something else meanwhile.
    setState((current) =>
      current.kind !== "loading"
        ? current
        : count === null
          ? { kind: "failed" }
          : { kind: "done", count },
    );
  };

  return (
    <ToolScreen
      title={t("tools:leakCheck")}
      onBack={() => navigation.goBack()}
    >
      <ToolInput
        label={t("tools:strengthInput")}
        value={password}
        onChangeText={setPassword}
        mono
      />
      <ToolButton
        icon="database-search-outline"
        onPress={run}
        loading={state.kind === "loading"}
        disabled={!password}
      >
        {t("tools:leakCheckRun")}
      </ToolButton>
      {state.kind === "done" ? (
        <View style={{ paddingHorizontal: 8 }}>
          <Text
            variant="bodyLarge"
            style={{ color: state.count > 0 ? theme.colors.error : theme.colors.primary }}
          >
            {state.count > 0
              ? t("tools:leakCheckFound", { count: state.count })
              : t("tools:leakCheckClean")}
          </Text>
        </View>
      ) : null}
      {state.kind === "failed" ? (
        <ToolHint color={theme.colors.error}>{t("tools:leakCheckFailed")}</ToolHint>
      ) : null}
      <ToolHint>{t("tools:leakCheckPrivacy")}</ToolHint>
    </ToolScreen>
  );
}

export default LeakCheckScreen;
