const todoListAddProjectDom = (apiService, navElement) => {
  const addProjectButton = document.getElementById("addProject");
  const addProjectDialog = document.getElementById("addProjectDialog");
  const addProjectForm = document.getElementById("addProjectForm");
  const cancelAddProjectDialogButton = document.getElementById(
    "cancelAddProjectDialog",
  );

  addProjectButton.addEventListener("click", () => {
    addProjectDialog.showModal();
  });

  addProjectForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const title = e.target["title"].value?.trim();
    if (!title) return;

    const newProject = apiService.createProject(title);
    const projectButton = createProjectButton(newProject);
    navElement.appendChild(projectButton);

    cancelAddProjectDialogButton.click();
  });

  cancelAddProjectDialogButton.addEventListener("click", () => {
    addProjectDialog.close();
  });
};

function createProjectButton(project) {
  const btn = document.createElement("button");
  btn.setAttribute("type", "button");
  btn.textContent = project.title;
  btn.dataset.projectId = project.id;
  return btn;
}

export { todoListAddProjectDom, createProjectButton };
