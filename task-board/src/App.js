import React, { useState } from 'react';
import './App.css';
import Board from './components/Board';
import TaskForm from './components/TaskForm';

// Column definitions - exactly as specified in the UI spec
const COLUMNS = ['Todo', 'In Progress', 'Done'];

function App() {
  // State to hold all tasks with their column assignments
  const [tasks, setTasks] = useState([]);
  // Counter for generating unique task IDs
  const [nextId, setNextId] = useState(1);

  // Create a new task with a title, defaulting to 'Todo' column
  const handleCreateTask = (title) => {
    const newTask = {
      id: nextId,
      title: title,
      column: 'Todo'
    };
    setTasks([...tasks, newTask]);
    setNextId(nextId + 1);
  };

  // Move a task to a different column
  const handleMoveTask = (taskId, targetColumn) => {
    setTasks(tasks.map(task => 
      task.id === taskId 
        ? { ...task, column: targetColumn }
        : task
    ));
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>Task Board</h1>
      </header>
      <main className="app-main">
        <TaskForm onCreateTask={handleCreateTask} />
        <Board 
          columns={COLUMNS} 
          tasks={tasks} 
          onMoveTask={handleMoveTask} 
        />
      </main>
    </div>
  );
}

export default App;
