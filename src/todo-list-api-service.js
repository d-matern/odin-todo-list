export class TodoListApiService {
  _projects = [];

  constructor(storageService, projectItemClass, todoItemClass) {
    this.storageService = storageService;
    this.projectItemClass = projectItemClass;
    this.todoItemClass = todoItemClass;
  }

  getProjects() {
    this._projects = this.storageService.getProjects();

    if (this._projects.length === 0) {
      console.log("Нет проектов.");
      this.createProject("Default");
    }

    return this._projects;
  }

  getProjectById(projectId) {
    const project = this._projects.find((proj) => proj.id === projectId);
    console.log("Получили проект по ID:", project);
    return project;
  }

  createProject(title) {
    console.log(`Создаю новый проект: ${title}`);
    const id = crypto.randomUUID();
    const newProject = new this.projectItemClass(id, title, []);
    console.log("Новый проект создан:", newProject);

    this._projects.push(newProject);
    this.storageService.setProjects(this._projects);

    return newProject;
  }

  removeProject(projectId) {
    console.log(
      `Смотрим массив проектов перед удалением проекта с ID: ${projectId}`,
      this._projects,
    );
    this._projects = this._projects.filter(
      (project) => project.id !== projectId,
    );
    console.log(
      `Смотрим массив проектов после удаления проекта с ID: ${projectId}`,
      this._projects,
    );
    this.storageService.setProjects(this._projects);

    return projectId;
  }

  createTodo({
    projectId,
    title,
    description,
    dueDate,
    priority,
    completed,
    checklist,
  }) {
    const projectIndex = this._projects.findIndex(
      (proj) => proj.id === projectId,
    );

    if (projectIndex < 0) throw new Error("Project not found!");

    console.log(`Создаю новую задачу ${title} для проекта ${projectId}`);
    const id = crypto.randomUUID();
    const newTodo = {
      id,
      projectId,
      title,
      description,
      dueDate,
      priority,
      completed,
      checklist,
    };
    console.log("Новая задача создана:", newTodo);

    console.log(this._projects[projectIndex]);

    this._projects[projectIndex].todos.push(newTodo);
    this.storageService.setProjects(this._projects);

    console.log(
      "Новая задача добавлена в проект:",
      this._projects[projectIndex],
    );

    return newTodo;
  }

  updateTodo({
    id,
    projectId,
    title,
    description,
    dueDate,
    priority,
    completed,
    checklist,
  }) {
    const projectIndex = this._projects.findIndex(
      (proj) => proj.id === projectId,
    );
    if (projectIndex < 0) throw new Error("Project not found!");

    const todoIndex = this._projects[projectIndex].todos.findIndex(
      (todo) => todo.id === id,
    );

    if (todoIndex < 0) throw new Error("Todo not found!");

    console.log(`Обновляемая задача ${title} для проекта ${projectId}`);
    const updatedTodo = {
      id,
      projectId,
      title,
      description,
      dueDate,
      priority,
      completed,
      checklist,
    };
    console.log("Обновленная задача создана:", updatedTodo);

    this._projects[projectIndex].todos[todoIndex] = { ...updatedTodo };
    this.storageService.setProjects(this._projects);

    console.log(
      "Задача обновлена:",
      this._projects[projectIndex].todos[todoIndex],
    );

    return updatedTodo;
  }

  removeTodo(projectId, todoId) {
    const projectIndex = this._projects.findIndex(
      (proj) => proj.id === projectId,
    );

    if (projectIndex < 0) throw new Error("Project not found!");

    console.log(
      "Смотрим массив задач проекта перед удалением задачи",
      this._projects[projectIndex],
    );

    const todos = this._projects[projectIndex].todos.filter(
      (todo) => todo.id !== todoId,
    );

    this._projects[projectIndex].todos = [...todos];
    this.storageService.setProjects(this._projects);

    console.log(
      "Смотрим массив задач проекта после удаления задачи",
      this._projects[projectIndex],
    );

    return todoId;
  }
}
