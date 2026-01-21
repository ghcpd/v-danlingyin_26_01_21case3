import { useState } from 'react'
import TaskForm from './TaskForm'
import Column from './Column'

const COLUMNS = ['Todo', 'In Progress', 'Done']

function TaskBoard() {
  const [tasks, setTasks] = useState([])
  const [nextId, setNextId] = useState(1)

  const addTask = (title) => {
    const newTask = {
      id: nextId,
      title: title,
      column: 'Todo'
    }
    setTasks([...tasks, newTask])
    setNextId(nextId + 1)
  }

  const moveTask = (taskId, newColumn) => {
    setTasks(tasks.map(task => 
      task.id === taskId 
        ? { ...task, column: newColumn }
        : task
    ))
  }

  const getTasksForColumn = (columnName) => {
    return tasks.filter(task => task.column === columnName)
  }

  return (
    <div className="task-board">
      <TaskForm onAddTask={addTask} />
      
      <div className="columns-container">
        {COLUMNS.map(columnName => (
          <Column
            key={columnName}
            name={columnName}
            tasks={getTasksForColumn(columnName)}
            onMoveTask={moveTask}
            allColumns={COLUMNS}
          />
        ))}
      </div>
    </div>
  )
}

export default TaskBoard
