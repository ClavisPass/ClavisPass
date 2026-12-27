import React, { useEffect, useState } from "react";
import { View } from "react-native";
import { useTranslation } from "react-i18next";

import { ToolButton, ToolChipRow, ToolOutput } from "./ToolFields";
import { UsernameStyle, generateUsername } from "../utils/alias";

type Props = {
  onChange?: (username: string) => void;
};

/** Username generator, shared by the toolbox and the username module. */
function UsernameGeneratorPanel({ onChange }: Props) {
  const { t } = useTranslation();
  const [style, setStyle] = useState<UsernameStyle>("words");
  const [username, setUsername] = useState(() => generateUsername("words"));

  useEffect(() => {
    onChange?.(username);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [username]);

  return (
    <View style={{ gap: 8 }}>
      <ToolOutput label={t("tools:aliasUsername")} value={username} />
      <ToolChipRow
        selected={style}
        onSelect={(value) => {
          setStyle(value);
          setUsername(generateUsername(value));
        }}
        options={[
          { value: "words", label: t("tools:aliasStyleWords") },
          { value: "random", label: t("tools:aliasStyleRandom") },
        ]}
      />
      <ToolButton
        mode="contained-tonal"
        icon="refresh"
        onPress={() => setUsername(generateUsername(style))}
      >
        {t("tools:regenerateNew")}
      </ToolButton>
    </View>
  );
}

export default UsernameGeneratorPanel;
