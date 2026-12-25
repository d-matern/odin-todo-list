const todoListAddTodoDom = (
  apiService,
  projects,
  priorities,
  contentElement,
  checkCurrentOpenProjectId,
) => {
  const addTodoButton = document.getElementById("addTodo");
  const addTodoDialog = document.getElementById("addTodoDialog");
  const addTodoForm = document.getElementById("addTodoForm");
  const addChecklistItemButton = document.getElementById(
    "todoAddChecklistItem",
  );
  const todoProjectIdsElement = document.getElementById("todoProjectIds");
  const todoPriorityElement = document.getElementById("todoPriority");
  const checklistElement = document.getElementById("checklist");
  const cancelAddTodoDialogButton = document.getElementById(
    "cancelAddTodoDialog",
  );

  let openProjectId = "";

  projects.forEach((project) => {
    const projElement = createProjectIdOptionElement(project);
    todoProjectIdsElement.appendChild(projElement);
  });

  priorities.forEach((priority) => {
    const priorityElement = createPriorityOptionElement(priority);
    todoPriorityElement.appendChild(priorityElement);
  });

  addTodoButton.addEventListener("click", () => {
    openProjectId = checkCurrentOpenProjectId();

    Array.from(todoProjectIdsElement.children).forEach((el) => {
      if (openProjectId === el.value) {
        el.selected = true;
      }
    });

    addTodoDialog.showModal();
  });

  addChecklistItemButton.addEventListener("click", () => {
    const input = createChecklistInputElement();
    checklistElement.appendChild(input);
  });

  addTodoForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const projectId = e.target["projectId"].value?.trim();
    const title = e.target["title"].value?.trim();
    const description = e.target["description"].value?.trim();
    const dueDate = e.target["dueDate"].value;
    const priority = e.target["priority"].value?.trim();
    const completed = e.target["completed"].value;

    if (!projectId || !title) return;

    const newTodo = apiService.createTodo({
      projectId,
      title,
      description,
      dueDate,
      priority,
      completed,
    });

    if (openProjectId) {
      const todoCardElement = createTodoCardElement(newTodo);
      contentElement.appendChild(todoCardElement);
    }

    cancelAddTodoDialogButton.click();
  });

  cancelAddTodoDialogButton.addEventListener("click", () => {
    openProjectId = "";
    addTodoDialog.close();
  });
};

function createChecklistInputElement() {
  const input = document.createElement("input");
  input.type = "text";
  input.placeholder = "Part of the checklist";
  input.dataset.id = crypto.randomUUID();

  return input;
}

function createTodoCardElement(todo) {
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

  todoElement.append(
    todoTitleElement,
    todoDescriptionElement,
    deleteButtonElement,
  );

  return todoElement;
}

function createProjectIdOptionElement(project) {
  const option = document.createElement("option");
  option.textContent = project.title;
  option.value = project.id;

  return option;
}

function createPriorityOptionElement(priority) {
  const option = document.createElement("option");
  option.textContent = priority.name;
  option.value = priority.value;

  return option;
}

export {
  todoListAddTodoDom,
  createChecklistInputElement,
  createTodoCardElement,
};
