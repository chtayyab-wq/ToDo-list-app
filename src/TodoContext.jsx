import React, { createContext, useContext, useState, useEffect } from "react";

const TodoContext = createContext();

export function useTodos() {
  return useContext(TodoContext);
}

export function TodoProvider({ children }) {
  // ✅ Todos ke liye state
  const [todos, setTodos] = useState(() => {
    const saved = localStorage.getItem("todos");
    return saved ? JSON.parse(saved) : [];
  });

  // ✅ Theme ke liye state
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem("theme") || "dark"; // default dark theme
  });

  // ✅ Jab bhi todos change hon, localStorage update hoga
  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  // ✅ Jab bhi theme change ho, localStorage update hoga
  useEffect(() => {
    localStorage.setItem("theme", theme);
  }, [theme]);

  // ✅ CRUD Functions
  function addTodo(text) {
    setTodos([...todos, { id: Date.now(), text, completed: false }]);
  }

  function deleteTodo(id) {
    setTodos(todos.filter((todo) => todo.id !== id));
  }

  function toggleComplete(id) {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  }

  function updateTodo(id, newText) {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, text: newText } : todo
      )
    );
  }

  // ✅ Theme Toggle function
  function toggleTheme() {
    setTheme(theme === "dark" ? "light" : "dark");
  }

  return (
    <TodoContext.Provider
      value={{
        todos,
        addTodo,
        deleteTodo,
        toggleComplete,
        updateTodo,
        theme,
        toggleTheme,
      }}
    >
      {children}
    </TodoContext.Provider>
  );
}
