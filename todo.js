const fs = require("fs");
const path = require("path");

const filePath = path.join(__dirname, "tasks.json");

// load tasks from the json file
function loadTasks() {
    if (!fs.existsSync(filePath)) {
        fs.writeFileSync(filePath, "[]");
    }
    const data = fs.readFileSync(filePath, "utf8");
    return JSON.parse(data);
}

// save tasks back to the json file
function saveTasks(tasks) {
    fs.writeFileSync(filePath, JSON.stringify(tasks, null, 4));
}

// add a new task to the list
function addTask(title) {
    const tasks = loadTasks();
    const newTask = {
        id: tasks.length + 1,
        title: title,
        completed: false,
        createdAt: new Date().toLocaleString()
    };
    tasks.push(newTask);
    saveTasks(tasks);
    console.log("Task added!");
}

// show all tasks
function listTasks() {
    const tasks = loadTasks();
    if (tasks.length === 0) {
        console.log("No tasks found.");
        return;
    }
    console.log("\nTo-Do List");
    console.log("--------------------------");
    tasks.forEach(task => {
        const status = task.completed ? "[✓]" : "[ ]";
        console.log(`${status} ID: ${task.id} | ${task.title}`);
    });
}

// mark a task as done
function completeTask(id) {
    const tasks = loadTasks();
    const task = tasks.find(t => t.id == id);
    if (!task) {
        console.log("Task ID not found.");
        return;
    }
    task.completed = true;
    saveTasks(tasks);
    console.log("Task completed!");
}

// delete a task by id
function deleteTask(id) {
    let tasks = loadTasks();
    const index = tasks.findIndex(t => t.id == id);
    if (index === -1) {
        console.log("Task ID not found.");
        return;
    }
    tasks.splice(index, 1);
    saveTasks(tasks);
    console.log("Task deleted!");
}

// handle command line arguments
const command = process.argv[2];

switch (command) {
    case "add":
        const title = process.argv.slice(3).join(" ");
        if (!title) {
            console.log("Please enter a task.");
            break;
        }
        addTask(title);
        break;

    case "list":
        listTasks();
        break;

    case "complete":
        completeTask(process.argv[3]);
        break;

    case "delete":
        deleteTask(process.argv[3]);
        break;

    default:
        console.log("Commands:");
        console.log('node todo.js add "Task Name"');
        console.log("node todo.js list");
        console.log("node todo.js complete 1");
        console.log("node todo.js delete 1");
}