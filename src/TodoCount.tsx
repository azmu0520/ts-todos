interface TodoCountProps {
  total?: number;
  completed?: number;
  prefix?: string;
}

function TodoCount({
  total = 0,
  completed = 0,
  prefix = "You have",
}: TodoCountProps) {
  const remaining = total - completed;

  return (
    <div className="todo-count">
      <p>
        {prefix} {total} {total === 1 ? "task" : "tasks"}, {completed}{" "}
        completed, {remaining} remaining
      </p>
    </div>
  );
}

export default TodoCount;
