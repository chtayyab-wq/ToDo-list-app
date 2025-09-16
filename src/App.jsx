import React from "react";
import { TodoProvider } from "./TodoContext";  
import TodoApp from "./TodoApp";              

export default function App() {
  return (
    <TodoProvider>
      <div className="bg-[#0f172a] min-h-screen flex items-center justify-center">
        <TodoApp />
      </div>
    </TodoProvider>
  );
}
