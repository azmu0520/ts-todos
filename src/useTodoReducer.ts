import { useReducer } from "react";
import type { Todo, TodoActions } from "./types/main";

interface TodoState {
  todos: Todo[];
}

const initialState: TodoState = { todos: [] };

function todoReducer(state: TodoState, action: TodoActions): TodoState {
  switch (action.type) {
    case "ADD":
      return {
        todos: [
          ...state.todos,
          {
            id: Date.now().toString(),
            text: action.text,
            completed: false,
          },
        ],
      };
    case "TOGGLE":
      return {
        todos: state.todos.map((todo) =>
          todo.id === action.id
            ? { ...todo, completed: !todo.completed }
            : todo,
        ),
      };

    case "DELETE":
      return {
        todos: state.todos.filter((todo) => todo.id !== action.id),
      };

    case "EDIT":
      return {
        todos: state.todos.map((todo) =>
          todo.id === action.id ? { ...todo, text: action.text } : todo,
        ),
      };

    default:
      const _exhaustiveCheck: never = action;
      return state;
  }
}

export const useTodoReducer = () => {
  const [state, dispatch] = useReducer(todoReducer, initialState);

  const addTodo = (text: string) => {
    dispatch({ type: "ADD", text });
  };

  const toggleTodo = (id: string) => {
    dispatch({ type: "TOGGLE", id });
  };

  const deleteTodo = (id: string) => {
    dispatch({ type: "DELETE", id });
  };

  const editTodo = (id: string, text: string) => {
    dispatch({ type: "EDIT", id, text });
  };

  return {
    todos: state.todos,
    addTodo,
    toggleTodo,
    deleteTodo,
    editTodo,
  };
};
