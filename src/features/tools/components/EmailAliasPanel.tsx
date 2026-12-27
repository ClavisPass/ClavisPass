import React, { useEffect, useMemo, useState } from "react";
import { View } from "react-native";
import { useTranslation } from "react-i18next";

import { ToolButton, ToolHint, ToolInput, ToolOutput } from "./ToolFields";
import { buildPlusAddress, generateAliasTag } from "../utils/alias";

type Props = {
  /** Prefills the address the alias is built from. */
  initialEmail?: string;
  /** Called with the alias, or an empty string while the address is invalid. */
  onChange?: (alias: string) => void;
};

/** Plus-address alias generator, shared by the toolbox and the email module. */
function EmailAliasPanel({ initialEmail = "", onChange }: Props) {
  const { t } = useTranslation();
  const [email, setEmail] = useState(initialEmail);
  const [label, setLabel] = useState("");
  const [tag, setTag] = useState(() => generateAliasTag(""));

  const alias = useMemo(() => buildPlusAddress(email, tag), [email, tag]);
  const value = alias.ok ? alias.value : "";

  useEffect(() => {
    onChange?.(value);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value]);

  return (
    <View style={{ gap: 8 }}>
      <ToolInput
        label={t("tools:aliasEmail")}
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
      />
      <ToolInput
        label={t("tools:aliasLabel")}
        value={label}
        onChangeText={(next) => {
          setLabel(next);
          setTag(generateAliasTag(next));
        }}
      />
      <ToolOutput
        label={t("tools:aliasPlus")}
        value={value}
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
    </View>
  );
}

export default EmailAliasPanel;
