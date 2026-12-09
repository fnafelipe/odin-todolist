import { Project } from "./project.js";
import { Todo } from "./todo.js";

export class Storage {
  static save(projects) {
    const projectsJson = JSON.stringify(projects);

    localStorage.setItem("projects", projectsJson);
  }

  static load() {
    const projectsJson = localStorage.getItem("projects");

    if (!projectsJson) return [];

    const projects = JSON.parse(projectsJson).map((project) => {
      const todos = project.todos.map((todo) => {
        const rawTodo = new Todo(
          todo.title,
          todo.description,
          todo.dueDate,
          todo.priority,
          todo.isDone,
          todo.id,
        );

        return rawTodo;
      });

      const rawProject = new Project(project.title, todos, project.id);

      return rawProject;
    });

    return projects;
  }
}
