import { Project } from "./project.js";
import { Todo } from "./todo.js";
import { Storage } from "./storage.js";

export class Controller {
  #projects;
  #currentProject;
  #currentTodo;

  constructor() {
    const projects = Storage.load();
    this.#projects = projects.length > 0 ? projects : [new Project("all")];
    this.#currentProject = this.#projects[0];
    this.#currentTodo = null;
  }

  get projects() {
    return [...this.#projects];
  }

  get currentProject() {
    return this.#currentProject;
  }

  get currentTodo() {
    return this.#currentTodo;
  }

  changeCurrentTodo(todoId) {
    const todoToChange = this.#currentProject.searchTodo(todoId);

    if (todoToChange instanceof Todo) {
      this.#currentTodo = todoToChange;
    }
  }

  changeCurrentProject(projectId) {
    const projectToChange = this.searchProject(projectId);

    if (projectToChange instanceof Project) {
      this.#currentProject = projectToChange;
      this.#currentTodo = null;
    }
  }

  createTodo(title, description, dueDate, priority) {
    if (
      typeof title === "string" &&
      title.trim() &&
      typeof description === "string" &&
      description.trim() &&
      typeof dueDate === "string" &&
      dueDate.trim() &&
      typeof priority === "string" &&
      priority.trim()
    ) {
      const newTodo = new Todo(title, description, dueDate, priority);

      return newTodo;
    }
  }

  createProject(title) {
    if (typeof title === "string" && title.trim()) {
      const newProject = new Project(title);

      return newProject;
    }
  }

  renameProject(newTitle) {
    if (typeof newTitle === "string" && newTitle.trim()) {
      this.#currentProject.rename(newTitle);
    }

    this.#save();
  }

  addTodoToProject(title, description, dueDate, priority) {
    const newTodo = this.createTodo(title, description, dueDate, priority);

    if (newTodo instanceof Todo) {
      this.#currentProject.addTodo(newTodo);
      this.changeCurrentTodo(newTodo.id);
    }

    this.#save();
  }

  removeTodoFromProject(todoId) {
    this.#currentProject.removeTodo(todoId);
    this.#currentTodo = null;

    this.#save();
  }

  doTodoFromProject(todoId) {
    this.#currentProject.doTodo(todoId);

    this.#save();
  }

  addProject(title) {
    const newProject = this.createProject(title);

    if (newProject instanceof Project) {
      this.#projects.push(newProject);
    }

    this.#save();
  }

  removeProject(projectId) {
    const projectToRemove = this.searchProject(projectId);

    if (projectToRemove instanceof Project) {
      if (this.#projects.indexOf(projectToRemove) !== -1) {
        if (projectToRemove === this.#currentProject) {
          this.#currentProject = this.#projects[0];
        }

        if (projectToRemove === this.#projects[0]) {
          return;
        }

        this.#projects.splice(this.#projects.indexOf(projectToRemove), 1);
        this.#currentTodo = null;
      }
    }

    this.#save();
  }

  searchProject(idToSearch) {
    for (let project of this.#projects) {
      if (project.id === idToSearch) {
        return project;
      }
    }
    return false;
  }

  #save() {
    Storage.save(this.#projects);
  }
}
