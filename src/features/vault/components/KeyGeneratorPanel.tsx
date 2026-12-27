import { useEffect, useMemo, useState } from "react";
import { Platform, StyleSheet, View } from "react-native";
import { Divider, IconButton, Switch, Text, TextInput } from "react-native-paper";
import { Slider } from "@react-native-assets/slider";
import { useTranslation } from "react-i18next";

import generateKey, {
  DEFAULT_KEY_OPTIONS,
  KEY_FORMATS,
  KeyFormat,
  KeyOptions,
  MIN_KEY_LENGTH,
  clampKeyLength,
  estimateKeyEntropyBits,
  sanitizePrefix,
} from "../utils/generateKey";
import CopyToClipboard from "../../../shared/components/buttons/CopyToClipboard";
import AppChip from "../../../shared/components/chips/AppChip";
import SettingInfoButton from "../../settings/components/SettingInfoButton";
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
  labelWithInfo: { flex: 1, flexDirection: "row", alignItems: "center", minWidth: 0 },
  labelText: { flexShrink: 1, userSelect: "none" } as any,
});

type Props = {
  /** Called whenever the generated key changes. */
  onKeyChange?: (key: string) => void;
};

function PanelDivider() {
  return <Divider style={{ height: 1, width: "100%" }} />;
}

function KeyGeneratorPanel({ onKeyChange }: Props) {
  const { globalStyles, theme } = useTheme();
  const { t } = useTranslation();
  const [options, setOptions] = useState<KeyOptions>(DEFAULT_KEY_OPTIONS);
  const [lengthText, setLengthText] = useState(String(DEFAULT_KEY_OPTIONS.length));
  const [nonce, setNonce] = useState(0);

  const key = useMemo(
    () => generateKey(options),
    // `nonce` forces a fresh key for the same options.
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [options, nonce],
  );

  useEffect(() => {
    onKeyChange?.(key);
  }, [key, onKeyChange]);

  const update = (patch: Partial<KeyOptions>) =>
    setOptions((current) => ({ ...current, ...patch }));

  const setLength = (value: number) => {
    const length = clampKeyLength(value);
    setLengthText(String(length));
    update({ length });
  };

  const onLengthTextChange = (text: string) => {
    const digits = text.replace(/\D/g, "").slice(0, 3);
    setLengthText(digits);
    const parsed = Number(digits);
    if (digits && parsed >= MIN_KEY_LENGTH) {
      update({ length: clampKeyLength(parsed) });
    }
  };

  const onLengthBlur = () =>
    setLength(lengthText ? Number(lengthText) : options.length);

  const isUuid = options.format === "uuid";
  const isByteFormat = !["alphanumeric", "uuid"].includes(options.format);
  const supportsCase = options.format === "hex" || options.format === "base32";
  const bits = Math.round(estimateKeyEntropyBits(options));
  const monospace =
    Platform.OS === "web" ? ({ fontFamily: "monospace" } as any) : null;

  const formatLabel: Record<KeyFormat, string> = {
    hex: t("tools:formatHex"),
    base64url: t("tools:formatBase64url"),
    base64: t("tools:formatBase64"),
    base32: t("tools:formatBase32"),
    alphanumeric: t("tools:formatAlphanumeric"),
    uuid: t("tools:formatUuid"),
  };

  return (
    <View style={{ width: "100%" }}>
      <View style={{ width: "100%", justifyContent: "center" }}>
        <TextInput
          outlineStyle={[globalStyles.outlineStyle]}
          style={[
            globalStyles.textInputStyle,
            { textAlign: "center", paddingRight: 88, paddingLeft: 8, ...monospace },
          ]}
          value={key}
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
            onPress={() => setNonce((value) => value + 1)}
          />
          <CopyToClipboard value={key} kind="key" sensitive margin={0} />
        </View>
      </View>

      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          marginTop: 8,
          marginBottom: 8,
          paddingHorizontal: 8,
        }}
      >
        <Text
          variant="labelMedium"
          style={{ color: theme.colors.onSurfaceVariant, userSelect: "none" } as any}
        >
          {t("tools:keyOutputLength", { count: key.length })}
        </Text>
        <Text
          variant="labelMedium"
          style={{ color: theme.colors.onSurfaceVariant, userSelect: "none" } as any}
        >
          {t("tools:keyEntropy", { bits })}
        </Text>
      </View>

      <PanelDivider />
      <View style={[styles.row, { minHeight: 36 }]}>
        <View style={styles.labelWithInfo}>
          <Text variant="labelMedium" style={{ color: theme.colors.primary, userSelect: "none" } as any}>
            {t("tools:keyFormat")}
          </Text>
          <SettingInfoButton
            compact
            title={t("tools:infoKeyFormatTitle")}
            body={t("tools:infoKeyFormatBody")}
            bullets={[
              t("tools:infoKeyFormatBullet1"),
              t("tools:infoKeyFormatBullet2"),
              t("tools:infoKeyFormatBullet3"),
            ]}
          />
        </View>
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
        {KEY_FORMATS.map((format) => (
          <AppChip
            action
            key={format}
            selected={options.format === format}
            onPress={() => update({ format })}
          >
            {formatLabel[format]}
          </AppChip>
        ))}
      </View>
      <PanelDivider />

      {!isUuid ? (
        <>
          <View style={styles.row}>
            <View style={styles.labelWithInfo}>
              <Text variant="bodyLarge" style={styles.labelText}>
                {isByteFormat
                  ? t("tools:keyLengthBytes")
                  : t("tools:keyLengthChars")}
              </Text>
              <SettingInfoButton
                title={t("tools:infoKeyLengthTitle")}
                body={t("tools:infoKeyLengthBody")}
              />
            </View>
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
              minimumValue={MIN_KEY_LENGTH}
              maximumValue={SLIDER_MAX}
              step={1}
              minimumTrackTintColor={theme.colors.primary}
              maximumTrackTintColor="lightgray"
              thumbTintColor={theme.colors.primary}
            />
          </View>
          <PanelDivider />
        </>
      ) : null}

      <View style={styles.row}>
        <View style={styles.labelWithInfo}>
          <Text variant="bodyLarge" style={styles.labelText}>
            {t("tools:keyPrefix")}
          </Text>
          <SettingInfoButton
            title={t("tools:infoKeyPrefixTitle")}
            body={t("tools:infoKeyPrefixBody")}
          />
        </View>
        <TextInput
          mode="outlined"
          dense
          value={options.prefix}
          onChangeText={(text) => update({ prefix: sanitizePrefix(text) })}
          placeholder={t("tools:keyPrefixPlaceholder")}
          autoCapitalize="none"
          autoCorrect={false}
          maxLength={32}
          outlineStyle={[globalStyles.outlineStyle]}
          style={[globalStyles.textInputStyle, { width: 140, minWidth: 0, ...monospace }]}
        />
      </View>
      <PanelDivider />

      {supportsCase ? (
        <>
          <View style={styles.row}>
            <Text variant="bodyLarge" style={{ flex: 1, userSelect: "none" } as any}>
              {t("tools:keyUppercase")}
            </Text>
            <Switch
              value={options.uppercase}
              onValueChange={(value) => update({ uppercase: value })}
            />
          </View>
          <PanelDivider />
        </>
      ) : null}
    </View>
  );
}

export default KeyGeneratorPanel;
