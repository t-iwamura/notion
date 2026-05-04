import { draggable } from "@atlaskit/pragmatic-drag-and-drop/element/adapter";
import React, { useEffect, useRef } from "react";
import { styled } from "styled-components";
import invariant from "tiny-invariant";
import type { CardContent } from "../model";

interface Props {
  content: CardContent;
}

export const Card: React.FC<Props> = (props) => {
  const { content } = props;

  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;

    // Add this to prevent TypeScript in strict mode from complaining about null
    // in the call to draggable({ element: el });
    invariant(el);

    return draggable({
      element: el,
    });
  }, []);

  return <SCard ref={ref}>{content.title}</SCard>;
};

const SCard = styled.div`
  display: flex;
  border: 1px dashed gray; /* TODO: review sizes, colors...*/
  padding: 5px 15px;
  background-color: white;
  width: 210px;
`;
