# Task Board

A lightweight three-column board (Todo, In Progress, Done) built with vanilla HTML, CSS, and JavaScript. Tasks live in memory only and update instantly as you move them across the board.

## Features
- Add tasks with a title via the form
- View tasks organized into Todo, In Progress, and Done columns
- Move tasks left/right using buttons; a task belongs to exactly one column
- Zero persistence or external libraries

## Getting Started
1. Open `index.html` in your browser (no build step required).
2. Add a task, then move it across the workflow with the left/right buttons.

## Project Structure
- `index.html`: Page shell that wires styles and the app script
- `src/style.css`: Visual system, layout, and responsive tweaks
- `src/app.js`: In-memory state, render loop, and interactions

## Notes
- The UI uses an in-memory array; refresh clears all tasks.
- Drag-and-drop is intentionally omitted—movement happens via the buttons only.
