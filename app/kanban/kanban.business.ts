import { produce } from "immer";
import type { CardContent, Column, KanbanContent } from "./model";

// Just vanilla TypeScript, no React or Pragmatic Drag and Drop here
// This could be implemented in a more optimal way

export const removeCardFromColumn = (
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
  destinationCardId: string | null,
  destinationColumn: Column,
): Column => {
  return produce(destinationColumn, (draft) => {
    if (destinationCardId === null) {
      draft.content.push(origincard);
      return;
    }
    const index = draft.content.findIndex(
      (card) => card.id === destinationCardId,
    );
    if (index === -1) {
      draft.content.push(origincard);
      return;
    }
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

export const renameCard = (
  cardId: string,
  newTitle: string,
  kanbanContent: KanbanContent,
): KanbanContent =>
  produce(kanbanContent, (draft) => {
    for (const col of draft.columns) {
      const card = col.content.find((c) => c.id === cardId);
      if (card) {
        card.title = newTitle;
        return;
      }
    }
  });

type DropArgs = { columnId: number; cardId: string | null };

export const moveCard = (
  card: CardContent,
  dropArgs: DropArgs,
  kanbanContent: KanbanContent,
): KanbanContent => {
  if (dropArgs.cardId === card.id) return kanbanContent;
  const newKanbanContent = removeCardFromColumn(card, kanbanContent);
  return addCardToColumn(card, dropArgs, newKanbanContent);
};
