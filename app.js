import { addTaskToDOM, saveTasks, loadTasks, hasSavedTasks } from "./modules/tasks.js";
import { fetchTodoSuggestions } from "./modules/api.js";

const form = document.getElementById("task-form");
const input = document.getElementById("task-input");

//  Charger les tâches au démarrage
loadTasks();

// charger 5 suggestions via l'API
async function loadApiSuggestionsIfNeeded() {
  if (hasSavedTasks()) return;

  const todos = await fetchTodoSuggestions();
  if (!todos) {
    alert("Impossible de charger les suggestions de tâches (API).");
    return;
  }

  for (let i = 0; i < todos.length; i++) {
    addTaskToDOM(todos[i].title);
  }

  saveTasks();
}

loadApiSuggestionsIfNeeded(); 

// 3) Ajout manuel 
form.addEventListener("submit", function (event) {
  event.preventDefault();

  const taskText = input.value.trim();
  if (taskText === "") return;

  addTaskToDOM(taskText);
  saveTasks();
  input.value = "";
});
