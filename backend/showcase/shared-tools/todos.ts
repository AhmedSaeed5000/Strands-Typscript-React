// ADDED: state.ts imports `manageTodosImpl` / `BoardTodo` from "../../shared-tools/todos",
// never shown. Stand-in: gives each todo an id and a pending/completed status.
import { randomUUID } from "node:crypto";

export type BoardTodo = Record<string, unknown> & {
  id: string;
  title: string;
  status: "pending" | "completed";
};

export function manageTodosImpl(todos: Record<string, unknown>[]): BoardTodo[] {
  return todos.map((todo) => ({
    ...todo,
    id: typeof todo.id === "string" && todo.id ? todo.id : randomUUID(),
    title: String(todo.title ?? ""),
    status: todo.status === "completed" || todo.completed === true ? "completed" : "pending",
  }));
}
