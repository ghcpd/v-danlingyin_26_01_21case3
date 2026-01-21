const columnOrder = [
  { id: "todo", title: "Todo" },
  { id: "in-progress", title: "In Progress" },
  { id: "done", title: "Done" }
];

const state = {
  tasks: [],
  nextId: 1
};

const boardEl = document.getElementById("board");
const formEl = document.getElementById("task-form");
const titleInput = document.getElementById("task-title");

function addTask(title) {
  state.tasks.push({ id: state.nextId++, title, status: "todo" });
  render();
}

function moveTask(id, direction) {
  const task = state.tasks.find((t) => t.id === id);
  if (!task) return;

  const currentIndex = columnOrder.findIndex((col) => col.id === task.status);
  const nextIndex = currentIndex + direction;
  if (nextIndex < 0 || nextIndex >= columnOrder.length) return;

  task.status = columnOrder[nextIndex].id;
  render();
}

function createTaskCard(task) {
  const card = document.createElement("article");
  card.className = "task-card";
  card.setAttribute("data-task-id", String(task.id));
  card.setAttribute("aria-label", `${task.title} task`);

  const title = document.createElement("p");
  title.className = "task-title";
  title.textContent = task.title;

  const actions = document.createElement("div");
  actions.className = "task-actions";

  const columnIndex = columnOrder.findIndex((col) => col.id === task.status);
  const hasPrev = columnIndex > 0;
  const hasNext = columnIndex < columnOrder.length - 1;

  if (hasPrev) {
    const prevBtn = document.createElement("button");
    prevBtn.className = "button secondary";
    prevBtn.textContent = "Move Left";
    prevBtn.addEventListener("click", () => moveTask(task.id, -1));
    actions.appendChild(prevBtn);
  }

  if (hasNext) {
    const nextBtn = document.createElement("button");
    nextBtn.className = "button primary";
    nextBtn.textContent = "Move Right";
    nextBtn.addEventListener("click", () => moveTask(task.id, 1));
    actions.appendChild(nextBtn);
  }

  card.appendChild(title);
  card.appendChild(actions);
  return card;
}

function renderColumn(column) {
  const wrapper = document.createElement("div");
  wrapper.className = "column card";
  wrapper.setAttribute("data-column", column.id);

  const header = document.createElement("div");
  header.className = "column__header";
  const title = document.createElement("h3");
  title.className = "column__title";
  title.textContent = column.title;
  const pill = document.createElement("span");
  pill.className = "column__pill";
  const tasksInColumn = state.tasks.filter((task) => task.status === column.id);
  pill.textContent = `${tasksInColumn.length} task${tasksInColumn.length === 1 ? "" : "s"}`;

  header.appendChild(title);
  header.appendChild(pill);
  wrapper.appendChild(header);

  if (tasksInColumn.length === 0) {
    const empty = document.createElement("div");
    empty.className = "placeholder";
    empty.textContent = "No tasks here yet.";
    wrapper.appendChild(empty);
  } else {
    tasksInColumn.forEach((task) => {
      const card = createTaskCard(task);
      wrapper.appendChild(card);
    });
  }

  return wrapper;
}

function render() {
  boardEl.innerHTML = "";
  const fragment = document.createDocumentFragment();
  columnOrder.forEach((col) => {
    const columnEl = renderColumn(col);
    fragment.appendChild(columnEl);
  });
  boardEl.appendChild(fragment);
}

formEl.addEventListener("submit", (event) => {
  event.preventDefault();
  const title = titleInput.value.trim();
  if (!title) return;
  addTask(title);
  formEl.reset();
  titleInput.focus();
});

render();
