import type { Todo } from "./types/main";

interface StrictTodoProps {
  todo: Todo;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

type FlexibleTodoProps = Partial<StrictTodoProps> & { id: string };

export default function FlexibleTodoItem({
  todo,
  onToggle,
  onDelete,
  id,
}: FlexibleTodoProps) {
  // Now todo, onToggle, onDelete are all optional
  // But id is required!

  return <div>Todo ID: {id}</div>;
}
