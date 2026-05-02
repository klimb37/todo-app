import { useState } from "react";

function TaskItem({ data, onDelete, onToggle, onEdit }) {
  const [editing, setEditing] = useState(false);
  const [text, setText] = useState(data.title);

  function save() {
    if (!text.trim()) return;
    onEdit(data.id, text);
    setEditing(false);
  }

  return (
    <li className="item">
      <input
        type="checkbox"
        checked={data.done}
        onChange={() => onToggle(data.id)}
      />

      {editing ? (
        <>
          <input
            className="edit-input"
            value={text}
            onChange={(e) => setText(e.target.value)}
          />
          <button className="btn save" onClick={save}>
            Save
          </button>
        </>
      ) : (
        <>
          <span className={data.done ? "done" : ""}>
            {data.title}
          </span>

          <button
            className="btn edit"
            onClick={() => setEditing(true)}
          >
            Edit
          </button>
        </>
      )}

      <button
        className="btn delete"
        onClick={() => onDelete(data.id)}
      >
        ✕
      </button>
    </li>
  );
}

export default TaskItem;