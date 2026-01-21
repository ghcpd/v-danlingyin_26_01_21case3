import React from 'react';
import './Board.css';
import Column from './Column';

function Board({ columns, tasks, onMoveTask }) {
  // Group tasks by their column
  const getTasksForColumn = (columnName) => {
    return tasks.filter(task => task.column === columnName);
  };

  return (
    <div className="board">
      {columns.map(columnName => (
        <Column
          key={columnName}
          name={columnName}
          tasks={getTasksForColumn(columnName)}
          allColumns={columns}
          onMoveTask={onMoveTask}
        />
      ))}
    </div>
  );
}

export default Board;
