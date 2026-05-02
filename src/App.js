import { useState } from "react";
import "./App.css";

import TaskForm from "./TaskForm";
import TaskItem from "./TaskItem";
import TaskFilter from "./TaskFilter";

function App() {
  const [list, setList] = useState([]);
  const [mode, setMode] = useState("all");

  function addNewTask(title) {
    setList([
      ...list,
      { id: Date.now(), title, done: false }
    ]);
  }

  function removeTask(id) {
    setList(list.filter(item => item.id !== id));
  }

  function switchTask(id) {
    setList(
      list.map(item =>
        item.id === id
          ? { ...item, done: !item.done }
          : item
      )
    );
  }

  function editTask(id, newTitle) {
    setList(
      list.map(item =>
        item.id === id
          ? { ...item, title: newTitle }
          : item
      )
    );
  }

  const filtered = list.filter(item => {
    if (mode === "active") return !item.done;
    if (mode === "done") return item.done;
    return true;
  });

  return (
    <div className="wrapper">
      <h1>Task Manager</h1>

      <TaskForm onAdd={addNewTask} />

      <TaskFilter setMode={setMode} mode={mode} />

      <ul className="list">
        {filtered.map(item => (
          <TaskItem
            key={item.id}
            data={item}
            onDelete={removeTask}
            onToggle={switchTask}
            onEdit={editTask}
          />
        ))}
      </ul>
    </div>
  );
}

export default App;