function Task({ task, currentColumn, availableColumns, onMove }) {
  const otherColumns = availableColumns.filter(col => col !== currentColumn)

  return (
    <div className="task-card">
      <div className="task-title">{task.title}</div>
      <div className="task-actions">
        {otherColumns.map(columnName => (
          <button
            key={columnName}
            className="move-button"
            onClick={() => onMove(task.id, columnName)}
          >
            Move to {columnName}
          </button>
        ))}
      </div>
    </div>
  )
}

export default Task
