import { draggable } from "@atlaskit/pragmatic-drag-and-drop/element/adapter";
import React, { useEffect, useRef } from "react";
import { styled } from "styled-components";
import type { CardContent } from "../model";

interface Props {
  content: CardContent;
}

export const Card: React.FC<Props> = (props) => {
  const { content } = props;

  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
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
