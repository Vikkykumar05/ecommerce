import React, { useState, useEffect } from "react";
import TodoInput from "./components/TodoInput";
import TodoList from "./components/TodoList";
import "./App.css";

const LOCALSTORAGE_KEY = "react_todo_app.v1";

export default function App() {
  const [todos, setTodos] = useState(() => {
    try {
      const raw = localStorage.getItem(LOCALSTORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem(LOCALSTORAGE_KEY, JSON.stringify(todos));
  }, [todos]);

  const addTodo = (text) => {
    const newTodo = { id: Date.now(), text: text.trim(), completed: false };
    setTodos((prev) => [newTodo, ...prev]);
  };

  const deleteTodo = (id) => setTodos((prev) => prev.filter((t) => t.id !== id));

  const toggleComplete = (id) =>
    setTodos((prev) => prev.map(t => t.id === id ? { ...t, completed: !t.completed } : t));

  const editTodo = (id, newText) =>
    setTodos((prev) => prev.map(t => t.id === id ? { ...t, text: newText } : t));

  const clearCompleted = () => setTodos((prev) => prev.filter(t => !t.completed));

  return (
    <div className="app-container">
      <h1>Todo App</h1>
      <TodoInput addTodo={addTodo} />
      <TodoList
        todos={todos}
        deleteTodo={deleteTodo}
        toggleComplete={toggleComplete}
        editTodo={editTodo}
        clearCompleted={clearCompleted}
      />
    </div>
  );
}
