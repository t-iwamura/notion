import React, { useRef, useState } from "react";
import { styled } from "styled-components";
import type { TaskStatus } from "../api/kanban.api";
import type { CardContent } from "../model";
import { Card } from "./card.component";
import { DropZone } from "./dropzone.component";

interface Props {
  columnId: number;
  name: TaskStatus;
  content: CardContent[];
  onAddCard: (name: string) => void;
  onDeleteCard: (cardId: string) => void;
  onRenameCard: (cardId: string, newTitle: string) => Promise<void>;
}

const STATUS_PALETTE: Record<
  TaskStatus,
  { surface: string; chipBg: string; accent: string }
> = {
  "Not started": { surface: "#fbeeec", chipBg: "#f5d0cd", accent: "#8f3a30" },
  "In progress": { surface: "#fdf5db", chipBg: "#f3d99c", accent: "#8a5a1a" },
  Completed: { surface: "#edf3ea", chipBg: "#cbe0c5", accent: "#3f6a3f" },
};

const NewCardInput: React.FC<{
  onSubmit: (name: string) => void;
  onCancel: () => void;
}> = ({ onSubmit, onCancel }) => {
  const [value, setValue] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const submitted = useRef(false);

  React.useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && value.trim()) {
      submitted.current = true;
      onSubmit(value.trim());
    } else if (e.key === "Escape") {
      submitted.current = true;
      onCancel();
    }
  };

  const handleBlur = () => {
    if (submitted.current) return;
    if (value.trim()) {
      onSubmit(value.trim());
    } else {
      onCancel();
    }
  };

  return (
    <SInput
      ref={inputRef}
      value={value}
      onChange={(e) => setValue(e.target.value)}
      onKeyDown={handleKeyDown}
      onBlur={handleBlur}
      placeholder="Card name..."
    />
  );
};

export const Column: React.FC<Props> = (props) => {
  const { columnId, name, content, onAddCard, onDeleteCard, onRenameCard } =
    props;
  const [isAdding, setIsAdding] = useState(false);

  const handleSubmit = (cardName: string) => {
    onAddCard(cardName);
    setIsAdding(false);
  };

  return (
    <SContainer $status={name}>
      <STitle $status={name}>{name}</STitle>
      <DropZone columnId={columnId} cardId={content[0]?.id ?? null} />
      {content.map((card, i) => (
        <React.Fragment key={card.id}>
          <Card
            content={card}
            columnId={columnId}
            onDelete={() => onDeleteCard(card.id)}
            onRename={(newTitle) => onRenameCard(card.id, newTitle)}
          />
          <DropZone columnId={columnId} cardId={content[i + 1]?.id ?? null} />
        </React.Fragment>
      ))}
      {isAdding ? (
        <NewCardInput
          onSubmit={handleSubmit}
          onCancel={() => setIsAdding(false)}
        />
      ) : (
        <SAddButton $status={name} onClick={() => setIsAdding(true)}>
          + New card
        </SAddButton>
      )}
    </SContainer>
  );
};

const SContainer = styled.div<{ $status: TaskStatus }>`
  display: flex;
  flex-direction: column;
  row-gap: 5px;
  align-items: center;
  width: 250px; /* TODO: relative sizes or media queries?*/
  height: 100vh; /* TODO: review height, shouldn't be 100vh*/
  overflow: hidden; /*TODO: scroll? */
  padding: 8px 0;
  border-radius: 6px;
  background-color: ${(p) => STATUS_PALETTE[p.$status].surface};
  color: black;
`;

const STitle = styled.h4<{ $status: TaskStatus }>`
  align-self: flex-start;
  margin: 0 0 0 20px;
  display: inline-block;
  padding: 2px 8px;
  border-radius: 4px;
  font-size: 13px;
  font-weight: 600;
  background-color: ${(p) => STATUS_PALETTE[p.$status].chipBg};
  color: ${(p) => STATUS_PALETTE[p.$status].accent};
`;

const SAddButton = styled.button<{ $status: TaskStatus }>`
  width: 210px;
  padding: 4px 8px;
  text-align: left;
  background: transparent;
  border: none;
  color: ${(p) => STATUS_PALETTE[p.$status].accent};
  cursor: pointer;
  font-size: 14px;

  &:hover {
    background-color: rgba(0, 0, 0, 0.04);
  }
`;

const SInput = styled.input`
  width: 210px;
  padding: 5px 15px;
  border: 1px solid #4a90d9;
  border-radius: 3px;
  font-size: 14px;
  outline: none;
  box-sizing: border-box;
`;
