export class Storage {
  static save(projects) {
    const projectsJson = JSON.stringify(projects);

    localStorage.setItem("projects", projectsJson);
  }

  static load() {
    const projectsJson = localStorage.getItem("projects");

    JSON.parse(projectsJson);
  }
}
