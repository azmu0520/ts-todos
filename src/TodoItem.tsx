import type { Todo } from "./types/main";

interface TodoItemProps {
  todo: Todo;
  toggleTask: (id: string) => void;
  deleteTask: (id: string) => void;
}
function TodoItem({ todo, deleteTask, toggleTask }: TodoItemProps) {
  return (
    <li className={todo.completed ? "completed" : ""}>
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={() => toggleTask(todo.id)}
      />
      <span>{todo.text}</span>
      <button onClick={() => deleteTask(todo.id)}>Delete</button>
    </li>
  );
}

export default TodoItem;
