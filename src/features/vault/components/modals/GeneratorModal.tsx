import { ReactNode } from "react";
import { Keyboard, ScrollView, View, useWindowDimensions } from "react-native";
import { useTranslation } from "react-i18next";

import Modal from "../../../../shared/components/modals/Modal";
import ModalSurface from "../../../../shared/components/modals/ModalSurface";
import Button from "../../../../shared/components/buttons/Button";
import { useTheme } from "../../../../app/providers/ThemeProvider";

type Props = {
  visible: boolean;
  setVisible: (visible: boolean) => void;
  /** Called when the user confirms; the modal closes afterwards. */
  onUse: () => void;
  useDisabled?: boolean;
  children: ReactNode;
};

// Same limits as PasswordGeneratorModal (ModalSurface max height 620, margin 96).
const SURFACE_MAX_HEIGHT = 620;
const VERTICAL_MARGIN = 96;
const CONTENT_PADDING = 16;
const FOOTER_HEIGHT = 60;

/** Frame for the small generators (PIN, username, email alias) inside the vault modules. */
function GeneratorModal({ visible, setVisible, onUse, useDisabled, children }: Props) {
  const { theme } = useTheme();
  const { t } = useTranslation();
  const { height: windowHeight } = useWindowDimensions();

  const hideModal = () => setVisible(false);
  const scrollMaxHeight = Math.max(
    160,
    Math.min(SURFACE_MAX_HEIGHT, windowHeight - VERTICAL_MARGIN) -
      CONTENT_PADDING -
      FOOTER_HEIGHT,
  );

  return (
    <Modal visible={visible} onDismiss={hideModal}>
      <ModalSurface
        width={340}
        footer={
          <View style={{ padding: 8, alignItems: "center" }}>
            <Button
              maxWidth={300}
              text={t("common:use")}
              disabled={useDisabled}
              onPress={() => {
                Keyboard.dismiss();
                onUse();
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
          {children}
        </ScrollView>
      </ModalSurface>
    </Modal>
  );
}

export default GeneratorModal;
