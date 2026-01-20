import { useState } from "react";

interface TodoInputProp {
  addNewTask: (text: string) => void;
}

function TodoInput({ addNewTask }: TodoInputProp) {
  const [input, setInput] = useState("");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!input.trim()) return;

    addNewTask(input);
    setInput("");
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInput(e.target.value);
  };
  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        value={input}
        onChange={handleInputChange}
        placeholder="What is new Task"
      />

      <button type="submit">Add</button>
    </form>
  );
}

export default TodoInput;
