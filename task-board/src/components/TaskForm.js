import React, { useState } from 'react';
import './TaskForm.css';

function TaskForm({ onCreateTask }) {
  const [title, setTitle] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmedTitle = title.trim();
    if (trimmedTitle) {
      onCreateTask(trimmedTitle);
      setTitle('');
    }
  };

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <input
        type="text"
        className="task-input"
        placeholder="Enter task title..."
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        aria-label="Task title"
      />
      <button 
        type="submit" 
        className="task-submit-btn"
        disabled={!title.trim()}
      >
        Add Task
      </button>
    </form>
  );
}

export default TaskForm;
