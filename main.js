const form = document.querySelector("#task-form");
const taskInput = document.querySelector("#task-input");
const category = document.querySelector("#category");
const taskList = document.querySelector("#task-list");
const filter = document.querySelector("#filter");

const total = document.querySelector("#total");
const completed = document.querySelector("#completed");
const remaining = document.querySelector("#remaining");

let tasks = JSON.parse(localStorage.getItem("studyflow-tasks")) || [];

document.querySelector("#today").textContent = new Date().toLocaleDateString(
  "en-US",
  { weekday: "short", month: "short", day: "numeric" }
);

function saveTasks() {
  localStorage.setItem("studyflow-tasks", JSON.stringify(tasks));
}

function updateStats() {
  const doneCount = tasks.filter((task) => task.done).length;

  total.textContent = tasks.length;
  completed.textContent = doneCount;
  remaining.textContent = tasks.length - doneCount;
}

function showTasks() {
  taskList.innerHTML = "";

  let visibleTasks = tasks;

  if (filter.value === "Active") {
    visibleTasks = tasks.filter((task) => !task.done);
  } else if (filter.value === "Completed") {
    visibleTasks = tasks.filter((task) => task.done);
  }

  if (visibleTasks.length === 0) {
    taskList.innerHTML = '<p class="empty">Nothing here yet.</p>';
    updateStats();
    return;
  }

  visibleTasks.forEach((task) => {
    const card = document.createElement("div");
    card.className = task.done ? "task done" : "task";

    card.innerHTML = `
      <input class="check" type="checkbox" ${task.done ? "checked" : ""}>
      <div class="task-info">
        <p class="task-name"></p>
        <p class="task-category"></p>
      </div>
      <button class="delete" type="button">Delete</button>
    `;

    card.querySelector(".task-name").textContent = task.name;
    card.querySelector(".task-category").textContent = task.category;

    card.querySelector(".check").addEventListener("change", () => {
      task.done = !task.done;
      saveTasks();
      showTasks();
    });

    card.querySelector(".delete").addEventListener("click", () => {
      tasks = tasks.filter((item) => item.id !== task.id);
      saveTasks();
      showTasks();
    });

    taskList.appendChild(card);
  });

  updateStats();
}

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const name = taskInput.value.trim();

  if (name === "") return;

  const newTask = {
    id: Date.now(),
    name: name,
    category: category.value,
    done: false
  };

  tasks.push(newTask);
  saveTasks();
  form.reset();
  taskInput.focus();
  showTasks();
});

filter.addEventListener("change", showTasks);

showTasks();
