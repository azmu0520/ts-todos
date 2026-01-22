import TodoItem from "./TodoItem";
import type { Todo } from "../types";

interface TodoListProp {
  todos: Todo[];
  toggleTodo: (id: string) => void;
  deleteTodo: (id: string) => void;
}

function TodoList({ todos, toggleTodo, deleteTodo }: TodoListProp) {
  if (todos.length === 0) {
    return <p style={{ textAlign: "center", color: "#999" }}>No todos yet!</p>;
  }
  return (
    <ul className="todo-list">
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          toggleTodo={toggleTodo}
          deleteTodo={deleteTodo}
        />
      ))}
    </ul>
  );
}

export default TodoList;
