import { useState } from "react";
import type { Todo } from "../types";

interface TodoItemEditableProps {
  todo: Todo;
  toggleTodo: (id: string) => void;
  onDelete: (id: string) => void;
  onEdit?: (id: string, text: string) => void;
  showControls?: boolean;
  className?: string;
}

function TodoItemEditable({
  todo,
  toggleTodo,
  onDelete,
  onEdit,
  showControls = false,
  className = "",
}: TodoItemEditableProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);

  const handleSave = () => {
    if (onEdit && editText.trim()) {
      onEdit(todo.id, editText);
      setIsEditing(false);
    }
  };

  return (
    <li className={`${todo.completed ? "completed" : ""} ${className}`}>
      {isEditing ? (
        <>
          <input
            type="text"
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
          />
          <button onClick={handleSave}>Save</button>
          <button onClick={() => setIsEditing(false)}>Cancel</button>
        </>
      ) : (
        <>
          <input
            type="checkbox"
            checked={todo.completed}
            onChange={() => toggleTodo(todo.id)}
          />
          <span>{todo.text}</span>

          {showControls && (
            <>
              {onEdit && ( // 🎯 Only show Edit if onEdit function exists
                <button onClick={() => setIsEditing(true)}>Edit</button>
              )}
              <button onClick={() => onDelete(todo.id)}>Delete</button>
            </>
          )}
        </>
      )}
    </li>
  );
}

export default TodoItemEditable;
