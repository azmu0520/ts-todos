import { useState } from "react";
import "./App.css";
import type { FilterType, Todo } from "./types/main";
import TodoInput from "./TodoInput";
import TodoFilters from "./TodoFilters";
import TodoList from "./TodoList";

function App() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [filter, setFilter] = useState<FilterType>("all");
  const [input, setInput] = useState("");

  const addNewTask = (text: string) => {
    if (!input?.trim()) return;

    const newTodo: Todo = {
      id: Date.now().toString(),
      text: text,
      completed: false,
    };

    setTodos([...todos, newTodo]);
    setInput("");
  };

  const toggleTask = (id: string) => {
    setTodos(
      todos.map((todo) =>
        todo.id == id ? { ...todo, completed: !todo.completed } : todo,
      ),
    );
  };

  const deleteTask = (id: string) => {
    setTodos(todos.filter((i) => i.id !== id));
  };

  const handleFilterChange = (newFilter: FilterType) => {
    setFilter(newFilter);
  };

  return (
    <div className="app">
      <h1>Todo App - TypeScript Edition</h1>

      <TodoInput addNewTask={addNewTask} />

      <TodoFilters currentFilter={filter} onFilterChange={handleFilterChange} />

      <TodoList todos={todos} toggleTask={toggleTask} deleteTask={deleteTask} />
    </div>
  );
}

export default App;
