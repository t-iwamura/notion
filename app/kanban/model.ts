import type { TaskStatus } from "./api/kanban.api";

export interface CardContent {
  id: string;
  title: string;
}

export interface Column {
  id : number;
  name: TaskStatus;
  content: CardContent[];
}

export interface KanbanContent {
  columns: Column[];
}

export const createDefaultKanbanContent = (): KanbanContent => ({
  columns: [],
})