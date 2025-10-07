// src/TodoItem.js
import React, {useState} from 'react'
import './TodoItem.css'

// We now need the editTodo function from props
function TodoItem({todo, toggleComplete, deleteTodo, editTodo}) {
  // State to track if we are in "edit mode"
  const [isEditing, setIsEditing] = useState(false)
  // State to track the text in the input field while editing
  const [newText, setNewText] = useState(todo.text)

  const handleSave = () => {
    editTodo(todo.id, newText)
    setIsEditing(false) // Exit edit mode
  }

  return (
    <li className='todo-item'>
      {isEditing ? (
        // If in edit mode, show an input field and a Save button
        <>
          <input
            type='text'
            value={newText}
            onChange={e => setNewText(e.target.value)}
            className='edit-input'
          />
          <button onClick={handleSave} className='save-button'>
            Save
          </button>
        </>
      ) : (
        // If not in edit mode, show the normal view
        <>
          <input
            type="checkbox"
            checked={todo.isCompleted}
            onChange={() => toggleComplete(todo.id)}
          />
          <span className={todo.isCompleted ? 'completed' : ''}>
            {todo.text}
          </span>
          {/* 👇 WRAP THESE BUTTONS IN A DIV 👇 */}
          <div className="buttons-container">
            <button onClick={() => setIsEditing(true)} className="edit-button">Edit</button>
            <button onClick={() => deleteTodo(todo.id)} className="delete-button">Delete</button>
          </div>
        </>
      )}
    </li>
  )
}

export default TodoItem