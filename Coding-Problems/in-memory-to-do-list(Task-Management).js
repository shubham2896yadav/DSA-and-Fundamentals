//In-Memory Todo / Task Management System (JS)

const TaskStatus = Object.freeze({
  OPEN: "OPEN",
  IN_PROGRESS: "IN_PROGRESS",
  DONE: "DONE",
});
// maintianing the possible status of the jobs 


class Task {
  constructor(id, title, priority) {
    this.id = id;
    this.title = title;
    this.priority = priority;
    this.status = TaskStatus.OPEN;
    this.createdAt = new Date();
    this.updatedAt = new Date();
  }

  updateStatus(newStatus) {
    if (!Object.values(TaskStatus).includes(newStatus)) {
      throw new Error("Invalid task status");
    }
    this.status = newStatus;
    this.updatedAt = new Date();
  }
}


class TodoStore {
  constructor() {
    this.tasks = new Map(); // taskId -> Task
  }

  save(task) {
    this.tasks.set(task.id, task);
  }

  getById(taskId) {
    return this.tasks.get(taskId);
  }

  getAll() {
    return Array.from(this.tasks.values());
  }
}


class TodoService {
  constructor(store) {
    this.store = store;
    this.nextId = 1;
  }

  addTask(title, priority = 1) {
    if (!title) {
      throw new Error("Task title is required");
    }
    const task = new Task(this.nextId++, title, priority);
    this.store.save(task);
    return task;
  }

  updateTaskStatus(taskId, newStatus) {
    const task = this.store.getById(taskId);
    if (!task) {
      throw new Error(`Task with id ${taskId} not found`);
    }
    task.updateStatus(newStatus);
  }

  listTasks({ status, minPriority, sortBy } = {}) {
    let tasks = this.store.getAll();

    // Filter by status
    if (status) {
      tasks = tasks.filter(task => task.status === status);
    }

    // Filter by minimum priority
    if (minPriority !== undefined) {
      tasks = tasks.filter(task => task.priority >= minPriority);
    }

    // Sorting
    switch (sortBy) {
      case "createdAt":
        tasks.sort((a, b) => b.createdAt - a.createdAt);
        break;
      case "updatedAt":
        tasks.sort((a, b) => b.updatedAt - a.updatedAt);
        break;
      case "priority":
        tasks.sort((a, b) => b.priority - a.priority);
        break;
      default:
        // no sorting
        break;
    }

    return tasks;
  }
}



// Create store & service
const store = new TodoStore();
const todoService = new TodoService(store);

// Add tasks
todoService.addTask("Prepare backend interview", 5);
todoService.addTask("Practice JavaScript", 3);
todoService.addTask("Revise system design", 4);

// Update status
todoService.updateTaskStatus(2, TaskStatus.IN_PROGRESS);
todoService.updateTaskStatus(1, TaskStatus.DONE);

// List tasks (example)
const result = todoService.listTasks({
  status: TaskStatus.OPEN,
  sortBy: "priority",
});

console.log("Filtered & Sorted Tasks:");
result.forEach(task => {
  console.log({
    id: task.id,
    title: task.title,
    priority: task.priority,
    status: task.status,
    createdAt: task.createdAt,
    updatedAt: task.updatedAt,
  });
});


/*
| Operation               | Complexity     | Why                 |
| ----------------------- | -------------- | ------------------- |
| `addTask()`             | **O(1)**       | Map insert          |
| `updateTaskStatus()`    | **O(1)**       | Map lookup          |
| `listTasks()` filtering | **O(n)**       | Must scan all tasks |
| `listTasks()` sorting   | **O(n log n)** | Native sort         |

*/