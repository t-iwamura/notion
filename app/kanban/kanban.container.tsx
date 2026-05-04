import { monitorForElements } from "@atlaskit/pragmatic-drag-and-drop/element/adapter";
import React from "react";
import { styled } from "styled-components";
import { loadKanbanContent } from "./api";
import { Column } from "./components";
import { moveCard } from "./kanban.business";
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
        const destinationCardId = destination.data.cardId as number;

        // Also here we ensure we are working with the latest state
        setKanbanContent((kanbanContent) =>
          moveCard(
            card,
            { columnId, cardId: destinationCardId },
            kanbanContent,
          ),
        );
      },
    });
  }, [kanbanContent]);

  return (
    <SContainer>
      {kanbanContent.columns.map((column) => (
        <Column
          key={column.id}
          name={column.name}
          content={column.content}
          columnId={column.id}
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
