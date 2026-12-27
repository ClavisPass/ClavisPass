import { View } from "react-native";
import { useTranslation } from "react-i18next";

import AppChip, {
  ACTION_CHIP_STYLE,
  ACTION_CHIP_TEXT_STYLE,
} from "../../../../shared/components/chips/AppChip";
import { useTheme } from "../../../../app/providers/ThemeProvider";

type Props = {
  onPress: () => void;
  disabled?: boolean;
};

/** Footer action of the generator modals: a compact chip instead of a full width button. */
function UseGeneratedButton({ onPress, disabled }: Props) {
  const { theme } = useTheme();
  const { t } = useTranslation();

  return (
    <View style={{ padding: 8, alignItems: "center" }}>
      <AppChip
        compact
        selected
        icon="check"
        onPress={onPress}
        disabled={disabled}
        style={ACTION_CHIP_STYLE}
        textStyle={[ACTION_CHIP_TEXT_STYLE, { color: theme.colors.primary }]}
      >
        {t("common:use")}
      </AppChip>
    </View>
  );
}

export default UseGeneratedButton;
