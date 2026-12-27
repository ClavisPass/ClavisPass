import { ReactNode, useEffect, useMemo, useState } from "react";
import { Platform, StyleSheet, View } from "react-native";
import { Divider, IconButton, Switch, Text, TextInput } from "react-native-paper";
import { Slider } from "@react-native-assets/slider";
import { useTranslation } from "react-i18next";

import generatePassphrase, {
  DEFAULT_PASSPHRASE_OPTIONS,
  MAX_PASSPHRASE_WORDS,
  MIN_PASSPHRASE_WORDS,
  PASSPHRASE_SEPARATORS,
  PassphraseOptions,
  clampPassphraseWords,
  estimatePassphraseEntropyBits,
} from "../utils/generatePassphrase";
import generatePassword, {
  DEFAULT_PASSWORD_OPTIONS,
  MIN_PASSWORD_LENGTH,
  PasswordOptions,
  PasswordStrength,
  clampPasswordLength,
  estimateEntropyBits,
  getPasswordStrength,
  getSymbols,
} from "../utils/generatePassword";
import CopyToClipboard from "../../../shared/components/buttons/CopyToClipboard";
import SettingInfoButton from "../../settings/components/SettingInfoButton";
import AppChip from "../../../shared/components/chips/AppChip";
import { useTheme } from "../../../app/providers/ThemeProvider";

const SLIDER_MAX = 64;

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    width: "100%",
    justifyContent: "space-between",
    alignItems: "center",
    minHeight: 44,
    paddingHorizontal: 8,
    gap: 8,
  },
  rowLabel: { flex: 1, userSelect: "none" } as any,
  labelWithInfo: { flex: 1, flexDirection: "row", alignItems: "center", minWidth: 0 },
  labelText: { flexShrink: 1, userSelect: "none" } as any,
});

type Props = {
  /** Rendered below the options; receives the current password. */
  renderFooter?: (password: string) => ReactNode;
  /** Called whenever the generated password changes. */
  onPasswordChange?: (password: string) => void;
};

function PanelDivider() {
  return <Divider style={{ height: 1, width: "100%" }} />;
}

function PasswordGeneratorPanel({ renderFooter, onPasswordChange }: Props) {
  const { globalStyles, theme } = useTheme();
  const { t } = useTranslation();
  const [options, setOptions] = useState<PasswordOptions>(
    DEFAULT_PASSWORD_OPTIONS,
  );
  const [lengthText, setLengthText] = useState(
    String(DEFAULT_PASSWORD_OPTIONS.length),
  );
  const [nonce, setNonce] = useState(0);
  const [mode, setMode] = useState<"characters" | "passphrase">("characters");
  const [passphraseOptions, setPassphraseOptions] = useState<PassphraseOptions>(
    DEFAULT_PASSPHRASE_OPTIONS,
  );

  const password = useMemo(
    () =>
      mode === "passphrase"
        ? generatePassphrase(passphraseOptions)
        : generatePassword(options),
    // `nonce` forces a fresh password for the same options.
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [mode, options, passphraseOptions, nonce],
  );

  const updatePassphrase = (patch: Partial<PassphraseOptions>) =>
    setPassphraseOptions((current) => ({ ...current, ...patch }));

  useEffect(() => {
    onPasswordChange?.(password);
  }, [password, onPasswordChange]);

  const regenerate = () => setNonce((value) => value + 1);

  const update = (patch: Partial<PasswordOptions>) =>
    setOptions((current) => ({ ...current, ...patch }));

  const setLength = (value: number) => {
    const length = clampPasswordLength(value);
    setLengthText(String(length));
    update({ length });
  };

  const onLengthTextChange = (text: string) => {
    const digits = text.replace(/\D/g, "").slice(0, 3);
    setLengthText(digits);
    const parsed = Number(digits);
    // Only apply valid lengths while typing, so "1" on the way to "12" is fine.
    if (digits && parsed >= MIN_PASSWORD_LENGTH) {
      update({ length: clampPasswordLength(parsed) });
    }
  };

  const onLengthBlur = () => {
    setLength(lengthText ? Number(lengthText) : options.length);
  };

  const enabledClasses = [
    options.lowercase,
    options.uppercase,
    options.numbers,
    options.symbols,
  ].filter(Boolean).length;

  const classRow = (
    key: "lowercase" | "uppercase" | "numbers" | "symbols",
    label: string,
  ) => (
    <>
      <View style={styles.row}>
        <Text variant="bodyLarge" style={styles.rowLabel}>
          {label}
        </Text>
        <Switch
          value={options[key]}
          // At least one character class has to stay enabled.
          disabled={options[key] && enabledClasses === 1}
          onValueChange={(value) => update({ [key]: value })}
        />
      </View>
      <PanelDivider />
    </>
  );

  const bits =
    mode === "passphrase"
      ? estimatePassphraseEntropyBits(passphraseOptions)
      : estimateEntropyBits(options);
  const strength = getPasswordStrength(bits);
  const strengthLevel: Record<PasswordStrength, number> = {
    weak: 1,
    fair: 2,
    strong: 3,
    veryStrong: 4,
  };
  const strengthColor: Record<PasswordStrength, string> = {
    weak: theme.colors.error,
    fair: theme.colors.warning ?? "#FFBF00",
    strong: theme.colors.success ?? "#238823",
    veryStrong: theme.colors.success ?? "#238823",
  };
  const strengthLabel: Record<PasswordStrength, string> = {
    weak: t("tools:strengthWeak"),
    fair: t("tools:strengthFair"),
    strong: t("tools:strengthStrong"),
    veryStrong: t("tools:strengthVeryStrong"),
  };

  return (
    <View style={{ width: "100%" }}>
      <View
        style={{
          flexDirection: "row",
          gap: 8,
          paddingHorizontal: 8,
          paddingBottom: 8,
        }}
      >
        <AppChip
          action
          selected={mode === "characters"}
          onPress={() => setMode("characters")}
        >
          {t("tools:modeCharacters")}
        </AppChip>
        <AppChip
          action
          selected={mode === "passphrase"}
          onPress={() => setMode("passphrase")}
        >
          {t("tools:modePassphrase")}
        </AppChip>
      </View>
      <View style={{ width: "100%", justifyContent: "center" }}>
        <TextInput
          outlineStyle={[globalStyles.outlineStyle]}
          style={[
            globalStyles.textInputStyle,
            {
              textAlign: "center",
              paddingRight: 88,
              paddingLeft: 8,
              ...(Platform.OS === "web"
                ? ({ fontFamily: "monospace" } as any)
                : null),
            },
          ]}
          value={password}
          mode="outlined"
          autoCapitalize="none"
          autoCorrect={false}
          readOnly={true}
        />
        <View
          style={{
            position: "absolute",
            right: 4,
            flexDirection: "row",
            alignItems: "center",
          }}
        >
          <IconButton
            iconColor={theme.colors.primary}
            icon="autorenew"
            size={20}
            style={{ margin: 0, borderRadius: 12 }}
            accessibilityLabel={t("tools:regenerate")}
            onPress={regenerate}
          />
          <CopyToClipboard value={password} sensitive margin={0} />
        </View>
      </View>

      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          gap: 4,
          marginTop: 8,
          marginBottom: 8,
          paddingHorizontal: 8,
        }}
      >
        {[1, 2, 3, 4].map((step) => (
          <View
            key={step}
            style={{
              flex: 1,
              height: 4,
              borderRadius: 2,
              backgroundColor:
                step <= strengthLevel[strength]
                  ? strengthColor[strength]
                  : theme.colors.outlineVariant,
            }}
          />
        ))}
        <Text
          variant="labelMedium"
          style={{ marginLeft: 8, color: strengthColor[strength], userSelect: "none" } as any}
        >
          {strengthLabel[strength]}
        </Text>
      </View>

      {mode === "characters" ? (
        <>
      <PanelDivider />
      <View style={styles.row}>
        <Text variant="bodyLarge" style={styles.rowLabel}>
          {t("tools:length")}
        </Text>
        <TextInput
          mode="outlined"
          dense
          value={lengthText}
          onChangeText={onLengthTextChange}
          onBlur={onLengthBlur}
          onSubmitEditing={onLengthBlur}
          keyboardType="number-pad"
          inputMode="numeric"
          maxLength={3}
          selectTextOnFocus
          outlineStyle={[globalStyles.outlineStyle]}
          style={[globalStyles.textInputStyle, { width: 72, minWidth: 0, textAlign: "center" }]}
        />
      </View>
      <View style={[styles.row, { minHeight: 40 }]}>
        <Slider
          value={Math.min(options.length, SLIDER_MAX)}
          onValueChange={(value: number) => setLength(value)}
          style={{ flex: 1, height: 40 }}
          minimumValue={MIN_PASSWORD_LENGTH}
          maximumValue={SLIDER_MAX}
          step={1}
          minimumTrackTintColor={theme.colors.primary}
          maximumTrackTintColor="lightgray"
          thumbTintColor={theme.colors.primary}
        />
      </View>
      <PanelDivider />

      {classRow("lowercase", t("tools:lowercase"))}
      {classRow("uppercase", t("tools:uppercase"))}
      {classRow("numbers", t("tools:numbers"))}
      {classRow("symbols", t("tools:symbols"))}

      {options.symbols ? (
        <>
          <View style={[styles.row, { minHeight: 52 }]}>
            <View style={{ flex: 1, minWidth: 0 }}>
              <View style={{ flexDirection: "row", alignItems: "center" }}>
                <Text variant="labelMedium" style={{ color: theme.colors.primary, userSelect: "none" } as any}>
                  {t("tools:symbols")}
                </Text>
                <SettingInfoButton
                  compact
                  title={t("tools:infoSymbolsTitle")}
                  body={t("tools:infoSymbolsBody")}
                  bullets={[
                    t("tools:infoSymbolsBullet1"),
                    t("tools:infoSymbolsBullet2"),
                  ]}
                />
              </View>
              <Text
                variant="bodyMedium"
                style={{ fontFamily: Platform.OS === "web" ? "monospace" : undefined, userSelect: "none" } as any}
                numberOfLines={1}
              >
                {getSymbols(options.symbolSet)}
              </Text>
              <Text
                variant="bodySmall"
                style={{ color: theme.colors.onSurfaceVariant, userSelect: "none" } as any}
                numberOfLines={2}
              >
                {options.symbolSet === "safe"
                  ? t("tools:symbolsSafeHint")
                  : t("tools:symbolsExtendedHint")}
              </Text>
            </View>
            <View style={{ flexDirection: "row", gap: 8 }}>
              <AppChip
                action
                selected={options.symbolSet === "safe"}
                onPress={() => update({ symbolSet: "safe" })}
              >
                {t("tools:symbolsSafe")}
              </AppChip>
              <AppChip
                action
                selected={options.symbolSet === "extended"}
                onPress={() => update({ symbolSet: "extended" })}
              >
                {t("tools:symbolsExtended")}
              </AppChip>
            </View>
          </View>
          <PanelDivider />
        </>
      ) : null}

      <View style={styles.row}>
        <View style={styles.labelWithInfo}>
          <Text variant="bodyLarge" style={styles.labelText}>
            {t("tools:excludeAmbiguous")}
          </Text>
          <SettingInfoButton
            title={t("tools:infoAmbiguousTitle")}
            body={t("tools:infoAmbiguousBody")}
            bullets={[
              t("tools:infoAmbiguousBullet1"),
              t("tools:infoAmbiguousBullet2"),
            ]}
          />
        </View>
        <Switch
          value={options.excludeAmbiguous}
          onValueChange={(value) => update({ excludeAmbiguous: value })}
        />
      </View>
      <PanelDivider />
      <View style={styles.row}>
        <View style={styles.labelWithInfo}>
          <Text variant="bodyLarge" style={styles.labelText}>
            {t("tools:startWithLetter")}
          </Text>
          <SettingInfoButton
            title={t("tools:infoStartLetterTitle")}
            body={t("tools:infoStartLetterBody")}
          />
        </View>
        <Switch
          value={options.startWithLetter}
          onValueChange={(value) => update({ startWithLetter: value })}
        />
      </View>
      <PanelDivider />

        </>
      ) : (
      <>
        <PanelDivider />
        <View style={styles.row}>
          <View style={styles.labelWithInfo}>
            <Text variant="bodyLarge" style={styles.labelText}>
              {t("tools:words")}
            </Text>
            <SettingInfoButton
              title={t("tools:infoPassphraseTitle")}
              body={t("tools:infoPassphraseBody")}
              bullets={[
                t("tools:infoPassphraseBullet1"),
                t("tools:infoPassphraseBullet2"),
              ]}
            />
          </View>
          <Text variant="bodyLarge" style={{ userSelect: "none" } as any}>
            {passphraseOptions.words}
          </Text>
        </View>
        <View style={[styles.row, { minHeight: 40 }]}>
          <Slider
            value={passphraseOptions.words}
            onValueChange={(value: number) =>
              updatePassphrase({ words: clampPassphraseWords(value) })
            }
            style={{ flex: 1, height: 40 }}
            minimumValue={MIN_PASSPHRASE_WORDS}
            maximumValue={MAX_PASSPHRASE_WORDS}
            step={1}
            minimumTrackTintColor={theme.colors.primary}
            maximumTrackTintColor="lightgray"
            thumbTintColor={theme.colors.primary}
          />
        </View>
        <PanelDivider />
        <View style={[styles.row, { minHeight: 36 }]}>
          <Text
            variant="labelMedium"
            style={{ color: theme.colors.primary, userSelect: "none" } as any}
          >
            {t("tools:separator")}
          </Text>
        </View>
        <View
          style={{
            flexDirection: "row",
            flexWrap: "wrap",
            gap: 8,
            paddingHorizontal: 8,
            paddingBottom: 8,
          }}
        >
          {PASSPHRASE_SEPARATORS.map((separator) => (
            <AppChip
              action
              key={separator || "none"}
              selected={passphraseOptions.separator === separator}
              onPress={() => updatePassphrase({ separator })}
            >
              {separator === ""
                ? t("tools:separatorNone")
                : separator === " "
                  ? t("tools:separatorSpace")
                  : separator}
            </AppChip>
          ))}
        </View>
        <PanelDivider />
        <View style={styles.row}>
          <Text variant="bodyLarge" style={styles.rowLabel}>
            {t("tools:capitalizeWords")}
          </Text>
          <Switch
            value={passphraseOptions.capitalize}
            onValueChange={(value) => updatePassphrase({ capitalize: value })}
          />
        </View>
        <PanelDivider />
        <View style={styles.row}>
          <Text variant="bodyLarge" style={styles.rowLabel}>
            {t("tools:includeDigit")}
          </Text>
          <Switch
            value={passphraseOptions.includeNumber}
            onValueChange={(value) => updatePassphrase({ includeNumber: value })}
          />
        </View>
        <PanelDivider />
      </>
      )}

      {renderFooter ? (
        <View style={{ width: "100%", alignItems: "center", marginTop: 8 }}>
          {renderFooter(password)}
        </View>
      ) : null}
    </View>
  );
}

export default PasswordGeneratorPanel;
