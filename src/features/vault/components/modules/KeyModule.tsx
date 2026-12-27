import React, { useEffect, useRef, useState } from "react";
import { Keyboard, View } from "react-native";
import { TextInput, Text } from "react-native-paper";
import KeyModuleType from "../../model/modules/KeyModuleType";
import ModuleContainer from "../ModuleContainer";
import Props from "../../model/ModuleProps";
import CopyToClipboard from "../../../../shared/components/buttons/CopyToClipboard";
import { useTheme } from "../../../../app/providers/ThemeProvider";
import identifyKeyType from "../../utils/regex/identifyKeyType";
import { useTranslation } from "react-i18next";
import ModulesEnum from "../../model/ModulesEnum";
import { MODULE_ICON } from "../../model/ModuleIconsEnum";
import AppChip, {
  ACTION_CHIP_STYLE,
  ACTION_CHIP_TEXT_STYLE,
} from "../../../../shared/components/chips/AppChip";
import KeyGeneratorModal from "../modals/KeyGeneratorModal";

function KeyModule(props: KeyModuleType & Props) {
  const didMount = useRef(false);
  const { globalStyles, theme } = useTheme();
  const { t } = useTranslation();
  const [value, setValue] = useState(props.value);
  const [keyType, setKeyType] = useState(identifyKeyType(value));
  const [generatorVisible, setGeneratorVisible] = useState(false);
  useEffect(() => {
    setValue(props.value);
  }, [props.value]);
  useEffect(() => {
    setKeyType(identifyKeyType(value));
  }, [value]);
  useEffect(() => {
    if (didMount.current) {
      const newModule: KeyModuleType = {
        id: props.id,
        module: props.module,
        value: value,
      };
      props.changeModule(newModule);
    } else {
      didMount.current = true;
    }
  }, [value]);

  return (
    <ModuleContainer
      id={props.id}
      title={t("modules:key")}
      onDragStart={props.onDragStart}
      deleteModule={props.deleteModule}
      icon={MODULE_ICON[ModulesEnum.KEY]}
      fastAccess={props.fastAccess}
    >
      <View style={globalStyles.moduleView}>
        <View style={{ height: 40, flex: 1 }}>
          <TextInput
            autoFocus={props.autoFocus !== false && value === ""}
            outlineStyle={globalStyles.outlineStyle}
            style={globalStyles.textInputStyle}
            value={value}
            mode="outlined"
            onChangeText={(text) => setValue(text)}
            autoComplete="one-time-code"
            keyboardType="visible-password"
          />
        </View>
        <CopyToClipboard value={value} kind="key" />
      </View>
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 8,
        }}
      >
        <AppChip
          compact
          kbdAction="generate"
          onPress={() => {
            Keyboard.dismiss();
            setGeneratorVisible(true);
          }}
          style={ACTION_CHIP_STYLE}
          textStyle={[
            ACTION_CHIP_TEXT_STYLE,
            { flexShrink: 1, color: theme.colors.onSurfaceVariant },
          ]}
        >
          {t("tools:keyGenerator")}
        </AppChip>
        {keyType !== "false" && (
          <Text style={{ marginLeft: 6, color: theme.colors.primary }}>
            {keyType}
          </Text>
        )}
      </View>
      <KeyGeneratorModal
        visible={generatorVisible}
        setVisible={setGeneratorVisible}
        changeKey={setValue}
      />
    </ModuleContainer>
  );
}

export default KeyModule;
