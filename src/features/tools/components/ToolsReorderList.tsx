import React, { useEffect, useState } from "react";
import {
  NestableDraggableFlatList,
  RenderItemParams,
} from "react-native-draggable-flatlist";

import ToolReorderRow, { ToolListItem } from "./ToolReorderRow";
import type { ToolKey } from "../model/toolRegistry";

type Props = {
  items: ToolListItem[];
  onReorder: (keys: ToolKey[]) => void;
  onHide: (key: ToolKey) => void;
};

const dragDropAnimationConfig = {
  damping: 32,
  mass: 0.12,
  overshootClamping: true,
  restDisplacementThreshold: 1,
  restSpeedThreshold: 1,
  stiffness: 420,
};

/** Native reorder list. Must sit inside a `NestableScrollContainer`. */
function ToolsReorderList({ items, onReorder, onHide }: Props) {
  const [localItems, setLocalItems] = useState(items);

  useEffect(() => {
    setLocalItems(items);
  }, [items]);

  return (
    <NestableDraggableFlatList
      data={localItems}
      extraData={localItems}
      keyExtractor={(item) => item.key}
      activationDistance={0}
      animationConfig={dragDropAnimationConfig}
      onDragEnd={({ data }) => {
        setLocalItems(data);
        onReorder(data.map((entry) => entry.key));
      }}
      renderItem={({ item, drag }: RenderItemParams<ToolListItem>) => (
        <ToolReorderRow item={item} onDragStart={drag} onHide={onHide} />
      )}
    />
  );
}

export default ToolsReorderList;
