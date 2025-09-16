import React, { useState } from "react";
import { useTodos } from "./TodoContext";
import { Sun, Moon } from "lucide-react";

export default function TodoApp() {
  const {
    todos,
    addTodo,
    deleteTodo,
    toggleComplete,
    updateTodo,
    theme,
    toggleTheme,
  } = useTodos();

  const [input, setInput] = useState("");
  const [editId, setEditId] = useState(null);
  const [editText, setEditText] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    if (input.trim() === "") return;
    addTodo(input);
    setInput("");
  }

  function handleEdit(todo) {
    setEditId(todo.id);
    setEditText(todo.text);
  }

  function handleSave(id) {
    if (editText.trim() === "") return;
    updateTodo(id, editText);
    setEditId(null);
    setEditText("");
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0f172a]">
      {/* ✅ Main Container with Fixed Height */}
      <div
        className={`w-[95%] max-w-3xl h-[600px] rounded-2xl shadow-2xl p-10 flex flex-col transition-colors duration-500 ${
          theme === "dark" ? "bg-gray-900 text-white" : "bg-white text-black"
        }`}
      >
        {/* ✅ Header + Theme Toggle */}
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-4xl font-bold">My Todo List</h1>
          <button
            onClick={toggleTheme}
            className="p-3 rounded-full hover:scale-110 transition bg-gray-200 dark:bg-gray-700"
          >
            {theme === "dark" ? <Sun size={24} /> : <Moon size={24} />}
          </button>
        </div>

        {/* ✅ Input Field */}
        <form
          onSubmit={handleSubmit}
          className="flex items-center gap-3 mb-6 w-full"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className={`flex-1 p-4 rounded-xl border text-lg focus:outline-none ${
              theme === "dark"
                ? "bg-gray-800 text-white placeholder-gray-400 border-gray-700"
                : "bg-gray-100 text-black placeholder-gray-500 border-gray-300"
            }`}
            placeholder="Enter a new todo..."
          />
          <button
            type="submit"
            className="px-5 py-3 rounded-xl bg-blue-500 text-white hover:bg-blue-600 text-lg"
          >
            Add
          </button>
        </form>

        {/* ✅ Scrollable Todo List (Takes Remaining Space) */}
        <div className="flex-1 space-y-4 overflow-y-auto pr-2 scrollbar-thin scrollbar-thumb-gray-400 scrollbar-track-transparent">
          {todos.length === 0 ? (
            <p className="text-center opacity-70 text-lg">No todos yet.</p>
          ) : (
            todos.map((todo) => (
              <div
                key={todo.id}
                className={`flex items-center justify-between p-4 rounded-xl shadow-md hover:scale-[1.01] transition ${
                  theme === "dark" ? "bg-gray-800" : "bg-gray-50"
                }`}
              >
                {/* Left Side */}
                <div className="flex items-center gap-3 flex-1">
                  <input
                    type="checkbox"
                    checked={todo.completed}
                    onChange={() => toggleComplete(todo.id)}
                    className="w-5 h-5"
                  />
                  {editId === todo.id ? (
                    <input
                      type="text"
                      value={editText}
                      onChange={(e) => setEditText(e.target.value)}
                      onKeyDown={(e) =>
                        e.key === "Enter" && handleSave(todo.id)
                      }
                      className={`flex-1 p-2 rounded-lg ${
                        theme === "dark"
                          ? "bg-gray-700 text-white"
                          : "bg-gray-200 text-black"
                      }`}
                      autoFocus
                    />
                  ) : (
                    <span
                      className={`flex-1 text-lg ${
                        todo.completed ? "line-through opacity-50" : ""
                      }`}
                    >
                      {todo.text}
                    </span>
                  )}
                </div>

                {/* Right Side Buttons */}
                <div className="flex gap-3 text-xl">
                  {editId === todo.id ? (
                    <button
                      onClick={() => handleSave(todo.id)}
                      className="text-green-500 hover:scale-110"
                    >
                      💾
                    </button>
                  ) : (
                    <button
                      onClick={() => handleEdit(todo)}
                      className="text-blue-500 hover:scale-110"
                    >
                      ✏️
                    </button>
                  )}
                  <button
                    onClick={() => deleteTodo(todo.id)}
                    className="text-red-500 hover:scale-110"
                  >
                    🗑
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
