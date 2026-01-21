import { useState } from 'react'
import TaskBoard from './components/TaskBoard'

function App() {
  return (
    <div className="app">
      <header className="app-header">
        <h1>Task Board</h1>
      </header>
      <TaskBoard />
    </div>
  )
}

export default App
