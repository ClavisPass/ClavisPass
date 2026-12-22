import { useState } from "react";
import { Keyboard, ScrollView, View, useWindowDimensions } from "react-native";
import { useTranslation } from "react-i18next";

import PasswordGeneratorPanel from "../PasswordGeneratorPanel";
import Modal from "../../../../shared/components/modals/Modal";
import ModalSurface from "../../../../shared/components/modals/ModalSurface";
import { useTheme } from "../../../../app/providers/ThemeProvider";
import Button from "../../../../shared/components/buttons/Button";

type Props = {
  visible: boolean;
  setVisible: (visible: boolean) => void;
  changePassword: (password: string) => void;
};

// Mirrors the limits in ModalSurface (max height 620, vertical margin 96),
// minus the surface padding and the fixed footer with the "Use" button.
const SURFACE_MAX_HEIGHT = 620;
const VERTICAL_MARGIN = 96;
const CONTENT_PADDING = 16; // padding inside the ScrollView content
const FOOTER_HEIGHT = 60;

function PasswordGeneratorModal(props: Props) {
  const { theme } = useTheme();
  const { t } = useTranslation();
  const { height: windowHeight } = useWindowDimensions();
  const [password, setPassword] = useState("");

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
                props.changePassword(password);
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
          <PasswordGeneratorPanel onPasswordChange={setPassword} />
        </ScrollView>
      </ModalSurface>
    </Modal>
  );
}

export default PasswordGeneratorModal;
