import React from "react";
import { createPortal } from "react-dom";
import {
  DragDropContext,
  Draggable,
  DraggableProvided,
  DropResult,
  Droppable,
  DroppableProvided,
} from "@hello-pangea/dnd";

import ToolReorderRow, { ToolListItem } from "./ToolReorderRow";
import { WebDragHandlePropsProvider } from "../../vault/components/EditRowControlsContainer";
import type { ToolKey } from "../model/toolRegistry";

type Props = {
  items: ToolListItem[];
  onReorder: (keys: ToolKey[]) => void;
  onHide: (key: ToolKey) => void;
};

/** Web reorder list (hello-pangea/dnd), same drag rail as the vault module list. */
function ToolsReorderList({ items, onReorder, onHide }: Props) {
  const handleDragEnd = (result: DropResult) => {
    if (!result.destination) return;
    if (result.source.index === result.destination.index) return;
    const next = [...items];
    const [moved] = next.splice(result.source.index, 1);
    if (!moved) return;
    next.splice(result.destination.index, 0, moved);
    onReorder(next.map((entry) => entry.key));
  };

  return (
    <DragDropContext onDragEnd={handleDragEnd}>
      <Droppable
        droppableId="tools-droppable"
        // The dragged row is rendered in document.body: ancestors with a
        // backdrop-filter or transform would otherwise offset it from the cursor.
        renderClone={(provided: DraggableProvided, _snapshot, rubric) => {
          const item = items[rubric.source.index];
          return createPortal(
            <div
              ref={provided.innerRef}
              {...provided.draggableProps}
              style={{ userSelect: "none", ...provided.draggableProps.style }}
            >
              <WebDragHandlePropsProvider dragHandleProps={provided.dragHandleProps}>
                <ToolReorderRow item={item} onHide={onHide} />
              </WebDragHandlePropsProvider>
            </div>,
            document.body,
          );
        }}
      >
        {(provided: DroppableProvided) => (
          <div
            {...provided.droppableProps}
            ref={provided.innerRef}
            style={{ display: "flex", flexDirection: "column", width: "100%" }}
          >
            {items.map((item, index) => (
              <Draggable key={item.key} draggableId={item.key} index={index}>
                {(draggableProvided: DraggableProvided) => (
                  <div
                    ref={draggableProvided.innerRef}
                    {...draggableProvided.draggableProps}
                    style={{
                      userSelect: "none",
                      ...draggableProvided.draggableProps.style,
                    }}
                  >
                    <WebDragHandlePropsProvider
                      dragHandleProps={draggableProvided.dragHandleProps}
                    >
                      <ToolReorderRow item={item} onHide={onHide} />
                    </WebDragHandlePropsProvider>
                  </div>
                )}
              </Draggable>
            ))}
            {provided.placeholder}
          </div>
        )}
      </Droppable>
    </DragDropContext>
  );
}

export default ToolsReorderList;
