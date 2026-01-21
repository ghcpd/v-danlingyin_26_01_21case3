# Task Board

A simple and intuitive task management board built with React. Organize your tasks across three columns: **Todo**, **In Progress**, and **Done**.

## Features

- ✅ Create new tasks with a title
- ✅ Display tasks organized in columns
- ✅ Move tasks between columns using buttons
- ✅ Immediate UI updates when moving tasks
- ✅ Each task belongs to only one column at a time
- ✅ Clean, responsive design

## Tech Stack

- **React 18** - UI library
- **CSS3** - Styling with modern gradients and transitions
- **In-memory storage** - No database required

## Project Structure

```
task-board/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Board.js          # Main board container
│   │   ├── Board.css
│   │   ├── Column.js         # Individual column component
│   │   ├── Column.css
│   │   ├── TaskCard.js       # Task card with move buttons
│   │   ├── TaskCard.css
│   │   ├── TaskForm.js       # Form to create new tasks
│   │   └── TaskForm.css
│   ├── App.js                # Main app component with state
│   ├── App.css
│   ├── index.js              # React entry point
│   └── index.css             # Global styles
├── package.json
└── README.md
```

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Navigate to the project directory:
   ```bash
   cd task-board
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm start
   ```

4. Open your browser and visit:
   ```
   http://localhost:3000
   ```

## Usage

1. **Create a Task**: Enter a task title in the input field and click "Add Task" or press Enter
2. **Move Tasks**: Use the buttons on each task card to move it to a different column
   - From **Todo**: Click "Start →" to move to In Progress, or "Done ✓" to complete
   - From **In Progress**: Click "← Todo" to move back, or "Done ✓" to complete
   - From **Done**: Click "← Todo" or "← In Progress" to reopen the task

## Component Architecture

- **App**: Root component managing global task state
- **TaskForm**: Controlled input for creating new tasks
- **Board**: Container that renders all columns
- **Column**: Displays tasks filtered by column name
- **TaskCard**: Individual task with move action buttons

## Design Decisions

- **No drag-and-drop library**: Tasks are moved using explicit buttons for simplicity
- **In-memory storage**: Data is not persisted and resets on page refresh
- **Exactly 3 columns**: Todo, In Progress, Done (as specified in requirements)

## License

MIT
