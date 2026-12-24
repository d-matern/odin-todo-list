export class TodoListStorageService {
  _projectsKey = "projects_key";

  getProjects() {
    return JSON.parse(localStorage.getItem(this._projectsKey)) || [];
  }

  setProjects(newProjects) {
    const projectsStr = JSON.stringify(newProjects);
    localStorage.setItem(this._projectsKey, projectsStr);
  }
}
