import "./styles.css";

import { TodoListApiService } from "./todo-list-api-service.js";
import { TodoListStorageService } from "./todo-list-storage-service.js";
import { ProjectItem } from "./project-item.js";
import { TodoItem } from "./todo-item.js";
import { todoListDom } from "./todo-list-dom.js";

console.log("Odin Todo List");

const app = () => {
  const todoListStorageService = new TodoListStorageService();
  const todoListApiService = new TodoListApiService(
    todoListStorageService,
    ProjectItem,
    TodoItem,
  );

  const dom = todoListDom(todoListApiService);

  // const projects = todoListApiService.getProjects();

  // let firstProject = projects[0];
  // firstProject = todoListApiService.getProjectById(firstProject.id);

  // const todo = todoListApiService.createTodo({
  //   projectId: firstProject.id,
  //   title: "Первая задача",
  //   description: "Первая задача через скрипт.",
  //   completed: false,
  //   priority: "primary",
  //   dueDate: "2026-12-30",
  // });

  // todoListApiService.updateTodo({
  //   ...todo,
  //   checklist: [{ checked: true, label: "Добавить обновление задачи." }],
  // });

  // todoListApiService.removeTodo(firstProject.id, todo.id);

  // todoListApiService.removeProject(firstProject.id);
};

app();
