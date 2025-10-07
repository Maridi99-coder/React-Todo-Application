// src/TodoForm.js
import React, { useState } from 'react';

function TodoForm({ addTodo }) {
  const [value, setValue] = useState('');

  const handleSubmit = e => {
    e.preventDefault(); // Prevents the page from refreshing on submit
    if (!value) return; // If the input is empty, do nothing
    addTodo(value);     // Call the addTodo function passed from App.js
    setValue('');       // Clear the input field after submitting
  };

  return (
    <form onSubmit={handleSubmit} className="todo-form">
      <input
        type="text"
        className="todo-input"
        value={value}
        placeholder="Add a new todo..."
        onChange={e => setValue(e.target.value)}
      />
      <button type="submit" className="add-button">Add</button>
    </form>
  );
}

export default TodoForm;