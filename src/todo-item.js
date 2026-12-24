export class TodoItem {
  constructor(
    id,
    projectId,
    title,
    description,
    dueDate,
    priority,
    completed,
    checklist,
  ) {
    this.id = id;
    this.projectId = projectId;
    this.title = title;
    this.description = description;
    this.dueDate = dueDate;
    this.priority = priority;
    this.completed = completed;
    this.checklist = checklist;
  }
}
