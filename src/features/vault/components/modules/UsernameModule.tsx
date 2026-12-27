import React, { useEffect, useRef, useState } from "react";
import { Keyboard, View } from "react-native";

import { TextInput } from "react-native-paper";

import UsernameModuleType from "../../model/modules/UsernameModuleType";
import ModuleContainer from "../ModuleContainer";
import CopyToClipboard from "../../../../shared/components/buttons/CopyToClipboard";
import Props from "../../model/ModuleProps";
import { useTheme } from "../../../../app/providers/ThemeProvider";
import { useTranslation } from "react-i18next";
import { MODULE_ICON } from "../../model/ModuleIconsEnum";
import ModulesEnum from "../../model/ModulesEnum";
import AppChip, {
  ACTION_CHIP_STYLE,
  ACTION_CHIP_TEXT_STYLE,
} from "../../../../shared/components/chips/AppChip";
import GeneratorModal from "../modals/GeneratorModal";
import UsernameGeneratorPanel from "../../../tools/components/UsernameGeneratorPanel";

function UsernameModule(props: UsernameModuleType & Props) {
  const didMount = useRef(false);
  const { globalStyles, theme } = useTheme();
  const { t } = useTranslation();
  const [value, setValue] = useState(props.value);
  const [generatorVisible, setGeneratorVisible] = useState(false);
  const [generated, setGenerated] = useState("");
  useEffect(() => {
    setValue(props.value);
  }, [props.value]);
  useEffect(() => {
    if (didMount.current) {
      const newModule: UsernameModuleType = {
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
      title={t("modules:username")}
      onDragStart={props.onDragStart}
      deleteModule={props.deleteModule}
      icon={MODULE_ICON[ModulesEnum.USERNAME]}
      fastAccess={props.fastAccess}
    >
      <View style={globalStyles.moduleView}>
        <View style={{ height: 40, flex: 1 }}>
          <TextInput
            autoFocus={props.autoFocus !== false && value === ""}
            outlineStyle={globalStyles.outlineStyle}
            style={globalStyles.textInputStyle}
            contentStyle={{ textAlignVertical: "center", paddingVertical: 0 }}
            value={value}
            mode="outlined"
            onChangeText={(text) => setValue(text)}
            autoCapitalize="none"
            autoComplete="username"
            textContentType="username"
          />
        </View>
        <CopyToClipboard value={value} kind="username" />
      </View>
      <View style={{ flexDirection: "row" }}>
        <AppChip
          compact
          kbdAction="generate"
          onPress={() => {
            Keyboard.dismiss();
            setGeneratorVisible(true);
          }}
          style={ACTION_CHIP_STYLE}
          textStyle={[ACTION_CHIP_TEXT_STYLE, { color: theme.colors.onSurfaceVariant }]}
        >
          {t("common:generateUsername")}
        </AppChip>
      </View>
      <GeneratorModal
        visible={generatorVisible}
        setVisible={setGeneratorVisible}
        onUse={() => {
          if (generated) setValue(generated);
        }}
        useDisabled={!generated}
      >
        <UsernameGeneratorPanel onChange={setGenerated} />
      </GeneratorModal>
    </ModuleContainer>
  );
}

export default UsernameModule;
