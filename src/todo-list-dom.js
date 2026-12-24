export const todoListDom = (apiService) => {
  const navElement = document.querySelector("nav");
  const allProjectsElement = document.getElementById("allProjects");
  const addTodoElement = document.getElementById("addTodo");
  const titleElement = document.getElementById("title");
  const contentElement = document.getElementById("content");

  let currentOpenProjectId = "";
  let currentOpenTodoId = "";

  allProjectsElement.addEventListener("click", () => {
    currentOpenProjectId = "";
    currentOpenTodoId = "";
  });

  addTodoElement.addEventListener("click", () => {
    if (currentOpenProjectId) {
      apiService.createTodo({
        projectId: currentOpenProjectId,
        title: "Первая задача",
        description: "Первая задача через скрипт.",
        completed: false,
        priority: "primary",
        dueDate: "2026-12-30",
      });

      render();
    }
  });

  const projects = apiService.getProjects();
  projects.forEach((project) => {
    const btn = document.createElement("button");
    btn.setAttribute("type", "button");
    btn.textContent = project.title;
    btn.dataset.projectId = project.id;

    btn.addEventListener("click", (e) => {
      const projectId = e.target.dataset.projectId;
      currentOpenProjectId = projectId;

      if (projectId) {
        const proj = apiService.getProjectById(projectId);

        titleElement.textContent = proj.title;

        proj.todos.forEach((todo) => {
          contentElement.appendChild(createTodoElement(todo));
        });
      }
    });

    navElement.appendChild(btn);
  });

  function createTodoElement(todo) {
    const todoElement = document.createElement("div");
    todoElement.dataset.todoId = todo.id;

    const todoTitleElement = document.createElement("h4");
    todoTitleElement.textContent = todo.title;

    const todoDescriptionElement = document.createElement("p");
    todoDescriptionElement.textContent = todo.description;

    const deleteButtonElement = document.createElement("button");
    deleteButtonElement.setAttribute("type", "button");
    deleteButtonElement.textContent = "Delete";
    deleteButtonElement.dataset.projectId = todo.projectId;
    deleteButtonElement.dataset.todoId = todo.id;
    deleteButtonElement.addEventListener("click", (e) => {
      const todoId = e.target.dataset.todoId;
      const projectId = e.target.dataset.projectId;
      if (todoId && projectId) {
        apiService.removeTodo(projectId, todoId);
        render();
      }
    });

    todoElement.append(
      todoTitleElement,
      todoDescriptionElement,
      deleteButtonElement,
    );

    return todoElement;
  }

  function render() {
    contentElement.replaceChildren();

    projects.forEach((project) =>
      project.todos.forEach((todo) =>
        contentElement.appendChild(createTodoElement(todo)),
      ),
    );
  }

  return { render };
};
