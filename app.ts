import {
  addTaskToDOM,
  saveTasks,
  loadTasks,
  hasSavedTasks,
} from "./modules/tasks.js";
import { fetchTodoSuggestions } from "./modules/api.js";

const form = document.getElementById("task-form") as HTMLFormElement | null;
const input = document.getElementById("task-input") as HTMLInputElement | null;

if (!form || !input) {
  throw new Error("Éléments #task-form ou #task-input introuvables.");
}

// Charger les tâches au démarrage
loadTasks();

// Charger 5 suggestions via l'API (uniquement si aucune tâche sauvegardée)
async function loadApiSuggestionsIfNeeded(): Promise<void> {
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

// Ajout manuel
form.addEventListener("submit", function (event: SubmitEvent) {
  event.preventDefault();

  const taskText = input.value.trim();
  if (taskText === "") return;

  addTaskToDOM(taskText);
  saveTasks();
  input.value = "";
});
