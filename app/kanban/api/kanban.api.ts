import type { KanbanContent } from "../model";
import { mockData } from "../mock-data";

export const loadKanbanContent = async (): Promise<KanbanContent> => {
  return mockData;
};

export const createTask = async (
  name: string,
  status: string,
): Promise<{ _id: string; name: string; status: string }> => {
  const response = await fetch("http://localhost:3000/api/tasks", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, status }),
  });
  if (!response.ok) {
    throw new Error("Failed to create task");
  }
  return response.json();
};
