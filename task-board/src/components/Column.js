import React from 'react';
import './Column.css';
import TaskCard from './TaskCard';

function Column({ name, tasks, allColumns, onMoveTask }) {
  // Determine column styling class based on name
  const getColumnClass = () => {
    switch (name) {
      case 'Todo':
        return 'column-todo';
      case 'In Progress':
        return 'column-in-progress';
      case 'Done':
        return 'column-done';
      default:
        return '';
    }
  };

  return (
    <div className={`column ${getColumnClass()}`}>
      <div className="column-header">
        <h2 className="column-title">{name}</h2>
        <span className="column-count">{tasks.length}</span>
      </div>
      <div className="column-content">
        {tasks.length === 0 ? (
          <p className="column-empty">No tasks</p>
        ) : (
          tasks.map(task => (
            <TaskCard
              key={task.id}
              task={task}
              currentColumn={name}
              allColumns={allColumns}
              onMoveTask={onMoveTask}
            />
          ))
        )}
      </div>
    </div>
  );
}

export default Column;
