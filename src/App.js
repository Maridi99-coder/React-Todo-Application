// src/App.js
import React, { useState, useEffect } from 'react'; // <-- Import useEffect
import './App.css';
import TodoForm from './TodoForm';
import TodoItem from './TodoItem';

function App() {
  // --- CHANGE #1: LAZY INITIAL STATE ---
  // We provide a function to useState to get the initial value.
  // This function will only run ONCE when the component first loads.
  const [todos, setTodos] = useState(() => {
    const savedTodos = localStorage.getItem('todos'); // Get todos from localStorage
    if (savedTodos) {
      return JSON.parse(savedTodos); // If they exist, parse them
    } else {
      // Otherwise, return a default empty array
      return []; 
    }
  });

  // --- CHANGE #2: SAVING TO LOCALSTORAGE ---
  // This useEffect hook will run whenever the 'todos' state changes.
  useEffect(() => {
    // localStorage can only store strings, so we convert our array to a JSON string.
    localStorage.setItem('todos', JSON.stringify(todos));
  }, [todos]); // The [todos] is the "dependency array".

  const addTodo = text => {
    const newId = todos.length > 0 ? Math.max(...todos.map(t => t.id)) + 1 : 1;
    setTodos([...todos, { id: newId, text: text, isCompleted: false }]);
  };

  const toggleComplete = id => {
    setTodos(
      todos.map(todo =>
        todo.id === id ? { ...todo, isCompleted: !todo.isCompleted } : todo
      )
    );
  };

  const deleteTodo = id => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  const editTodo = (id, newText) => {
    setTodos(
      todos.map(todo => (todo.id === id ? { ...todo, text: newText } : todo))
    );
  };

  return (
    <div className="app-container">
      <h1 className="app-heading">React Todo List</h1>
      <TodoForm addTodo={addTodo} />
      <ul className="todo-list-container">
        {todos.map(todo => (
          <TodoItem
            key={todo.id}
            todo={todo}
            toggleComplete={toggleComplete}
            deleteTodo={deleteTodo}
            editTodo={editTodo}
          />
        ))}
      </ul>
    </div>
  );
}

export default App;
