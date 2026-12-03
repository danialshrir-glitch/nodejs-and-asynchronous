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
} from "./todo.js";
import { checkDetails, alreadyMarkedWithStatus, getTasksIds } from "./utils.js";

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

export const chooseAction = (action) => {
    const allTaskIds = getTasksIds();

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
                        console.log("Task was created!");
                    } else {
                        console.log("Title or description of the task are invalid. Try again.");
                    }

                    main();
                })
                .catch((error) => {
                    if (error.isTtyError) {
                        console.error(`Couldn't render in current environment: ${error}`);
                    } else {
                        console.error(`Error on prompt: ${error}`);
                    }

                    main();
                });
            break;
        case AvailableActions.ViewAllTasks:
            const allTasks = getTasks();

            console.log(`All available tasks: ${allTasks}`);

            main();
            break;
        case AvailableActions.ViewSpecificTask:
            inquirer
                .prompt([
                    {
                        type: PromptTypes.Rawlist,
                        message: "Select ID of requested task:",
                        name: AllInquirerNames.TaskID,
                        choices: allTaskIds,
                    },
                ])
                .then((taskId) => {
                    const chosenId = taskId[AllInquirerNames.TaskID];

                    const chosenTask = getTask(chosenId);

                    console.log(`Chosen task: ${chosenTask}`);

                    main();
                })
                .catch((error) => {
                    if (error.isTtyError) {
                        console.error(`Couldn't render in current environment: ${error}`);
                    } else {
                        console.error(`Error on prompt: ${error}`);
                    }

                    main();
                });
            break;
        case AvailableActions.UpdateTask:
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
                        console.log("Task was updated successfully!");
                    } else {
                        console.log("Title or description of the task are invalid. Try again.");
                    }

                    main();
                })
                .catch((error) => {
                    if (error.isTtyError) {
                        console.error(`Couldn't render in current environment: ${error}`);
                    } else {
                        console.error(`Error on prompt: ${error}`);
                    }

                    main();
                });
            break;
        case AvailableActions.DeleteTask:
            inquirer
                .prompt([
                    {
                        type: PromptTypes.Rawlist,
                        message: "Delect ID of task you want to delete:",
                        name: AllInquirerNames.TaskID,
                        choices: allTaskIds,
                    },
                ])
                .then((taskId) => {
                    const chosenId = taskId[AllInquirerNames.TaskID];

                    deleteTask(chosenId);
                    console.log("Task was deleted successfully!");

                    main();
                })
                .catch((error) => {
                    if (error.isTtyError) {
                        console.error(`Couldn't render in current environment: ${error}`);
                    } else {
                        console.error(`Error on prompt: ${error}`);
                    }

                    main();
                });
            break;
        case AvailableActions.MarkAsDone:
            inquirer
                .prompt([
                    {
                        type: PromptTypes.Rawlist,
                        message: "Choose the task to mark as done:",
                        name: AllInquirerNames.TaskID,
                        choices: allTaskIds,
                    },
                ])
                .then((taskId) => {
                    const chosenId = taskId[AllInquirerNames.TaskID];

                    if (alreadyMarkedWithStatus(chosenId, Statuses.Done)) {
                        console.log("Task was already marked as done.");
                    } else {
                        markTaskAsDone(chosenId);
                        console.log("Marked chosen task as done successfully!");
                    }

                    main();
                })
                .catch((error) => {
                    if (error.isTtyError) {
                        console.error(`Couldn't render in current environment: ${error}`);
                    } else {
                        console.error(`Error on prompt: ${error}`);
                    }

                    main();
                });
            break;
        case AvailableActions.MarkAsNotDone:
            inquirer
                .prompt([
                    {
                        type: PromptTypes.Rawlist,
                        message: "Choose the task to mark as undone:",
                        name: AllInquirerNames.TaskID,
                        choices: allTaskIds,
                    },
                ])
                .then((taskId) => {
                    const chosenId = taskId[AllInquirerNames.TaskID];

                    if (alreadyMarkedWithStatus(chosenId, Statuses.NotDone)) {
                        console.log("Task was already marked as undone.");
                    } else {
                        markTaskAsNotDone(chosenId);
                        console.log("Marked chosen task as undone successfully!");
                    }

                    main();
                });
        case AvailableActions.Exit:
            console.log("Bye...");
            break;
        default:
            console.log("An invalid action. Choose one of the requested ones.");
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
            if (error.isTtyError) {
                console.error(`Couldn't render in current environment: ${error}`);
            } else {
                console.error(`Error on prompt: ${error}`);
            }
        });
};

main();
