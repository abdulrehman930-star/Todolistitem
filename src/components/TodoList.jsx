import React from "react";
import TodoItem from "./TodoItem";

export default function TodoList({ todos, onDelete }) {
  return (
    <div className="todo-list">
      {todos.length === 0 ? (
        <p className="empty">No tasks added yet.</p>
      ) : (
        todos.map((todo) => (
          <TodoItem key={todo.id} todo={todo} onDelete={onDelete} />
        ))
      )}
    </div>
  );
}
