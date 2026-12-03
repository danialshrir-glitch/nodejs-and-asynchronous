import { getTasks, getTask } from "./todo.js";

const checkDetails = (title, description) => {
    const validTitleChars = /^[a-zA-Z\s]/;
    const validDescriptionTitle = /^[a-zA-Z0-9\s\.\'\"]/;

    return validTitleChars.test(title) && validDescriptionTitle.test(description);
};

const getTasksIds = () => {
    const allTasks = JSON.parse(getTasks());

    const taskIds = [];

    allTasks.forEach((task) => {
        taskIds.push(task.id);
    });

    return taskIds;
};

const alreadyMarkedWithStatus = (id, stat) => {
    const curTask = JSON.parse(getTask(id));

    const taskStat = curTask.status;

    return taskStat === stat;
};

export { checkDetails, getTasksIds, alreadyMarkedWithStatus };
