const taskList = document.getElementById("task-list") as HTMLUListElement | null;

export function addTaskToDOM(taskText: string): void {
  if (!taskList) return;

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

export function saveTasks(): void {
  const tasks: string[] = [];
  const spans = document.querySelectorAll<HTMLSpanElement>("#task-list li span");

  for (let i = 0; i < spans.length; i++) {
    tasks.push(spans[i].textContent ?? "");
  }

  localStorage.setItem("tasks", JSON.stringify(tasks));
}

export function loadTasks(): void {
  const saved = localStorage.getItem("tasks");
  const tasks: string[] = saved ? (JSON.parse(saved) as string[]) : [];

  for (let i = 0; i < tasks.length; i++) {
    addTaskToDOM(tasks[i]);
  }
}

export function hasSavedTasks(): boolean {
  return localStorage.getItem("tasks") !== null;
}
