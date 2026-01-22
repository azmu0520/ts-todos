import { useState } from "react";
import "./App.css";
import type { FilterType } from "./types";
import TodoInput from "./components/TodoInput";
import TodoFilters from "./components/TodoFilters";
import TodoList from "./components/TodoList";
import { useTodos } from "./hooks/UseTodos";

function App() {
  const [filter, setFilter] = useState<FilterType>("all");
  const { todos, onAdd, toggleTodo, deleteTodo } = useTodos();

  const filteredTodos = todos.filter((todo) => {
    if (filter === "active") return !todo.completed;
    if (filter === "completed") return todo.completed;
    return true;
  });

  return (
    <div className="app">
      <h1>Todo App - TypeScript Edition</h1>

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

export default App;
