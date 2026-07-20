import { draggable } from "@atlaskit/pragmatic-drag-and-drop/element/adapter";
import React, { useEffect, useRef, useState } from "react";
import { styled } from "styled-components";
import invariant from "tiny-invariant";
import type { CardContent } from "../model";

interface Props {
  columnId: number;
  content: CardContent;
  onDelete: () => void;
  onRename: (newTitle: string) => Promise<void>;
}

const TitleEditor: React.FC<{
  initialValue: string;
  onCommit: (newTitle: string) => Promise<void>;
  onCancel: () => void;
}> = ({ initialValue, onCommit, onCancel }) => {
  const [value, setValue] = useState(initialValue);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const submitted = useRef(false);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const commit = async (newTitle: string) => {
    if (newTitle === initialValue) {
      onCancel();
      return;
    }
    setIsSubmitting(true);
    try {
      await onCommit(newTitle);
    } catch (err) {
      console.error("Failed to rename card:", err);
      setIsSubmitting(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && value.trim()) {
      submitted.current = true;
      commit(value.trim());
    } else if (e.key === "Escape") {
      submitted.current = true;
      onCancel();
    }
  };

  const handleBlur = () => {
    if (submitted.current) return;
    if (value.trim()) {
      commit(value.trim());
    } else {
      onCancel();
    }
  };

  return (
    <SEditInput
      ref={inputRef}
      value={value}
      disabled={isSubmitting}
      draggable={false}
      onChange={(e) => setValue(e.target.value)}
      onKeyDown={handleKeyDown}
      onBlur={handleBlur}
      onPointerDown={(e) => e.stopPropagation()}
      onDragStart={(e) => e.stopPropagation()}
    />
  );
};

export const Card: React.FC<Props> = (props) => {
  const { content, onDelete, onRename } = props;
  const [dragging, setDragging] = useState<boolean>(false);
  const [isEditing, setIsEditing] = useState<boolean>(false);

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

  const handleCommit = async (newTitle: string) => {
    await onRename(newTitle);
    setIsEditing(false);
  };

  return (
    <SCard
      ref={ref}
      style={{
        opacity: dragging ? 0.4 : 1,
      }}
    >
      {isEditing ? (
        <TitleEditor
          initialValue={content.title}
          onCommit={handleCommit}
          onCancel={() => setIsEditing(false)}
        />
      ) : (
        <SCardTitle onClick={() => setIsEditing(true)}>
          {content.title}
        </SCardTitle>
      )}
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
  cursor: text;
`;

const SEditInput = styled.input`
  flex: 1;
  min-width: 0;
  font: inherit;
  padding: 0;
  border: 1px solid #4a90d9;
  background: white;
  outline: none;
  box-sizing: border-box;
`;

const SCard = styled.div`
  position: relative;
  display: flex;
  border: 1px dashed gray; /* TODO: review sizes, colors...*/
  padding: 5px 15px;
  background-color: white;
  width: 210px;

  &:hover ${SDeleteButton}, &:focus-within ${SDeleteButton} {
    opacity: 1;
  }
`;
