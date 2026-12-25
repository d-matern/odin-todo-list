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
  const addProjectButton = document.getElementById("addProject");
  const addTodoButton = document.getElementById("addTodo");
  const titleElement = document.getElementById("title");
  const contentElement = document.getElementById("content");

  const priorities = [
    { name: "Primary", value: "primary" },
    { name: "Secondary", value: "secondary" },
  ];
  const projects = apiService.getProjects();

  let currentOpenProjectId = "";
  let currentOpenTodoId = "";

  todoListAddProjectDom(apiService, navElement);
  todoListAddTodoDom(apiService, projects, priorities, contentElement);

  homeLinkElement.addEventListener("click", () => {
    addProjectButton.style.display = "block";
    addTodoButton.style.display = "none";
    currentOpenProjectId = "";
    currentOpenTodoId = "";
  });

  projects.forEach((project) => {
    const btn = createProjectButton(project);

    btn.addEventListener("click", (e) => {
      const projectId = e.target.dataset.projectId;
      currentOpenProjectId = projectId;
      console.log(addTodoButton);

      addProjectButton.style.display = "none";
      addTodoButton.style.display = "block";

      if (projectId) {
        const proj = apiService.getProjectById(projectId);

        titleElement.textContent = proj.title;

        proj.todos.forEach((todo) => {
          contentElement.appendChild(createTodoCardElement(todo));
        });
      }
    });

    navElement.appendChild(btn);
  });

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
