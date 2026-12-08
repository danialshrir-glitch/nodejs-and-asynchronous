import { v4 as uuidv4 } from "uuid";
import { saveTasks, loadTasks } from "./storage.js";
import { getTasksArrayForTasksCreation } from "./utils.js";

const Statuses = Object.freeze({
    Done: "done",
    NotDone: "not done",
});

const createTask = async (title, description) => {
    const task = {
        id: uuidv4(),
        title: title,
        description: description,
        status: Statuses.NotDone,
    };

    const allTasks = await getTasksArrayForTasksCreation();
    allTasks.push(task);

    saveTasks(allTasks);
};

const getTasks = async () => {
    return await loadTasks();
};

const getTask = async (id) => {
    const allTasks = JSON.parse(await getTasks());

    return JSON.stringify(allTasks.find((task) => String(task.id) === String(id)));
};

const updateTask = async (id, title, description) => {
    const allTasks = JSON.parse(await getTasks());

    const allTasksUpdated = allTasks.map((curTask) => {
        if (String(curTask.id) === String(id)) {
            curTask.title = title;
            curTask.description = description;
        }

        return curTask;
    });

    saveTasks(allTasksUpdated);
};

const deleteTask = async (id) => {
    const allTasks = JSON.parse(await getTasks());

    const allTasksUpdated = allTasks.filter((curTask) => {
        return String(curTask.id) !== String(id);
    });

    saveTasks(allTasksUpdated);
};

const markTaskAsDone = async (id) => {
    const allTasks = JSON.parse(await getTasks());

    const allTasksUpdated = allTasks.map((curTask) => {
        if (String(curTask.id) === String(id)) {
            curTask.status = Statuses.Done;
        }

        return curTask;
    });

    saveTasks(allTasksUpdated);
};

const markTaskAsNotDone = async (id) => {
    const allTasks = JSON.parse(await getTasks());

    const allTasksUpdated = allTasks.map((curTask) => {
        if (String(curTask.id) === String(id)) {
            curTask.status = Statuses.NotDone;
        }

        return curTask;
    });

    saveTasks(allTasksUpdated);
};

const getAllDoneTasks = async () => {
    const allTasks = JSON.parse(await getTasks());

    return JSON.stringify(
        allTasks.filter((curTask) => {
            return curTask.status === Statuses.Done;
        })
    );
};

const getAllNotDoneTasks = async () => {
    const allTasks = JSON.parse(await getTasks());

    return JSON.stringify(
        allTasks.filter((curTask) => {
            return curTask.status === Statuses.NotDone;
        })
    );
};

export {
    Statuses,
    createTask,
    getTasks,
    getTask,
    updateTask,
    deleteTask,
    markTaskAsDone,
    markTaskAsNotDone,
    getAllDoneTasks,
    getAllNotDoneTasks,
};
