import { dropTargetForElements } from "@atlaskit/pragmatic-drag-and-drop/element/adapter";
import React, { useEffect, useRef, useState } from "react";
import { styled } from "styled-components";
import invariant from "tiny-invariant";

interface Props {
  columnId: number;
  cardId: string | null;
}

export const DropZone: React.FC<Props> = (props) => {
  const { columnId, cardId } = props;
  const [isDraggedOver, setIsDraggedOver] = useState(false);

  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    invariant(el);

    return dropTargetForElements({
      element: el,
      getData: () => ({ columnId, cardId }),
      onDragEnter: () => setIsDraggedOver(true),
      onDragLeave: () => setIsDraggedOver(false),
      onDrop: () => setIsDraggedOver(false),
    });
  }, [columnId, cardId]);

  return <SDropZone ref={ref} $isDraggedOver={isDraggedOver} />;
};

const SDropZone = styled.div<{ $isDraggedOver: boolean }>`
  width: 210px;
  height: ${({ $isDraggedOver }) => ($isDraggedOver ? "16px" : "8px")};
  background-color: ${({ $isDraggedOver }) =>
    $isDraggedOver ? "#4a90d9" : "transparent"};
  border-radius: 3px;
  transition: height 0.1s ease, background-color 0.1s ease;
`;
