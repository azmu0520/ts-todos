import { useState } from "react";
import type { FilterType } from "./types";
import { useTodos } from "./hooks/UseTodos";
// import { useTodoReducer } from './hooks/useTodoReducer'; // Alternative!
import TodoInput from "./components/TodoInput";
import TodoFilters from "./components/TodoFilters";
import TodoList from "./components/TodoList";
import "./App.css";

function AppWithHooks() {
  const { todos, onAdd, toggleTodo, deleteTodo } = useTodos();

  const [filter, setFilter] = useState<FilterType>("all");

  // Filter logic
  const filteredTodos = todos.filter((todo) => {
    if (filter === "active") return !todo.completed;
    if (filter === "completed") return todo.completed;
    return true;
  });

  return (
    <div className="app">
      <h1>Todo App - Custom Hooks</h1>

      <TodoInput onAdd={onAdd} />

      <TodoFilters currentFilter={filter} onFilterChange={setFilter} />

      <TodoList
        todos={filteredTodos}
        toggleTodo={toggleTodo}
        deleteTodo={deleteTodo}
      />

      <div style={{ textAlign: "center", marginTop: "20px", color: "#999" }}>
        <p>
          Total: {todos.length} | Active:{" "}
          {todos.filter((t) => !t.completed).length} | Completed:{" "}
          {todos.filter((t) => t.completed).length}
        </p>
      </div>
    </div>
  );
}

export default AppWithHooks;
