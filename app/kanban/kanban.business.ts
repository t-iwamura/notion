import { produce } from "immer";
import type { CardContent, Column, KanbanContent } from "./model";

// Just vanilla TypeScript, no React or Pragmatic Drag and Drop here
// This could be implemented in a more optimal way

const removeCardFromColumn = (
  card: CardContent,
  kanbanContent: KanbanContent,
): KanbanContent => {
  const newColumns = kanbanContent.columns.map((column) => {
    const newContent = column.content.filter((c) => c.id !== card.id);

    return {
      ...column,
      content: newContent,
    };
  });

  return {
    ...kanbanContent,
    columns: newColumns,
  };
};

const dropCardAfter = (
  origincard: CardContent,
  destinationCardId: string,
  destinationColumn: Column,
): Column => {
  return produce(destinationColumn, (draft) => {
    const index = draft.content.findIndex(
      (card) => card.id === destinationCardId,
    );
    draft.content.splice(index, 0, origincard);
  });
};

const addCardToColumn = (
  card: CardContent,
  dropArgs: DropArgs,
  kanbanContent: KanbanContent,
): KanbanContent => {
  const newColumns = kanbanContent.columns.map((column) => {
    if (column.id === dropArgs.columnId) {
      return dropCardAfter(card, dropArgs.cardId, column);
    }
    return column;
  });

  return {
    ...kanbanContent,
    columns: newColumns,
  };
};

export const appendCard = (
  card: CardContent,
  columnId: number,
  kanbanContent: KanbanContent,
): KanbanContent => {
  return produce(kanbanContent, (draft) => {
    const column = draft.columns.find((c) => c.id === columnId);
    if (column) {
      column.content.push(card);
    }
  });
};

type DropArgs = { columnId: number; cardId: string };

export const moveCard = (
  card: CardContent,
  dropArgs: DropArgs,
  kanbanContent: KanbanContent,
): KanbanContent => {
  const newKanbanContent = removeCardFromColumn(card, kanbanContent);
  return addCardToColumn(card, dropArgs, newKanbanContent);
};
