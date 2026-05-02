import { useState } from "react";

function TaskForm({ onAdd }) {
  const [value, setValue] = useState("");

  function submit(e) {
    e.preventDefault();
    if (!value.trim()) return;

    onAdd(value);
    setValue("");
  }

  return (
    <form className="form" onSubmit={submit}>
      <input
        className="input"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder="New task..."
      />
      <button className="btn add">Add</button>
    </form>
  );
}

export default TaskForm;