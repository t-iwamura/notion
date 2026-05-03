import React from "react";
import { styled } from "styled-components";
import { Column } from "./column/column.component";
import { loadKanbanContent } from "./kanban.api";
import type { KanbanContent } from "./model";
import { createDefaultKanbanContent } from "./model";

export const KanbanContainer: React.FC = () => {
  const [kanbanContent, setKanbanContent] = React.useState<KanbanContent>(
    createDefaultKanbanContent(),
  );

  React.useEffect(() => {
    loadKanbanContent().then((content) => setKanbanContent(content));
  }, []);

  return (
    <SContainer>
      {kanbanContent.columns.map((column) => (
        <Column key={column.id} name={column.name} content={column.content} />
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
