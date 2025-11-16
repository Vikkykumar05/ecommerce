import React, { useState, useRef, useEffect } from "react";

export default function TodoItem({ todo, deleteTodo, toggleComplete, editTodo }) {
  const [editing, setEditing] = useState(false);
  const [value, setValue] = useState(todo.text);
  const inputRef = useRef(null);

  useEffect(() => {
    if (editing && inputRef.current) inputRef.current.focus();
  }, [editing]);

  const saveEdit = () => {
    const trimmed = value.trim();
    if (!trimmed) {
      // If user empties the text, we'll delete the todo
      deleteTodo(todo.id);
    } else {
      editTodo(todo.id, trimmed);
    }
    setEditing(false);
  };

  return (
    <div className="todo-item">
      <div className="todo-left">
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => toggleComplete(todo.id)}
        />
        {editing ? (
          <input
            ref={inputRef}
            className="small-input"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            onBlur={saveEdit}
            onKeyDown={(e) => {
              if (e.key === "Enter") saveEdit();
              if (e.key === "Escape") { setValue(todo.text); setEditing(false); }
            }}
          />
        ) : (
          <div
            className={`todo-text ${todo.completed ? "completed" : ""}`}
            onDoubleClick={() => { setEditing(true); setValue(todo.text); }}
            onClick={() => toggleComplete(todo.id)}
            title="Click to toggle, double-click to edit"
          >
            {todo.text}
          </div>
        )}
      </div>

      <div className="todo-actions">
        {!editing && <button className="action-btn" onClick={() => { setEditing(true); setValue(todo.text); }}>Edit</button>}
        <button className="action-btn danger" onClick={() => deleteTodo(todo.id)}>Delete</button>
      </div>
    </div>
  );
}
