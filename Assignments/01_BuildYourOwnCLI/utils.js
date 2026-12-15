import chalk from "chalk";
import { getTasks, getTask } from "./todo.js";

const SuccessStates = Object.freeze({
    Success: "success",
    Failure: "failure",
    Error: "error",
    Default: "",
});

const checkDetails = (title, description) => {
    const validTitleChars = /^[a-zA-Z\s]/;
    const validDescriptionTitle = /^[a-zA-Z0-9\s\.\'\"]/;

    return validTitleChars.test(title) && validDescriptionTitle.test(description);
};

const getTasksArrayForTasksCreation = (tasks) => {
    const allTasks = getTasks();

    return !allTasks.length ? allTasks : JSON.parse(allTasks);
}

const getTasksIds = () => {
    const originalTasksArr = getTasks();

    if (!originalTasksArr.length) {
        return [];
    }

    const allTasks = JSON.parse(originalTasksArr);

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

const printLog = (state, msg) => {
    switch (state) {
        case SuccessStates.Success:
            console.log(chalk.greenBright(msg));

            return;
        case SuccessStates.Failure:
            console.log(chalk.redBright(msg));
            
            return;
        case SuccessStates.Error:
            console.error(chalk.bgRedBright(msg));

            return;
        default:
            console.log(chalk.bold(msg));
    }
};

export { SuccessStates, checkDetails, getTasksArrayForTasksCreation, getTasksIds, alreadyMarkedWithStatus, printLog };
