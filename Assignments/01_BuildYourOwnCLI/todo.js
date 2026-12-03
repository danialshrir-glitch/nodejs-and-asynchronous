import { v4 as uuidv4 } from "uuid";
import { saveTasks, loadTasks } from "./storage.js";

const Statuses = Object.freeze({
    Done: "done",
    NotDone: "not done",
});

const createTask = (title, description) => {
    const task = {
        id: uuidv4(),
        title: title,
        description: description,
        status: Statuses.NotDone,
    };

    const allTasks = JSON.parse(getTasks());
    allTasks.push(task);

    saveTasks(allTasks);
};

const getTasks = () => {
    // Retrieves an array of all tasks.
    return loadTasks();
};

const getTask = (id) => {
    // Fetches a specific task using its ID.
};

const updateTask = (id, title, description) => {
    // Modifies title and description of a specified task.
};

const deleteTask = (id) => {
    // Removes the identified task.
};

const markTaskAsDone = (id) => {
    // Flags a task as done.
};

const markTaskAsNotDone = (id) => {
    // Reverts a task's status to not done.
};

export { createTask, deleteTask, getTask, getTasks, markTaskAsDone, markTaskAsNotDone, updateTask };
