import Task from './Task'

function Column({ name, tasks, onMoveTask, allColumns }) {
  return (
    <div className="column">
      <h2 className="column-header">{name}</h2>
      <div className="column-content">
        {tasks.length === 0 ? (
          <p className="empty-message">No tasks</p>
        ) : (
          tasks.map(task => (
            <Task
              key={task.id}
              task={task}
              currentColumn={name}
              availableColumns={allColumns}
              onMove={onMoveTask}
            />
          ))
        )}
      </div>
    </div>
  )
}

export default Column
