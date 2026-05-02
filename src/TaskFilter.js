function TaskFilter({ setMode, mode }) {
  return (
    <div className="filters">
      <button
        className={mode === "all" ? "active" : ""}
        onClick={() => setMode("all")}
      >
        All
      </button>

      <button
        className={mode === "active" ? "active" : ""}
        onClick={() => setMode("active")}
      >
        Active
      </button>

      <button
        className={mode === "done" ? "active" : ""}
        onClick={() => setMode("done")}
      >
        Done
      </button>
    </div>
  );
}

export default TaskFilter;