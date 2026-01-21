# Task Board

A simple and interactive task management board built with React and Vite.

## Features

- **Create Tasks**: Add new tasks with a title using the input form
- **Three Columns**: Organize tasks across Todo, In Progress, and Done columns
- **Move Tasks**: Use buttons to move tasks between different columns
- **Real-time Updates**: UI updates immediately when tasks are moved
- **In-memory Storage**: All data is stored in memory (no persistence)

## Project Structure

```
├── src/
│   ├── components/
│   │   ├── TaskBoard.jsx    # Main board component with state management
│   │   ├── Column.jsx        # Individual column component
│   │   ├── Task.jsx          # Task card with move buttons
│   │   └── TaskForm.jsx      # Form to create new tasks
│   ├── App.jsx               # Root application component
│   ├── main.jsx              # Application entry point
│   └── index.css             # Global styles
├── index.html                # HTML template
├── package.json              # Project dependencies
└── vite.config.js            # Vite configuration
```

## Technology Stack

- **React 18.2**: UI library for building the interface
- **Vite 5**: Fast build tool and development server
- **CSS3**: Styling with modern flexbox and grid layouts

## Installation

1. Install dependencies:
```bash
npm install
```

## Running the Application

Start the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:5173` (or another port if 5173 is in use).

## Usage

1. **Add a Task**: Enter a task title in the input field and click "Add Task" or press Enter
2. **View Tasks**: Tasks appear in the "Todo" column by default
3. **Move Tasks**: Click the "Move to [Column]" buttons on each task card to move it to a different column
4. **Task Flow**: Tasks can move between any columns (Todo ↔ In Progress ↔ Done)

## Component Architecture

### TaskBoard (Parent Component)
- Manages global state for all tasks
- Handles task creation and movement
- Filters tasks by column and passes them to child components

### TaskForm
- Controlled form component for creating new tasks
- Validates input before submission
- Clears input after task creation

### Column
- Displays tasks for a specific column
- Shows empty state when no tasks are present
- Passes movement actions to Task components

### Task
- Displays individual task information
- Renders move buttons for other columns
- Triggers movement updates immediately on click

## Build for Production

Create an optimized production build:
```bash
npm run build
```

Preview the production build:
```bash
npm run preview
```

## Design Decisions

- **Component Decomposition**: Separated concerns into focused, reusable components
- **State Management**: Used React's useState hook for simple, centralized state management
- **Immediate Updates**: All UI changes happen synchronously for instant feedback
- **No External Libraries**: Built without drag-and-drop libraries as per requirements
- **Responsive Design**: Grid layout adapts to smaller screens
- **Accessibility**: Semantic HTML and clear button labels

## Constraints

- No drag-and-drop functionality
- No data persistence (refreshing the page clears all tasks)
- In-memory data storage only
