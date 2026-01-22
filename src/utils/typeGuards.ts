import type { Todo } from "../types";

export function isTodo(obj: any): obj is Todo {
  return (
    obj &&
    typeof obj === "object" &&
    typeof obj.id === "string" &&
    typeof obj.text === "string" &&
    typeof obj.completed === "boolean"
  );
}

export function loadTodosFromStorage(): Todo[] {
  try {
    const stored = localStorage.getItem("todos");
    if (!stored) return [];

    const parsed = JSON.parse(stored);

    if (Array.isArray(parsed) && parsed.every(isTodo)) {
      return parsed;
    }

    return [];
  } catch {
    return [];
  }
}

export function isTodoArray(arr: any): arr is Todo[] {
  return Array.isArray(arr) && arr.every(isTodo);
}

export function getTodoText(todo: Todo | null | undefined): string {
  if (todo) {
    return todo.text;
  }
  return "No todo";
}

interface SuccessResponse {
  success: true;
  data: Todo[];
}

interface ErrorResponse {
  success: false;
  error: string;
}

export type ApiResponse = SuccessResponse | ErrorResponse;

export function handleApiResponse(response: ApiResponse): Todo[] {
  if (response.success) {
    // ✅ TypeScript knows it's SuccessResponse!
    return response.data;
  } else {
    // ✅ TypeScript knows it's ErrorResponse!
    console.error("API Error:", response.error);
    return [];
  }
}
