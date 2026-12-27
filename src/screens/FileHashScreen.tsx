import React, { useState } from "react";
import { Platform, View } from "react-native";
import { Text } from "react-native-paper";
import * as DocumentPicker from "expo-document-picker";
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
  HASH_ALGORITHMS,
  HashAlgorithm,
  hashBytes,
} from "../features/tools/utils/hashText";
import { useTheme } from "../app/providers/ThemeProvider";
import type { ToolsStackParamList } from "../app/navigation/model/types";

type Props = NativeStackScreenProps<ToolsStackParamList, "FileHash">;

const MAX_FILE_BYTES = 100 * 1024 * 1024;

const ALGORITHM_LABEL: Record<HashAlgorithm, string> = {
  MD5: "MD5",
  SHA1: "SHA-1",
  SHA256: "SHA-256",
  SHA384: "SHA-384",
  SHA512: "SHA-512",
};

async function readAsset(asset: DocumentPicker.DocumentPickerAsset): Promise<Uint8Array> {
  if (Platform.OS === "web" && asset.file) {
    return new Uint8Array(await asset.file.arrayBuffer());
  }
  const response = await fetch(asset.uri);
  return new Uint8Array(await response.arrayBuffer());
}

function FileHashScreen({ navigation }: Props) {
  const { t } = useTranslation();
  const { theme } = useTheme();
  const [algorithm, setAlgorithm] = useState<HashAlgorithm>("SHA256");
  const [bytes, setBytes] = useState<Uint8Array | null>(null);
  const [fileName, setFileName] = useState("");
  const [expected, setExpected] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const pick = async () => {
    setError(null);
    setBusy(true);
    try {
      const picked = await DocumentPicker.getDocumentAsync({
        copyToCacheDirectory: false,
        multiple: false,
      });
      if (picked.canceled || !picked.assets?.[0]) return;
      const asset = picked.assets[0];
      if ((asset.size ?? 0) > MAX_FILE_BYTES) {
        setBytes(null);
        setFileName("");
        setError(t("tools:fileHashTooLarge"));
        return;
      }
      const content = await readAsset(asset);
      if (content.length > MAX_FILE_BYTES) {
        setError(t("tools:fileHashTooLarge"));
        return;
      }
      setBytes(content);
      setFileName(asset.name);
    } catch {
      setBytes(null);
      setFileName("");
      setError(t("tools:fileHashFailed"));
    } finally {
      setBusy(false);
    }
  };

  const digest = bytes ? hashBytes(bytes, algorithm) : null;
  const cleanExpected = expected.replace(/\s+/g, "").toLowerCase();
  const matches =
    digest && cleanExpected
      ? cleanExpected === digest.hex.toLowerCase() ||
        cleanExpected === digest.base64.toLowerCase()
      : null;

  return (
    <ToolScreen
      title={t("tools:fileHash")}
      onBack={() => navigation.goBack()}
    >
      <ToolButton icon="file-outline" mode="contained-tonal" onPress={pick} loading={busy}>
        {fileName || t("tools:fileHashPick")}
      </ToolButton>
      {error ? <ToolHint color={theme.colors.error}>{error}</ToolHint> : null}
      <ToolChipRow
        label={t("tools:hashAlgorithm")}
        selected={algorithm}
        onSelect={setAlgorithm}
        options={HASH_ALGORITHMS.map((value) => ({
          value,
          label: ALGORITHM_LABEL[value],
        }))}
      />
      {digest ? (
        <>
          <ToolOutput label={t("tools:hashHex")} value={digest.hex} multiline />
          <ToolInput
            label={t("tools:fileHashExpected")}
            value={expected}
            onChangeText={setExpected}
            multiline
            mono
          />
          {matches !== null ? (
            <View style={{ paddingHorizontal: 8 }}>
              <Text
                variant="titleSmall"
                style={{ color: matches ? theme.colors.primary : theme.colors.error }}
              >
                {matches ? t("tools:fileHashMatch") : t("tools:fileHashMismatch")}
              </Text>
            </View>
          ) : null}
        </>
      ) : null}
      <ToolHint>{t("tools:fileHashHint")}</ToolHint>
    </ToolScreen>
  );
}

export default FileHashScreen;
