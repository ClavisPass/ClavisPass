import React from "react";
import { IconButton } from "react-native-paper";

import AppIcon from "../icons/AppIcon";
import AppTooltip from "../tooltips/AppTooltip";

type TooltipIconButtonProps = React.ComponentProps<typeof IconButton> & {
  tooltip: string;
  /**
   * Icon buttons are secondary controls and skipped by Tab on web, so keyboard
   * users move from field to field. Set to keep one in the tab order.
   */
  tabbable?: boolean;
};

function TooltipIconButton({
  tooltip,
  tabbable,
  ...props
}: TooltipIconButtonProps) {
  const { icon: iconProp } = props;
  const icon = React.useMemo(
    () =>
      typeof iconProp === "string"
        ? ({ color, size }: { color: string; size: number }) => (
            <AppIcon name={iconProp} size={size} color={color} />
          )
        : iconProp,
    [iconProp],
  );

  return (
    <AppTooltip title={tooltip}>
      <IconButton
        {...props}
        {...(tabbable ? null : ({ dataSet: { kbdSkip: "1" } } as any))}
        icon={icon}
        accessibilityLabel={props.accessibilityLabel ?? tooltip}
      />
    </AppTooltip>
  );
}

export default TooltipIconButton;
