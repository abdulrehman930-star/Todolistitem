import React from "react";

export default function TodoItem({ todo, onDelete }) {
  return (
    <div className="todo-item">
      <p>{todo.text}</p>
      <button className="delete-btn" onClick={() => onDelete(todo.id)}>
        Delete
      </button>
    </div>
  );
}
