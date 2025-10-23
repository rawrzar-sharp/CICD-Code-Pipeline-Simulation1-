const TodoApp = require("./todo");

describe("TodoApp (versi console)", () => {
  let app;

  beforeEach(() => {
    app = new TodoApp();
  });

  test("Add task", () => {
    app.addTask("Learn Node.js");
    expect(app.tasks.length).toBe(1);
    expect(app.tasks[0].text).toBe("Learn Node.js");
    expect(app.tasks[0].done).toBe(false);
  });

  test("Toggle task", () => {
    app.addTask("Learn Jest");
    app.toggleTask(1);
    expect(app.findById(1).done).toBe(true);
  });

  test("Delete task", () => {
    app.addTask("Learn OOP");
    app.deleteTask(1);
    expect(app.tasks.length).toBe(0);
  });

  test("Do not add empty tasks", () => {
    app.addTask("");
    expect(app.tasks.length).toBe(0);
  });

  test("toggle task", () => {
    app.toggleTask(0);
    expect(app.tasks.length).toBe(0);
  });

  test("Delete task with invalid index", () => {
    app.addTask("Learn OOP");
    app.deleteTask(0);
    expect(app.tasks.length).toBe(1);
  });

  test("Find By ID returning undefined for invalid id (0)", () => {
    app.addTask("Learn Jest");
    const task = app.findById(0);
    expect(task).toBeUndefined();
  });

  test("Find By ID returning undefined for non-existent id", () => {
    app.addTask("Learn Jest"); 
    const task = app.findById(10);
    expect(task).toBeUndefined();
  });


  });

