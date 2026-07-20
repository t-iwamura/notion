import { draggable } from "@atlaskit/pragmatic-drag-and-drop/element/adapter";
import React, { useEffect, useRef, useState } from "react";
import { styled } from "styled-components";
import invariant from "tiny-invariant";
import type { CardContent } from "../model";

interface Props {
  columnId: number;
  content: CardContent;
  onDelete: () => void;
}

export const Card: React.FC<Props> = (props) => {
  const { content, onDelete } = props;
  const [dragging, setDragging] = useState<boolean>(false);

  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;

    // Add this to prevent TypeScript in strict mode from complaining about null
    // in the call to draggable({ element: el });
    invariant(el);

    return draggable({
      element: el,
      getInitialData: () => ({ card: content }),
      onDragStart: () => setDragging(true),
      onDrop: () => setDragging(false),
    });
  }, []);

  return (
    <SCard
      ref={ref}
      style={{
        opacity: dragging ? 0.4 : 1,
      }}
    >
      <SCardTitle>{content.title}</SCardTitle>
      <SDeleteButton
        type="button"
        aria-label={`Delete card: ${content.title}`}
        draggable={false}
        onPointerDown={(e) => e.stopPropagation()}
        onDragStart={(e) => e.stopPropagation()}
        onClick={(e) => {
          e.stopPropagation();
          onDelete();
        }}
      >
        ×
      </SDeleteButton>
    </SCard>
  );
};

const SDeleteButton = styled.button`
  position: absolute;
  top: 3px;
  right: 3px;
  width: 18px;
  height: 18px;
  padding: 0;
  line-height: 1;
  font-size: 14px;
  color: gray;
  background: white;
  border: 1px solid gray;
  border-radius: 3px;
  cursor: pointer;
  opacity: 0;
  transition: opacity 0.1s ease;

  &:hover {
    color: black;
    border-color: black;
  }

  &:focus-visible {
    opacity: 1;
    outline: 2px solid #4a90d9;
    outline-offset: 1px;
  }
`;

const SCardTitle = styled.span`
  flex: 1;
  min-width: 0;
`;

const SCard = styled.div`
  position: relative;
  display: flex;
  border: 1px dashed gray; /* TODO: review sizes, colors...*/
  padding: 5px 15px;
  background-color: white;
  width: 210px;

  &:hover ${SDeleteButton},
  &:focus-within ${SDeleteButton} {
    opacity: 1;
  }
`;
