import React from 'react';
import './TaskCard.css';

function TaskCard({ task, currentColumn, allColumns, onMoveTask }) {
  // Get available columns to move to (excluding current column)
  const availableColumns = allColumns.filter(col => col !== currentColumn);

  const handleMove = (targetColumn) => {
    onMoveTask(task.id, targetColumn);
  };

  // Get button label based on target column
  const getButtonLabel = (targetColumn) => {
    switch (targetColumn) {
      case 'Todo':
        return '← Todo';
      case 'In Progress':
        return currentColumn === 'Todo' ? 'Start →' : '← In Progress';
      case 'Done':
        return 'Done ✓';
      default:
        return targetColumn;
    }
  };

  // Get button class based on target column
  const getButtonClass = (targetColumn) => {
    switch (targetColumn) {
      case 'Todo':
        return 'move-btn-todo';
      case 'In Progress':
        return 'move-btn-in-progress';
      case 'Done':
        return 'move-btn-done';
      default:
        return '';
    }
  };

  return (
    <div className="task-card">
      <h3 className="task-title">{task.title}</h3>
      <div className="task-actions">
        {availableColumns.map(targetColumn => (
          <button
            key={targetColumn}
            className={`move-btn ${getButtonClass(targetColumn)}`}
            onClick={() => handleMove(targetColumn)}
            aria-label={`Move task to ${targetColumn}`}
          >
            {getButtonLabel(targetColumn)}
          </button>
        ))}
      </div>
    </div>
  );
}

export default TaskCard;
