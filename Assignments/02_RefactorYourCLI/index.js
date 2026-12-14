import inquirer from "inquirer";
import {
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
} from "./todo.js";
import { SuccessStates, checkDetails, alreadyMarkedWithStatus, getTasksIds, printLog } from "./utils.js";

const EMPTY_ARRAY_STR_LENGTH = 2;
const PromptTypes = Object.freeze({
    Rawlist: "rawlist",
    Input: "input",
});
const AvailableActions = Object.freeze({
    CreateTask: "Create a new task",
    ViewAllTasks: "View all tasks",
    ViewSpecificTask: "View a specific task",
    UpdateTask: "Update a task",
    DeleteTask: "Delete a task",
    MarkAsDone: "Mark a task as done",
    MarkAsNotDone: "Mark a task as not done",
    ShowAllDone: "Show all tasks that are done",
    ShowAllNotDone: "Show all tasks that aren't done",
    Exit: "Close application",
});
const TaskRequiredDetails = Object.freeze({
    Title: "title",
    Description: "description",
});
const AllInquirerNames = Object.freeze({
    Action: "action",
    Title: "title",
    Description: "description",
    TaskID: "taskId",
});

export const chooseAction = async (action) => {
    const allTaskIds = await getTasksIds();

    const noIdStatus = SuccessStates.Failure;
    const noIdMsg = "There isn't even one task in the array. Create your first.";

    switch (action) {
        case AvailableActions.CreateTask:
            inquirer
                .prompt([
                    {
                        type: PromptTypes.Input,
                        message: "Enter the title of the task:",
                        name: TaskRequiredDetails.Title,
                    },
                    {
                        type: PromptTypes.Input,
                        message: "Enter a description for the task:",
                        name: TaskRequiredDetails.Description,
                    },
                ])
                .then((taskDetails) => {
                    const { title, description } = taskDetails;

                    if (checkDetails(title, description)) {
                        createTask(title, description);

                        const state = SuccessStates.Success;
                        const msg = "Task was created!";

                        printLog(state, msg);
                    } else {
                        const state = SuccessStates.Failure;
                        const msg = "Title or description of the task are invalid. Try again.";

                        printLog(state, msg);
                    }

                    main();
                })
                .catch((error) => {
                    const state = SuccessStates.Error;
                    const msg = error.isTtyError
                        ? `Couldn't render in current environment: ${error}`
                        : `Error on prompt: ${error}`;

                    printLog(state, msg);

                    main();
                });
            
            return;
        case AvailableActions.ViewAllTasks:
            const allTasks = await getTasks();

            const state = SuccessStates.Default;
            const msg = `All available tasks: ${allTasks}`;

            printLog(state, msg);

            main();

            return;
        case AvailableActions.ViewSpecificTask:
            if (!allTaskIds.length) {
                printLog(noIdStatus, noIdMsg);

                main();

                return;
            }

            inquirer
                .prompt([
                    {
                        type: PromptTypes.Rawlist,
                        message: "Select ID of requested task:",
                        name: AllInquirerNames.TaskID,
                        choices: allTaskIds,
                    },
                ])
                .then(async (taskId) => {
                    const chosenId = taskId[AllInquirerNames.TaskID];

                    const chosenTask = await getTask(chosenId);

                    const state = SuccessStates.Default;
                    const msg = `Chosen task: ${chosenTask}`;

                    printLog(state, msg);

                    main();
                })
                .catch((error) => {
                    const state = SuccessStates.Error;
                    const msg = error.isTtyError
                        ? `Couldn't render in current environment: ${error}`
                        : `Error on prompt: ${error}`;

                    printLog(state, msg);

                    main();
                });
            
            return;
        case AvailableActions.UpdateTask:
            if (!allTaskIds.length) {
                printLog(noIdStatus, noIdMsg);

                main();
                
                return;
            }

            inquirer
                .prompt([
                    {
                        type: PromptTypes.Rawlist,
                        message: "Select the task ID of the task you want to update.",
                        name: AllInquirerNames.TaskID,
                        choices: allTaskIds,
                    },
                    {
                        type: PromptTypes.Input,
                        message: "Enter a new title for the task:",
                        name: AllInquirerNames.Title,
                    },
                    {
                        type: PromptTypes.Input,
                        message: "Enter a new description for the task:",
                        name: AllInquirerNames.Description,
                    },
                ])
                .then((taskData) => {
                    const { taskId, title, description } = taskData;

                    if (checkDetails(title, description)) {
                        updateTask(taskId, title, description);

                        const state = SuccessStates.Success;
                        const msg = "Task was updated successfully!";

                        printLog(state, msg);
                    } else {
                        const state = SuccessStates.Failure;
                        const msg = "Title or description of the task are invalid. Try again.";

                        printLog(state, msg);
                    }

                    main();
                })
                .catch((error) => {
                    const state = SuccessStates.Error;
                    const msg = error.isTtyError
                        ? `Couldn't render in current environment: ${error}`
                        : `Error on prompt: ${error}`;

                    printLog(state, msg);

                    main();
                });
            
            return;
        case AvailableActions.DeleteTask:
            if (!allTaskIds.length) {
                printLog(noIdStatus, noIdMsg);

                main();

                return;
            }

            inquirer
                .prompt([
                    {
                        type: PromptTypes.Rawlist,
                        message: "Select ID of task you want to delete:",
                        name: AllInquirerNames.TaskID,
                        choices: allTaskIds,
                    },
                ])
                .then((taskId) => {
                    const chosenId = taskId[AllInquirerNames.TaskID];

                    deleteTask(chosenId);

                    const state = SuccessStates.Success;
                    const msg = "Task was deleted successfully!";

                    printLog(state, msg);

                    main();
                })
                .catch((error) => {
                    const state = SuccessStates.Error;
                    const msg = error.isTtyError
                        ? `Couldn't render in current environment: ${error}`
                        : `Error on prompt: ${error}`;

                    printLog(state, msg);

                    main();
                });
            
            return;
        case AvailableActions.MarkAsDone:
            if (!allTaskIds.length) {
                printLog(noIdStatus, noIdMsg);

                main();

                return;
            }

            inquirer
                .prompt([
                    {
                        type: PromptTypes.Rawlist,
                        message: "Choose the task to mark as done:",
                        name: AllInquirerNames.TaskID,
                        choices: allTaskIds,
                    },
                ])
                .then(async (taskId) => {
                    const chosenId = taskId[AllInquirerNames.TaskID];

                    if (await alreadyMarkedWithStatus(chosenId, Statuses.Done)) {
                        const state = SuccessStates.Success;
                        const msg = "Task was already marked as done.";

                        printLog(state, msg);
                    } else {
                        markTaskAsDone(chosenId);

                        const state = SuccessStates.Success;
                        const msg = "Marked chosen task as done successfully!";

                        printLog(state, msg);
                    }

                    main();
                })
                .catch((error) => {
                    const state = SuccessStates.Error;
                    const msg = error.isTtyError
                        ? `Couldn't render in current environment: ${error}`
                        : `Error on prompt: ${error}`;

                    printLog(state, msg);

                    main();
                });
            
            return;
        case AvailableActions.MarkAsNotDone:
            if (!allTaskIds.length) {
                printLog(noIdStatus, noIdMsg);

                main();

                return;
            }

            inquirer
                .prompt([
                    {
                        type: PromptTypes.Rawlist,
                        message: "Choose the task to mark as undone:",
                        name: AllInquirerNames.TaskID,
                        choices: allTaskIds,
                    },
                ])
                .then(async (taskId) => {
                    const chosenId = taskId[AllInquirerNames.TaskID];

                    if (await alreadyMarkedWithStatus(chosenId, Statuses.NotDone)) {
                        const state = SuccessStates.Default;
                        const msg = "Task was already marked as undone.";

                        printLog(state, msg);
                    } else {
                        markTaskAsNotDone(chosenId);

                        const state = SuccessStates.Success;
                        const msg = "Marked chosen task as undone successfully!";

                        printLog(state, msg);
                    }

                    main();
                })
                .catch((error) => {
                    const state = SuccessStates.Error;
                    const msg = error.isTtyError
                        ? `Couldn't render in current environment: ${error}`
                        : `Error on prompt: ${error}`;

                    printLog(state, msg);

                    main();
                });
            
            return;
        case AvailableActions.ShowAllDone:
            if (!allTaskIds.length) {
                printLog(noIdStatus, noIdMsg);

                main();

                return;
            }

            const allDone = await getAllDoneTasks();

            const doneFoundStatus =
                allDone.length > EMPTY_ARRAY_STR_LENGTH ? SuccessStates.Success : SuccessStates.Failure;
            
            const doneTasksMsg =
                doneFoundStatus === SuccessStates.Success ? `All done tasks: ${allDone}` : `No task is currently done`;

            printLog(doneFoundStatus, doneTasksMsg);

            main();

            return;
        case AvailableActions.ShowAllNotDone:
            if (!allTaskIds.length) {
                printLog(noIdStatus, noIdMsg);

                main();

                return;
            }

            const allNotDone = await getAllNotDoneTasks();

            const notDoneFoundStatus =
                allNotDone.length > EMPTY_ARRAY_STR_LENGTH ? SuccessStates.Success : SuccessStates.Failure;
            const notDoneTasksMsg =
                notDoneFoundStatus === SuccessStates.Success
                    ? `All not done tasks: ${allNotDone}`
                    : `No task is currently done`;

            printLog(notDoneFoundStatus, notDoneTasksMsg);

            main();

            return;
        case AvailableActions.Exit:
            const exitState = SuccessStates.Default;
            const exitMsg = "Bye...";

            printLog(exitState, exitMsg);

            return;
        default:
            const failureState = SuccessStates.Failure;
            const failureMsg = "An invalid action. Choose one of the requested ones.";

            printLog(failureState, failureMsg);

            main();
    }
};

export const main = () => {
    inquirer
        .prompt([
            {
                type: PromptTypes.Rawlist,
                message: "Choose the action you would like to choose:",
                name: AllInquirerNames.Action,
                choices: Object.keys(AvailableActions).map((i) => AvailableActions[i]),
            },
        ])
        .then((action) => {
            chooseAction(action.action);
        })
        .catch((error) => {
            const state = SuccessStates.Error;
            const errMsg = error.isTtyError
                ? `Couldn't render in current environment: ${error}`
                : `Error on prompt: ${error}`;

            printLog(state, errMsg);
        });
};

main();
