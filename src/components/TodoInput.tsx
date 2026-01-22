import { useState } from "react";

interface TodoInputProp {
  onAdd: (text: string) => void;
}

function TodoInput({ onAdd }: TodoInputProp) {
  const [input, setInput] = useState("");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!input.trim()) return;

    onAdd(input);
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
