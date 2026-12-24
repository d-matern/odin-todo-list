export class ProjectItem {
  constructor(id, title, todos) {
    this.id = id;
    this.title = title;
    this.todos = todos;
  }

  addTodo(newTodo) {
    this.todos.push(newTodo);
  }

  removeTodoById(todoId) {
    this.todos = this.todos.filter((todo) => todo.id !== todoId);
  }
}
