import {
  createProjectButton,
  todoListAddProjectDom,
} from "./todo-list-add-project-dom.js";

import {
  createChecklistInputElement,
  createTodoCardElement,
  todoListAddTodoDom,
} from "./todo-list-add-todo-dom.js";

export const todoListDom = (apiService) => {
  const navElement = document.querySelector("nav");
  const homeLinkElement = document.getElementById("homeLink");
  const titleElement = document.getElementById("title");
  const contentElement = document.getElementById("content");

  const priorities = [
    { name: "Primary", value: "primary" },
    { name: "Secondary", value: "secondary" },
  ];
  const projects = apiService.getProjects();

  let currentOpenProjectId = "";
  let currentOpenTodoId = "";

  projects.forEach((project) => {
    const projectElement = createProjectButton(project);
    navElement.appendChild(projectElement);
  });

  todoListAddProjectDom(apiService, navElement);
  todoListAddTodoDom(
    apiService,
    projects,
    priorities,
    contentElement,
    checkCurrentOpenProjectId,
  );

  navElement.addEventListener("click", ({ target }) => {
    const projectButton = target.closest("[data-project-id]");
    if (!projectButton) return;

    currentOpenProjectId = projectButton.dataset.projectId;
    render();
  });

  homeLinkElement.addEventListener("click", () => {
    currentOpenProjectId = "";
    currentOpenTodoId = "";
  });

  contentElement.addEventListener("click", ({ target }) => {
    const deleteButton =
      target.closest("[data-project-id") && target.closest("[data-todo-id");
    if (!deleteButton) return;

    const projectId = deleteButton.dataset.projectId;
    const todoId = deleteButton.dataset.todoId;

    apiService.removeTodo(projectId, todoId);
    render();
  });

  function render() {
    contentElement.replaceChildren();

    projects.forEach((project) => {
      if (currentOpenProjectId && project.id === currentOpenProjectId) {
        titleElement.textContent = project.title;

        project.todos.forEach((todo) => {
          const todoElement = createTodoCardElement(todo);
          contentElement.appendChild(todoElement);
        });
      }
    });
  }

  function checkCurrentOpenProjectId() {
    return currentOpenProjectId;
  }

  return { render, checkCurrentOpenProjectId };
};
