export interface CardContent {
  id: string;
  title: string;
}

export interface Column {
  id : number;
  name: string;
  content: CardContent[];
}

export interface KanbanContent {
  columns: Column[];
}

export const createDefaultKanbanContent = (): KanbanContent => ({
  columns: [],
})