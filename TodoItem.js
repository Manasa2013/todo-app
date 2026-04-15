
import React from "react";

function TodoItem({ task, deleteTask, toggleTask }) {
  return (
    <div className="todo-item">
      <input
        type="checkbox"
        checked={task.completed}
        onChange={() => toggleTask(task.id)}
      />

      <span className={task.completed ? "done" : ""}>
        {task.text}
      </span>

      <button onClick={() => deleteTask(task.id)}>X</button>
    </div>
  );
}

export default TodoItem;
