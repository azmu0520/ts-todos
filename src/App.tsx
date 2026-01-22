import { useState } from "react";
import "./App.css";
import type { FilterType } from "./types/main";
import TodoInput from "./TodoInput";
import TodoFilters from "./TodoFilters";
import TodoList from "./TodoList";
import { useTodos } from "./UseTodos";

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

      <TodoInput addNewTask={onAdd} />

      <TodoFilters currentFilter={filter} onFilterChange={setFilter} />

      <TodoList
        todos={filteredTodos}
        toggleTask={toggleTodo}
        deleteTask={deleteTodo}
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
