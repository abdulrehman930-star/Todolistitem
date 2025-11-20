import React, { useState } from "react";
import TodoList from "./components/TodoList";

export default function App() {
  const [todos, setTodos] = useState([]);
  const [input, setInput] = useState("");

  const addTodo = () => {
    if (!input.trim()) return;
    setTodos([...todos, { id: Date.now(), text: input }]);
    setInput("");
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter((item) => item.id !== id));
  };

  return (
    <div className="container">
      <h1 className="title">Todo List</h1>

      <div className="input-row">
        <input
          className="todo-input"
          placeholder="Write a task..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <button className="add-btn" onClick={addTodo}>Add</button>
      </div>

      <TodoList todos={todos} onDelete={deleteTodo} />
    </div>
  );
}
