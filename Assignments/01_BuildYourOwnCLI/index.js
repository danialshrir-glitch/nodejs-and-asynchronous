import inquirer from "inquirer";
import { createTask, getTasks, getTask, updateTask, deleteTask, markTaskAsDone, markTaskAsNotDone } from "./todo.js";
import { checkDetails, getTasksIds } from "./utils.js";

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
    switch (action) {
        case AvailableActions.CreateTask:
            inquirer
                .prompt([
                    {
                        type: "input",
                        message: "Enter the title of the task:",
                        name: TaskRequiredDetails.Title,
                    },
                    {
                        type: "input",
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
            console.log(`All available tasks: ${getTasks()}`);

            main();
            break;
        case AvailableActions.ViewSpecificTask:
            const allTaskIds = getTasksIds();

            inquirer
                .prompt([
                    {
                        type: "rawlist",
                        message: "Select ID of requested task:",
                        name: AllInquirerNames.TaskID,
                        choices: allTaskIds,
                    },
                ])
                .then((taskId) => {
                    const chosenId = taskId[AllInquirerNames.TaskID];

                    const chosenTask = getTask(chosenId);

                    console.log(`Chosen task: ${chooseAction}`);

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
                type: "rawlist",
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
