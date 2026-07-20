import type { KanbanContent } from "../model";

const COLUMNS = [
  { id: 1, name: "Backlog" },
  { id: 2, name: "Doing" },
  { id: 3, name: "Done" },
];

export const loadKanbanContent = async (): Promise<KanbanContent> => {
  const response = await fetch("http://localhost:3000/api/tasks");
  if (!response.ok) {
    throw new Error("Failed to load tasks");
  }
  const tasks: Array<{ _id: string; name: string; status: string }> =
    await response.json();

  const columns = COLUMNS.map((col) => ({
    ...col,
    content: tasks
      .filter((task) => task.status === col.name)
      .map((task) => ({ id: task._id, title: task.name })),
  }));

  return { columns };
};

export const updateTaskStatus = async (
  id: string,
  status: string,
): Promise<void> => {
  const response = await fetch(`http://localhost:3000/api/tasks/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ status }),
  });
  if (!response.ok) {
    const body = await response.text();
    throw new Error(`Failed to update task status: ${response.status} ${body}`);
  }
};

export const updateTaskName = async (
  id: string,
  name: string,
): Promise<void> => {
  const response = await fetch(`http://localhost:3000/api/tasks/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name }),
  });
  if (!response.ok) {
    const body = await response.text();
    throw new Error(`Failed to update task name: ${response.status} ${body}`);
  }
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

export const deleteTask = async (id: string): Promise<void> => {
  const response = await fetch(`http://localhost:3000/api/tasks/${id}`, {
    method: "DELETE",
  });
  if (!response.ok) {
    const body = await response.text();
    throw new Error(`Failed to delete task: ${response.status} ${body}`);
  }
};
