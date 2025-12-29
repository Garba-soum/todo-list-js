const taskList = document.getElementById("task-list");

export function addTaskToDOM(taskText) {
  const li = document.createElement("li");
  const span = document.createElement("span");
  const deleteBtn = document.createElement("button");

  span.textContent = taskText;
  deleteBtn.textContent = "Supprimer";
  deleteBtn.classList.add("delete-btn");

  deleteBtn.addEventListener("click", function () {
    li.remove();
    saveTasks();
  });

  li.appendChild(span);
  li.appendChild(deleteBtn);
  taskList.appendChild(li);
}

export function saveTasks() {
  const tasks = [];
  const spans = document.querySelectorAll("#task-list li span");

  for (let i = 0; i < spans.length; i++) {
    tasks.push(spans[i].textContent);
  }

  localStorage.setItem("tasks", JSON.stringify(tasks));
}

export function loadTasks() {
  const saved = localStorage.getItem("tasks");
  const tasks = saved ? JSON.parse(saved) : [];

  for (let i = 0; i < tasks.length; i++) {
    addTaskToDOM(tasks[i]);
  }
}

export function hasSavedTasks() {
  return localStorage.getItem("tasks") !== null;
}
