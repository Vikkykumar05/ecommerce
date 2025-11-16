import React, { useState } from "react";
import TodoItem from "./TodoItem";

export default function TodoList({ todos, deleteTodo, toggleComplete, editTodo, clearCompleted }) {
  const [filter, setFilter] = useState("all"); // all | active | completed

  const filtered = todos.filter(t => {
    if (filter === "active") return !t.completed;
    if (filter === "completed") return t.completed;
    return true;
  });

  return (
    <div>
      <div className="todo-list">
        {filtered.length === 0 ? (
          <div style={{color:'#6b7280', padding:'12px'}}>No todos — add something!</div>
        ) : (
          filtered.map(todo => (
            <TodoItem
              key={todo.id}
              todo={todo}
              deleteTodo={deleteTodo}
              toggleComplete={toggleComplete}
              editTodo={editTodo}
            />
          ))
        )}
      </div>

      <div className="controls">
        <div className="left">{todos.length} items</div>
        <div className="right">
          <div>
            <button className="action-btn" onClick={() => setFilter("all")}>All</button>
            <button className="action-btn" onClick={() => setFilter("active")}>Active</button>
            <button className="action-btn" onClick={() => setFilter("completed")}>Completed</button>
          </div>
          <button className="action-btn danger" onClick={clearCompleted}>Clear completed</button>
        </div>
      </div>
    </div>
  );
}
