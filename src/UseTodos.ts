import { useState } from "react";
import type { Todo } from "./types/main";

interface useTodosReturn {
  todos: Todo[];
  onAdd: (text: string) => void;
  toggleTodo: (id: string) => void;
  deleteTodo: (id: string) => void;
  editTodo: (id: string, text: string) => void;
}

export function useTodos(): useTodosReturn {
  const [todos, setTodos] = useState<Todo[]>([]);

  const onAdd = (text: string) => {
    if (!text?.trim()) return;

    const newTodo: Todo = {
      id: Date.now().toString(),
      text: text,
      completed: false,
    };

    setTodos([...todos, newTodo]);
  };

  const toggleTodo = (id: string) => {
    setTodos(
      todos.map((todo) =>
        todo.id == id ? { ...todo, completed: !todo.completed } : todo,
      ),
    );
  };

  const deleteTodo = (id: string) => {
    setTodos(todos.filter((i) => i.id !== id));
  };

  const editTodo = (id: string, text: string) => {
    setTodos(
      todos.map((item) => (item.id == id ? { ...item, text: text } : item)),
    );
  };

  return {
    todos,
    onAdd,
    toggleTodo,
    deleteTodo,
    editTodo,
  };
}
