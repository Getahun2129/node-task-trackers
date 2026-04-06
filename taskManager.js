const fs = require("fs");

const FILE = "tasks.json";

function getTasks() {
    return JSON.parse(fs.readFileSync(FILE));
}

function saveTasks(tasks) {
    fs.writeFileSync(FILE, JSON.stringify(tasks, null, 2));
}

function createTask(title) {
    const tasks = getTasks();
    const newTask = {
        id: Date.now(),
        title,
        completed: false
    };
    tasks.push(newTask);
    saveTasks(tasks);
}

function deleteTask(id) {
    let tasks = getTasks();
    tasks = tasks.filter(task => task.id != id);
    saveTasks(tasks);
}

module.exports = {
    getTasks,
    createTask,
    deleteTask
};