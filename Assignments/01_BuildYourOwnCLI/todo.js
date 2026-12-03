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
    return loadTasks();
};

const getTask = (id) => {
    const allTasks = JSON.parse(getTasks());

    return JSON.stringify(allTasks.find((task) => String(task.id) === String(id)));
};

const updateTask = (id, title, description) => {
    const allTasks = JSON.parse(getTasks());

    const allTasksUpdated = allTasks.map((curTask) => {
        if (String(curTask.id) === String(id)) {
            curTask.title = title;
            curTask.description = description;
        }

        return curTask;
    });

    saveTasks(allTasksUpdated);
};

const deleteTask = (id) => {
    const allTasks = JSON.parse(getTasks());

    const allTasksUpdated = allTasks.filter((curTask) => {
        return String(curTask.id) !== String(id);
    });

    saveTasks(allTasksUpdated);
};

const markTaskAsDone = (id) => {
    // Flags a task as done.
};

const markTaskAsNotDone = (id) => {
    // Reverts a task's status to not done.
};

export { createTask, deleteTask, getTask, getTasks, markTaskAsDone, markTaskAsNotDone, updateTask };
