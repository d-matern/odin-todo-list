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
  dom.render();
};

app();
