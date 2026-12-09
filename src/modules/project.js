import { Todo } from "./todo.js";
export class Project {
  #id;
  #title;
  #todos;

  constructor(title, todos = [], id = crypto.randomUUID()) {
    this.#id = id;
    this.#title = title;
    this.#todos = Array.isArray(todos) ? todos : [];
  }

  get id() {
    return this.#id;
  }

  get title() {
    return this.#title;
  }

  get todos() {
    return [...this.#todos];
  }

  get doneTodos() {
    return this.#todos.filter((todo) => todo.isDone);
  }

  get pendingTodos() {
    return this.#todos.filter((todo) => !todo.isDone);
  }

  rename(newTitle) {
    if (typeof newTitle === "string" && newTitle.trim()) {
      this.#title = newTitle;
    }
  }

  addTodo(todoToAdd) {
    if (todoToAdd instanceof Todo) {
      this.#todos.push(todoToAdd);
    }
  }

  removeTodo(idToRemove) {
    const todoToRemove = this.searchTodo(idToRemove);

    if (todoToRemove instanceof Todo) {
      if (this.#todos.indexOf(todoToRemove) !== -1) {
        this.#todos.splice(this.#todos.indexOf(todoToRemove), 1);
      }
    }
  }

  doTodo(idToDo) {
    const todoToDo = this.searchTodo(idToDo);

    if (todoToDo instanceof Todo) {
      todoToDo.do();
    }
  }

  searchTodo(idToSearch) {
    for (let todo of this.#todos) {
      if (todo.id === idToSearch) {
        return todo;
      }
    }
    return false;
  }

  toJSON() {
    return {
      id: this.#id,
      title: this.#title,
      todos: this.#todos,
    };
  }
}
