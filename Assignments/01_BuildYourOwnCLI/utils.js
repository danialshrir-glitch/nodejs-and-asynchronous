import { getTasks } from "./todo.js";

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

export { checkDetails, getTasksIds };
