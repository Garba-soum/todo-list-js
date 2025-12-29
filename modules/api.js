export async function fetchTodoSuggestions() {
  try {
    const response = await fetch(
      "https://jsonplaceholder.typicode.com/todos?_limit=5"
    );

    if (!response.ok) {
      throw new Error("Erreur API : " + response.status);
    }

    return await response.json();
  } catch (error) {
    console.log(error);
    return null; // on renvoie null si erreur
  }
}

