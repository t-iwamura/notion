import React, { useRef, useState } from "react";
import { styled } from "styled-components";
import type { CardContent } from "../model";
import { Card } from "./card.component";
import { DropZone } from "./dropzone.component";

interface Props {
  columnId: number;
  name: string;
  content: CardContent[];
  onAddCard: (name: string) => void;
  onDeleteCard: (cardId: string) => void;
  onRenameCard: (cardId: string, newTitle: string) => Promise<void>;
}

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
    <SContainer>
      <STitle>{name}</STitle>
      <DropZone columnId={columnId} cardId={content[0]?.id ?? null} />
      {content.map((card, i) => (
        <React.Fragment key={card.id}>
          <Card
            content={card}
            columnId={columnId}
            onDelete={() => onDeleteCard(card.id)}
            onRename={(newTitle) => onRenameCard(card.id, newTitle)}
          />
          <DropZone
            columnId={columnId}
            cardId={content[i + 1]?.id ?? null}
          />
        </React.Fragment>
      ))}
      {isAdding ? (
        <NewCardInput
          onSubmit={handleSubmit}
          onCancel={() => setIsAdding(false)}
        />
      ) : (
        <SAddButton onClick={() => setIsAdding(true)}>+ New card</SAddButton>
      )}
    </SContainer>
  );
};

const SContainer = styled.div`
  display: flex;
  flex-direction: column;
  row-gap: 5px;
  align-items: center;
  width: 250px; /* TODO: relative sizes or media queries?*/
  height: 100vh; /* TODO: review height, shouldn't be 100vh*/
  overflow: hidden; /*TODO: scroll? */
  border: 1px solid rgb(4, 1, 19); /* TODO: Theme colors, variables, CSS API? */
  background-color: aliceblue;
  color: black;
`;

const STitle = styled.h4`
  width: 210px;
  text-align: left;
  margin: 0;
`;

const SAddButton = styled.button`
  width: 210px;
  padding: 5px 15px;
  text-align: left;
  background: none;
  border: 1px dashed gray;
  border-radius: 3px;
  color: gray;
  cursor: pointer;
  font-size: 14px;

  &:hover {
    background-color: rgba(0, 0, 0, 0.05);
    color: black;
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
