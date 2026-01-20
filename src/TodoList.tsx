import TodoItem from "./TodoItem";
import type { Todo } from "./types/main";

interface TodoListProp {
  todos: Todo[];
  toggleTask: (id: string) => void;
  deleteTask: (id: string) => void;
}

function TodoList({ todos, toggleTask, deleteTask }: TodoListProp) {
  if (todos.length === 0) {
    return <p style={{ textAlign: "center", color: "#999" }}>No todos yet!</p>;
  }
  return (
    <ul className="todo-list">
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          toggleTask={toggleTask}
          deleteTask={deleteTask}
        />
      ))}
    </ul>
  );
}

export default TodoList;
