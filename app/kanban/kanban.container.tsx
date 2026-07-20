import { monitorForElements } from "@atlaskit/pragmatic-drag-and-drop/element/adapter";
import React from "react";
import { styled } from "styled-components";
import {
  createTask,
  deleteTask,
  loadKanbanContent,
  updateTaskStatus,
} from "./api";
import { Column } from "./components";
import { appendCard, moveCard, removeCardFromColumn } from "./kanban.business";
import type { CardContent, KanbanContent } from "./model";
import { createDefaultKanbanContent } from "./model";

export const KanbanContainer: React.FC = () => {
  const [kanbanContent, setKanbanContent] = React.useState<KanbanContent>(
    createDefaultKanbanContent(),
  );

  React.useEffect(() => {
    loadKanbanContent().then((content) => setKanbanContent(content));
  }, []);

  React.useEffect(() => {
    return monitorForElements({
      onDrop({ source, location }) {
        const destination = location.current.dropTargets[0];
        if (!destination) {
          // if dropped outside any target
          return;
        }

        const card = source.data.card as CardContent;
        const columnId = destination.data.columnId as number;
        const destinationCardId = destination.data.cardId as string | null;

        // Also here we ensure we are working with the latest state
        setKanbanContent((kanbanContent) =>
          moveCard(
            card,
            { columnId, cardId: destinationCardId },
            kanbanContent,
          ),
        );

        // column の id→name 対応は列自体が移動しないため closed-over kanbanContent で安全に参照できる
        // （stale closure はあるが影響しない: 列構造は静的）
        // TODO: 高速連続 drop 時にリクエスト順序が逆転する可能性あり（AbortController は今回スコープ外）
        const column = kanbanContent.columns.find((c) => c.id === columnId);
        if (column) {
          updateTaskStatus(card.id, column.name).catch((err) => {
            // TODO: UI rollback on failure — currently optimistic update only
            console.error("Failed to persist card move:", err);
          });
        }
      },
    });
  }, [kanbanContent]);

  const handleAddCard = React.useCallback(
    async (columnId: number, columnName: string, cardName: string) => {
      const created = await createTask(cardName, columnName);
      const newCard: CardContent = { id: created._id, title: cardName };
      setKanbanContent((prev) => appendCard(newCard, columnId, prev));
    },
    [],
  );

  const handleDeleteCard = React.useCallback(async (cardId: string) => {
    await deleteTask(cardId);
    setKanbanContent((prev) =>
      removeCardFromColumn({ id: cardId, title: "" }, prev),
    );
  }, []);

  return (
    <SContainer>
      {kanbanContent.columns.map((column) => (
        <Column
          key={column.id}
          name={column.name}
          content={column.content}
          columnId={column.id}
          onAddCard={(cardName) =>
            handleAddCard(column.id, column.name, cardName)
          }
          onDeleteCard={handleDeleteCard}
        />
      ))}
    </SContainer>
  );
};

const SContainer = styled.div`
  display: flex;
  flex-direction: row;
  flex: 1;
  column-gap: 5px;
  min-width: 0;
  width: 100%;
  height: 100%;
  overflow: hidden;
  border: 1px solid rgb(89, 118, 10);
  background-color: burlywood;
`;
