import { draggable } from "@atlaskit/pragmatic-drag-and-drop/element/adapter";
import React, { useEffect, useRef, useState } from "react";
import { styled } from "styled-components";
import invariant from "tiny-invariant";
import type { CardContent } from "../model";

interface Props {
  columnId: number;
  content: CardContent;
}

export const Card: React.FC<Props> = (props) => {
  const { content } = props;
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
      {content.title}
    </SCard>
  );
};

const SCard = styled.div`
  display: flex;
  border: 1px dashed gray; /* TODO: review sizes, colors...*/
  padding: 5px 15px;
  background-color: white;
  width: 210px;
`;
