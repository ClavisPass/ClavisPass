import { useState } from "react";
import { Keyboard, ScrollView, View, useWindowDimensions } from "react-native";
import { useTranslation } from "react-i18next";

import KeyGeneratorPanel from "../KeyGeneratorPanel";
import Modal from "../../../../shared/components/modals/Modal";
import ModalSurface from "../../../../shared/components/modals/ModalSurface";
import { useTheme } from "../../../../app/providers/ThemeProvider";
import Button from "../../../../shared/components/buttons/Button";

type Props = {
  visible: boolean;
  setVisible: (visible: boolean) => void;
  changeKey: (key: string) => void;
};

// Mirrors the limits in ModalSurface (max height 620, vertical margin 96),
// minus the padding inside the ScrollView and the fixed footer.
const SURFACE_MAX_HEIGHT = 620;
const VERTICAL_MARGIN = 96;
const CONTENT_PADDING = 16;
const FOOTER_HEIGHT = 60;

function KeyGeneratorModal(props: Props) {
  const { theme } = useTheme();
  const { t } = useTranslation();
  const { height: windowHeight } = useWindowDimensions();
  const [key, setKey] = useState("");

  const hideModal = () => props.setVisible(false);
  const scrollMaxHeight = Math.max(
    160,
    Math.min(SURFACE_MAX_HEIGHT, windowHeight - VERTICAL_MARGIN) -
      CONTENT_PADDING -
      FOOTER_HEIGHT,
  );

  return (
    <Modal visible={props.visible} onDismiss={hideModal}>
      <ModalSurface
        width={340}
        footer={
          <View style={{ padding: 8, alignItems: "center" }}>
            <Button
              maxWidth={300}
              text={t("common:use")}
              onPress={() => {
                Keyboard.dismiss();
                props.changeKey(key);
                hideModal();
              }}
              color={theme.colors.primary}
            />
          </View>
        }
        separatedHeader
        padded={false}
      >
        <ScrollView
          style={{ maxHeight: scrollMaxHeight }}
          contentContainerStyle={{ padding: 8 }}
          showsVerticalScrollIndicator
          keyboardShouldPersistTaps="handled"
        >
          <KeyGeneratorPanel onKeyChange={setKey} />
        </ScrollView>
      </ModalSurface>
    </Modal>
  );
}

export default KeyGeneratorModal;
