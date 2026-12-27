import React, { useMemo, useState } from "react";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import { useTranslation } from "react-i18next";

import ToolScreen from "../features/tools/components/ToolScreen";
import {
  ToolButton,
  ToolChipRow,
  ToolHint,
  ToolInput,
  ToolOutput,
} from "../features/tools/components/ToolFields";
import {
  UsernameStyle,
  buildPlusAddress,
  generateAliasTag,
  generateUsername,
} from "../features/tools/utils/alias";
import type { ToolsStackParamList } from "../app/navigation/model/types";

type Props = NativeStackScreenProps<ToolsStackParamList, "AliasGenerator">;

function AliasGeneratorScreen({ navigation }: Props) {
  const { t } = useTranslation();
  const [style, setStyle] = useState<UsernameStyle>("words");
  const [username, setUsername] = useState(() => generateUsername("words"));
  const [email, setEmail] = useState("");
  const [label, setLabel] = useState("");
  const [tag, setTag] = useState(() => generateAliasTag(""));

  const alias = useMemo(() => buildPlusAddress(email, tag), [email, tag]);

  return (
    <ToolScreen
      title={t("tools:aliasGenerator")}
      onBack={() => navigation.goBack()}
    >
      <ToolChipRow
        label={t("tools:aliasUsername")}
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
      <ToolOutput label={t("tools:aliasUsername")} value={username} />
      <ToolButton
        mode="contained-tonal"
        icon="refresh"
        onPress={() => setUsername(generateUsername(style))}
      >
        {t("tools:regenerateNew")}
      </ToolButton>

      <ToolInput
        label={t("tools:aliasEmail")}
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
      />
      <ToolInput
        label={t("tools:aliasLabel")}
        value={label}
        onChangeText={(value) => {
          setLabel(value);
          setTag(generateAliasTag(value));
        }}
      />
      <ToolOutput
        label={t("tools:aliasPlus")}
        value={alias.ok ? alias.value : ""}
        error={email && !alias.ok ? t("tools:aliasInvalidEmail") : null}
      />
      <ToolButton
        mode="contained-tonal"
        icon="refresh"
        onPress={() => setTag(generateAliasTag(label))}
        disabled={!alias.ok}
      >
        {t("tools:regenerateNew")}
      </ToolButton>
      <ToolHint>{t("tools:aliasHint")}</ToolHint>
    </ToolScreen>
  );
}

export default AliasGeneratorScreen;
