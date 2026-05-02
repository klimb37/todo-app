function Todo(props) {
  return (
    <li>
      <input
        type="checkbox"
        checked={props.completed}
        onChange={() => props.toggleTask(props.id)}
      />

      <span
        style={{
          textDecoration: props.completed ? "line-through" : "none"
        }}
      >
        {props.name}
      </span>

      <button onClick={() => props.deleteTask(props.id)}>
        Удалить
      </button>
    </li>
  );
}

export default Todo;